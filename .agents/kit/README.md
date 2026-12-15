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

- **Express:** Small, isolated changes. A specialist runs `unslop` and project checks, then appends a `<= 8`-line entry (including `Agents Used`, files, ticket, and check results) to `.agents/work/<YYYY-MM-DD>/<agent>.md` following `.agents/kit/templates/work/express-log.md`. Use `express.md` only when the change is executed directly in the main chat without a specialist role. The task is not complete until the report exists.
- **Standard:** Features within the existing architecture. Work is tracked in `.agents/work/<YYYY-MM-DD>/<slug>/plan.md` and pauses for Human Gate 1 after the product/UX specification.
- **Full:** New domains, schema changes, external integrations, or Greenfield work. It uses both Human Gates and the full architecture, implementation, QA, security, and review pipeline.

## Prerequisites & Configuration

Git and Bash are needed to run the shell scripts. `uv` is optional and is only consulted when `install.sh --with-tools` is used to install the optional `graphifyy` tool.

### Agent Access Scopes and Project Safety

`agents/*.md` frontmatter may declare an `access_scope` that `sync-adapters.sh` compiles into provider-specific permissions:

- **`claude` / `deepseek`:** `read-only` becomes `tools: Read, Grep, Glob` (no writes, no terminal) for `reviewer`; `docs-only` becomes `tools: Read, Grep, Glob, Write, Edit` (no terminal) for `product-ux`, `architect`, and `security`. `tools:` cannot restrict paths, so `install.sh` seeds `.claude/settings.json` with a project-wide deny-list (`git push`, `rm -rf`, `pwsh`/`powershell`, `Remove-Item -Recurse`, and `Read`/`Write`/`Edit` of `.env*`). It is created only when missing or with `--force`, and `uninstall.sh --purge` removes it.
- **`opencode`:** `read-only` compiles to edit/bash deny permissions; `docs-only` additionally allows writes under `.agents/**`. Terminal access remains denied in both scopes.
- **`antigravity`:** `read-only` and `docs-only` compile to `commandExecutionPolicy: off` (no terminal execution). The field `tools:` is intentionally omitted to avoid invalid native tool names; `reviewer`'s no-write restriction remains enforced by its prompt guardrails until native tool names are verified.

Antigravity does not read `.claude/settings.json` and has no repository-versioned deny-list. Apply the equivalent protection once in `~/.gemini/antigravity-cli/settings.json` (merge into existing settings) and keep the App's **Request Review** preset enabled as a second gate:

```json
{
  "permissions": {
    "deny": [
      "Bash(git push*)",
      "Bash(rm -rf*)",
      "Bash(Remove-Item*-Recurse*)",
      "Bash(pwsh*git push*)",
      "Bash(powershell*git push*)",
      "PowerShell(git push*)",
      "PowerShell(rm -rf*)",
      "PowerShell(Remove-Item*-Recurse*)",
      "Read(.env)",
      "Read(.env.*)",
      "Write(.env)",
      "Write(.env.*)",
      "Edit(.env)",
      "Edit(.env.*)"
    ]
  }
}
```

The installer and update script use these source settings:

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `AGENTS_KIT_REPO` | No | `https://github.com/JeisiRosales/agents-kit.git` | Git repository used as the kit source. |
| `AGENTS_KIT_REF` | No | `main` | Branch or ref cloned by install and update scripts. |

`sync-adapters.sh` reads these optional settings from the environment and, when present, `.agents/adapters.env`:

| Variable | Required | Description |
| --- | --- | --- |
| `AGENTS_PROVIDER` | No | Provider: `antigravity`, `claude`, `deepseek`, or `opencode`. |
| `MODEL_PRO` | No | Model selection for pro-tier agents (`orchestrator`, `architect`). Antigravity accepts only `inherit`, `pro`, or `flash` (default `inherit`); other providers expect a model ID. Falls back to `MODEL_REASONING` if unset. |
| `MODEL_REASONING` | No | Model selection for reasoning-tier agents (`product-ux`, `security`, `reviewer`). Antigravity accepts only `inherit`, `pro`, or `flash` (default `inherit`); other providers expect a model ID. |
| `MODEL_FAST` | No | Model selection for fast-tier agents (`backend`, `frontend`, `qa`). Antigravity accepts only `inherit`, `pro`, or `flash` (default `flash`); other providers expect a model ID. |
| `AGENTS_OUT_DIR` | No | Override the generated agent output directory. |

For Antigravity, defaults are `MODEL_PRO=inherit`, `MODEL_REASONING=inherit`, and `MODEL_FAST=flash`; invalid values emit a `[WARN]` and fall back to those defaults. For `claude`, `deepseek`, and `opencode`, unset model overrides omit `model` and defer to the host tool's default.

## Local Setup & Scripts

### Direct Bash Execution

Clone this repository, then install the kit into a project directory:

```bash
git clone https://github.com/JeisiRosales/agents-kit.git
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

    $RepoUrl = "https://github.com/JeisiRosales/agents-kit.git"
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
   - **Existing codebase:** Run `/bootstrap-context` in Antigravity or `@.agents/kit/skills/bootstrap-context/SKILL.md` in other tools to populate `.agents/context/` from verified repository files.
   - **Greenfield project:** Start with `orchestrator` (or `@orchestrator`) to define the stack and domain before writing code.
   - **Product scope and sprints (on demand):** Run `/product-planner` in Antigravity or `@.agents/kit/skills/product-planner/SKILL.md` in other tools to write `.agents/context/product.md` and `.agents/context/roadmap.md` (`T-01…` tickets with their lane and state).
3. **Execute tasks:** Route small fixes through the **Express** lane (`.agents/work/<YYYY-MM-DD>/<agent>.md`) or features through **Standard** / **Full** lanes (`.agents/work/<YYYY-MM-DD>/<slug>/plan.md`). Before declaring an Express task complete, create or append its daily report with the full `Agents Used` list.

## Provider Adapter Output

| Provider | Generated outputs | Compiled permissions |
| --- | --- | --- |
| `antigravity` | `.agents/agents/*.md`, `.agents/skills/<name>/SKILL.md`, `.agents/rules/*.md` | `commandExecutionPolicy: off` for `read-only` and `docs-only`; no `tools:` field |
| `claude` / `deepseek` | `.claude/agents/*.md` | `tools:` allow-list for `read-only` and `docs-only` |
| `opencode` | `.opencode/agent/*.md` | `permission:` edit/bash scopes |

The sync manifest `.agents/.synced-agents` tracks every generated agent, skill, and rule. Switching providers or removing kit content deletes only those managed files and their empty adapter directories; `.agents/context/`, `.agents/work/`, and manually created files are preserved.