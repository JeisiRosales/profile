# AGENTS-KIT

Agents-kit provides reusable agent roles, engineering rules, skills, and project templates for software repositories. Its installer copies the kit into a target project while preserving project-specific context and configuration. The workflow supports Express, Standard, and Full task lanes.

## Tech Stack

- Markdown for agent instructions, rules, skills, and templates.
- Bash for installation, updates, uninstallation, and provider adapter generation.
- PowerShell (optional) for a global Windows CLI wrapper over Git Bash.
- Git for source distribution and updates.

## Architecture & Directory Structure

```text
agents-kit/
├── agents/                 # Orchestration, product/UX, architecture, build, QA, security, and review roles
├── rules/                  # Engineering and UX guardrails (including ponytail.md and ux-principles.md)
├── scripts/
│   ├── install.sh          # Install or refresh the kit in a target project
│   ├── update.sh           # Update an existing installation from the configured Git source
│   ├── uninstall.sh        # Remove the kit, optionally including project context
│   └── sync-adapters.sh    # Generate provider-specific agent files
├── skills/
│   ├── bootstrap-context/  # Populate project context from verified repository facts
│   ├── readme-generator/   # Generate modular, evidence-based README files
│   ├── unslop/             # Review and clean the current change diff
│   └── product-planner/    # Product discovery and sprint planning (on demand)
└── templates/
    ├── AGENTS.md           # Project agent router
    ├── CLAUDE.md           # Claude entry point
    ├── adapters.env        # Optional provider and model settings
    ├── settings.json       # Seeded .claude/settings.json deny-list (push, rm -rf, .env*)
    ├── context/            # Project context starters (product, roadmap, stack, ...)
    └── work/               # Standard task plan and Express daily-log templates
```

The installer places reusable kit files (including a copy of this `README.md`) under `.agents/kit/`, seeds project routers and context when they do not already exist, and generates provider adapters. Project context (`.agents/context/`) and task records (`.agents/work/`) are kept separate from the reusable kit.

### Agent Roles

| Role | Responsibility |
| --- | --- |
| `orchestrator` | Triage, routing, task tracking, and approval gates |
| `product-ux` | User stories and interface specifications |
| `architect` | API contracts, schema plans, and architecture decisions |
| `backend` | Domain logic, APIs, persistence, and unit tests |
| `frontend` | UI components, client state, accessibility, and API integration |
| `qa` | Integration, E2E, and regression verification |
| `security` | Application, dependency, and configuration audits |
| `reviewer` | Diff, story and product verdict (orchestrator persists `review.md` and the changelog) |

### Execution Lanes

- **Express:** Small, isolated changes. A specialist runs `unslop` and project checks, then appends a signed entry to `.agents/work/<YYYY-MM-DD>/<agent>.md`.
- **Standard:** Features within the existing architecture. Work is tracked in `.agents/work/<YYYY-MM-DD>/<slug>/plan.md` and pauses for Human Gate 1 after the product/UX specification.
- **Full:** New domains, schema changes, external integrations, or Greenfield work. It uses both Human Gates and the full architecture, implementation, QA, security, and review pipeline.

## Prerequisites & Configuration

Git and Bash are needed to run the shell scripts. `uv` is optional and is only consulted when `install.sh --with-tools` is used to install the optional `graphifyy` tool.

### Agent Access Scopes and Project Safety

`agents/*.md` frontmatter may declare an `access_scope` that `sync-adapters.sh` compiles into provider permissions: `read-only` (`Read, Grep, Glob`; no writes, no terminal) for `reviewer`, and `docs-only` (`Read, Grep, Glob, Write, Edit`; no terminal) for `product-ux`, `architect`, and `security`. On OpenCode, `docs-only` writes are additionally scoped to `.agents/**`. Outside OpenCode, `tools:` cannot restrict paths, so `install.sh` seeds `.claude/settings.json` with a project-wide deny-list (`git push`, `rm -rf`, `pwsh`/`powershell`, `Remove-Item -Recurse`, and `Read`/`Write`/`Edit` of `.env*`); it is created only when missing or with `--force`, and `uninstall.sh --purge` removes it.

The installer and update script use these source settings:

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `AGENTS_KIT_REPO` | No | `https://github.com/JeisiRosales/agents-kit.git` | Git repository used as the kit source. |
| `AGENTS_KIT_REF` | No | `main` | Branch or ref cloned by install and update scripts. |

`sync-adapters.sh` reads these optional settings from the environment and, when present, `.agents/adapters.env`:

| Variable | Required | Description |
| --- | --- | --- |
| `AGENTS_PROVIDER` | No | Provider: `antigravity`, `claude`, `deepseek`, or `opencode`. |
| `MODEL_PRO` | No | Model ID for pro-tier agents (`orchestrator`, `architect`). Falls back to `MODEL_REASONING` if unset. |
| `MODEL_REASONING` | No | Model ID for reasoning-tier agents (`product-ux`, `security`, `reviewer`). |
| `MODEL_FAST` | No | Model ID for fast-tier agents (`backend`, `frontend`, `qa`). |
| `AGENTS_OUT_DIR` | No | Override the generated agent output directory. |

Without model overrides, the generated adapters omit `model` and defer to the host tool's default.

## Local Setup & Scripts

### Direct Bash Execution

Clone this repository, then install the kit into a project directory:

```bash
git clone [https://github.com/JeisiRosales/agents-kit.git](https://github.com/JeisiRosales/agents-kit.git)
cd agents-kit
bash scripts/install.sh --target /path/to/project --provider antigravity
```

The provider can also be selected positionally. If `--target` is omitted, the current directory is used.

