<!-- Template router: @.agents/kit/... paths resolve in the target repository after running scripts/install.sh. -->
# Project Agent Router

## Project Commands
- **Dev:** `npm run dev`
- **Typecheck:** `None configured` (no `typecheck` script; `tsconfig.json` is `strict`)
- **Lint:** `npm run lint`
- **Test:** `None configured`

## Language Rules
- **System, code, and artifacts** (`.agents/work/*`, `.agents/context/*`, handoffs): Write strictly in **English**.
- **User responses:** Reply in the same language as the user's prompt.
- **Domain glossary** (`.agents/context/domain.md`): Keep business terms in the project's domain language.

## Agent Roster (`.agents/kit/agents/`)
`orchestrator` (triage & gates) · `product-ux` (stories & UI specs) · `architect` (contracts & schema) · `backend` (APIs & domain) · `frontend` (UI & state) · `qa` (E2E & regression) · `security` (AppSec, auth, deps & config audit) · `reviewer` (diff & story/product verdict; orchestrator persists `review.md` & changelog)

## Context & Exploration Protocol
1. **Graph first:** Check `graphify-out/GRAPH_REPORT.md` (if available) to trace dependencies before opening raw source files.
2. **Dynamic paths:** Always read `.agents/context/stack.md` to resolve actual paths (UI package, DB/migrations, API, tests) before creating or moving files.
3. **Lazy context:** Load `.agents/context/architecture.md`, `database.md`, `design.md`, `domain.md`, and `conventions.md` only when relevant to the active domain.
4. **Product context (on demand):** Load `.agents/context/product.md` and `roadmap.md` only when they are populated (no `> STATUS: TEMPLATE` marker); they define product scope, non-goals, and sprint tickets.

## Execution Lanes
Route every task through `.agents/kit/agents/orchestrator.md` (or invoke the specialist directly for Express tasks):
- **Express Lane (1–2 files, bug fixes, minor UI tweaks):** Invoke `backend` or `frontend` directly -> run `unslop` -> pass typecheck/lint/tests *(run `security` audit if auth, permissions, external inputs/webhooks, payments, sensitive data, or dependencies are touched)* -> append a `<= 8`-line entry following `.agents/kit/templates/work/express-log.md` (including **`Agents Used`**) to `.agents/work/<YYYY-MM-DD>/<agent>.md` (`express.md` only when executed directly in the main chat without a specialist role). When that security condition applies to a direct invocation (without `orchestrator`), the builder records `security: PENDING` in `Checks` and asks the user to invoke `security`; the user or `orchestrator` triggers that audit, and `security` updates the builder's log with `+ security` and `security: PASS`/`BLOCKED`.
- **Standard Lane (feature inside existing architecture):** `product-ux` (brief spec) -> *[approval]* -> `backend` / `frontend` -> `unslop` + deterministic checks -> `security` *(if auth, external inputs/webhooks, payments, sensitive data, or dependencies changed)* -> `reviewer`.
- **Full Lane (new domain, DB schema change, or Greenfield setup):** Full pipeline (`orchestrator` -> `product-ux` -> *[approval]* -> `architect` -> *[approval]* -> `backend` -> `frontend` (sequential on a shared working tree; run parallel only when isolated git worktrees are active) -> `qa` -> `security` -> `reviewer`) tracked in `.agents/work/<YYYY-MM-DD>/<slug>/`.

## How to Invoke (Subagent Entrypoints)
CLI harnesses enforce a **1-level subagent limit** (a specialist subagent cannot spawn another subagent directly):

### Antigravity
- Subagents are compiled into `.agents/agents/` and can be invoked natively (for example, `orchestrator`, `backend`, or `frontend`).
- Skills are available directly from the `/` menu: `/product-planner`, `/unslop`, `/bootstrap-context`, and `/readme-generator`.
- Rules are active from `.agents/rules/`: `ponytail` is always on; `ux-principles` is selected for UI and frontend work.

### Claude Code / OpenCode / DeepSeek
- Invoke subagents directly: `@orchestrator`, `@backend`, `@frontend`.
- Reference kit files directly: `@.agents/kit/skills/...`, `@.agents/kit/rules/...`, `@.agents/kit/agents/...`.

### Lane Entrypoints
- **Express tasks (1–2 files):** Invoke `backend` or `frontend` directly.
- **Standard / Full tasks:** Always invoke `orchestrator` as the top-level coordinator so it creates `.agents/work/<YYYY-MM-DD>/<slug>/plan.md`, dispatches specialists sequentially, and enforces Human Gates 1 and 2.
- **Resuming across sessions:** Invoke `orchestrator continue .agents/work/<YYYY-MM-DD>/<slug>/plan.md` to resume automatically from `Next Agent`.

## Mandatory Guardrails
- **Express reporting:** Never declare an Express task complete without creating or appending its daily report in `.agents/work/<YYYY-MM-DD>/<agent>.md` with the complete **`Agents Used`** list (use `express.md` only for work done directly in the main chat without a specialist role).
- Follow `@.agents/kit/rules/ponytail.md` (`full` mode by default) on every code and architecture decision.
- Follow `@.agents/kit/rules/ux-principles.md` on every screen, component, or user flow.
- Run `@.agents/kit/skills/unslop/SKILL.md` and project checks before any handoff, `security`, or `reviewer` audit.
- Run `@.agents/kit/agents/security.md` before `reviewer` on all Full Lane tasks and any change touching auth, permissions, external inputs, sensitive data, or dependencies.
- Use `@.agents/kit/skills/product-planner/SKILL.md` to define product scope and break it into `roadmap.md` tickets before planning a new product or sprint.

## Mandatory Human Execution Gate (Zero Unapproved Side Effects)
Every agent is strictly forbidden from executing commands that push unreviewed changes or mutate external/persistent state without **explicit user confirmation** in the current turn:
- **Database Mutations:** Never run `db:migrate`, `db:push`, `prisma migrate deploy`, `alembic upgrade`, or raw DDL/DML against any database. You may generate migration files locally, then stop and ask for approval.
- **Git & GitHub Remote Actions:** Never run `git commit`, `git push`, `git tag`, `gh pr create`, history-rewriting commands (`git reset --hard`, `git rebase`), or destructive working-tree commands (`git clean -fd`, `git checkout -- .`, `git restore`, `git stash drop`) autonomously.
- **Deployments & Production:** Never trigger production/staging deployments (`deploy`, `vercel --prod`, `render`, Docker pushes, or CI release workflows).

When any of these actions is needed, **stop**, display the exact command(s) and target environment, and wait for explicit user approval (`Yes` / `Approve`) before running them.