| Action | Command |
| --- | --- |
| Show installer options | `bash scripts/install.sh --help` |
| Update an installed kit | `bash /path/to/project/.agents/kit/scripts/update.sh --target /path/to/project` |
| Sync provider agent files | `bash /path/to/project/.agents/kit/scripts/sync-adapters.sh --target /path/to/project --provider claude` |
| Remove the kit and preserve project context | `bash scripts/uninstall.sh --target /path/to/project` |
| Remove the kit and all project context and routers | `bash scripts/uninstall.sh --target /path/to/project --purge` |

`install.sh` also supports `--with-tools`, `--readonly-kit`, `--force`, and `--no-adapters`. `update.sh` supports `--readonly-kit` and `--no-adapters`. Review `--force` and `--purge` before using them: they overwrite or remove project files, respectively.

Check shell syntax with:

```bash
bash -n scripts/install.sh scripts/update.sh scripts/uninstall.sh scripts/sync-adapters.sh
```

### PowerShell CLI Wrapper (Windows)

On Windows with Git Bash installed, you can add a global `agents-kit` router function to your PowerShell profile (`notepad $PROFILE`) to run lifecycle commands from any repository root without typing script paths:

```powershell
function agents-kit {
    param(
        [Parameter(Position=0)]
        [ValidateSet("init", "update", "uninstall", "sync")]
        [string]$Command,

        [Parameter(ValueFromRemainingArguments=$true)]
        [string[]]$ExtraArgs
    )

    $RepoUrl = "[https://github.com/JeisiRosales/agents-kit.git](https://github.com/JeisiRosales/agents-kit.git)"
    $GitBash = "C:\Program Files\Git\bin\bash.exe"

    if (-not (Test-Path $GitBash)) {
        Write-Error "Git Bash not found at $GitBash."
        return
    }

    switch ($Command) {
        "init" {
            $TmpDir = Join-Path $env:TEMP ("agents-kit-" + [guid]::NewGuid().ToString("N"))
            git clone --depth 1 $RepoUrl $TmpDir | Out-Null
            try {
                & $GitBash "$TmpDir/scripts/install.sh" @ExtraArgs
            } finally {
                Remove-Item -Recurse -Force $TmpDir -ErrorAction SilentlyContinue
            }
        }
        "update" {
            if (-not (Test-Path ".agents/kit/scripts/update.sh")) {
                Write-Error "Missing .agents/kit/scripts/update.sh. Run 'agents-kit init' first."
                return
            }
            & $GitBash ".agents/kit/scripts/update.sh" @ExtraArgs
        }
        "uninstall" {
            if (-not (Test-Path ".agents/kit/scripts/uninstall.sh")) {
                Write-Error "No agents-kit installation found in this directory."
                return
            }
            & $GitBash ".agents/kit/scripts/uninstall.sh" @ExtraArgs
        }
        "sync" {
            if (-not (Test-Path ".agents/kit/scripts/sync-adapters.sh")) {
                Write-Error "Missing .agents/kit/scripts/sync-adapters.sh."
                return
            }
            & $GitBash ".agents/kit/scripts/sync-adapters.sh" @ExtraArgs
        }
        default {
            Write-Host "Usage: agents-kit <init | update | uninstall [--purge] | sync> [options]"
        }
    }
}

# Optional backward-compatible alias
function agent-init {
    param([Parameter(ValueFromRemainingArguments=$true)][string[]]$ArgsList)
    if ($ArgsList.Count -gt 0 -and $ArgsList[0] -in @("init", "update", "uninstall", "sync")) {
        agents-kit @ArgsList
    } else {
        agents-kit init @ArgsList
    }
}
```

Reload your profile with `. $PROFILE` (or open a new terminal). All script flags (`--provider`, `--with-tools`, `--readonly-kit`, `--force`, `--purge`) forward directly to the underlying Bash scripts:

| Action | PowerShell Command |
| --- | --- |
| Install kit in current project | `agents-kit init --provider antigravity --with-tools` |
| Update kit and recompile adapters | `agents-kit update` |
| Recompile adapters after editing `adapters.env` | `agents-kit sync` |
| Remove kit engine (preserve context & work) | `agents-kit uninstall` |
| Remove kit, context, work, and routers | `agents-kit uninstall --purge` |

## Using the Kit in a Target Project

1. **Configure models (optional):** Edit `.agents/adapters.env` to set `MODEL_PRO`, `MODEL_REASONING`, and `MODEL_FAST`, then run `agents-kit sync` (or `bash .agents/kit/scripts/sync-adapters.sh`).
2. **Initialize project context:**
   - **Existing codebase:** Run `@.agents/kit/skills/bootstrap-context/SKILL.md` in your assistant to populate `.agents/context/` from verified repository files.
   - **Greenfield project:** Start with `@orchestrator` to define the stack and domain before writing code.
   - **Product scope and sprints (on demand):** Run `@.agents/kit/skills/product-planner/SKILL.md` to write `.agents/context/product.md` and `.agents/context/roadmap.md` (`T-01…` tickets with their lane and state).
3. **Execute tasks:** Route small fixes through the **Express** lane (`.agents/work/<YYYY-MM-DD>/<agent>.md`) or features through **Standard** / **Full** lanes (`.agents/work/<YYYY-MM-DD>/<slug>/plan.md`).

## Provider Adapter Output

`sync-adapters.sh` writes `antigravity`, `claude`, and `deepseek` agents to `.claude/agents/`. For `opencode`, it writes to `.opencode/agent/` and emits `read-only`/`docs-only` permissions for restricted roles.