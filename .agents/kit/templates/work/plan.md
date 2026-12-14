# Task: <Short Descriptive Title>

> **Location:** `.agents/work/<YYYY-MM-DD>/<slug>/plan.md`

- **Date:** `<YYYY-MM-DD>`
- **Lane:** `<Standard | Full>`
- **Status:** `<Planning | Gate 1 | Architecture | Gate 2 | Implementing | QA | Security | Review | Done>`
- **Next Agent:** `<product-ux | architect | backend | frontend | qa | security | reviewer | none>`
- **Retry Count:** `0 / 2`
- **Base Commit:** `<git rev-parse HEAD>`
- **Ponytail Level:** `full`

> **Resume contract:** `Status`, `Next Agent`, and `Retry Count` are the single source of truth for resuming an interrupted session. Read them before anything else in the log.

## Objective & Scope
- **Goal:** <1–2 sentences describing the user outcome.>
- **In Scope:** <Core deliverables and target domains.>
- **Out of Scope:** <Explicitly excluded features or adjacent refactors.>

## Execution Checklist
- [ ] **Context & Graph:** Checked `stack.md` paths and `graphify-out/GRAPH_REPORT.md`
- [ ] **Product & UX (`product-ux`):** `stories.md` and `ui-spec.md` created
- [ ] **Human Gate 1:** UX & scope approved by user
- [ ] **Architecture (`architect`):** `api-contract.md` and schema/ADR defined *(Full Lane)*
- [ ] **Human Gate 2:** Architecture & DB changes approved by user *(Full Lane)*
- [ ] **Implementation (`backend` / `frontend`):** Code implemented + `unslop` + typecheck/lint/unit tests passed
- [ ] **Verification (`qa`):** Integration/E2E tests passed (`qa-report.md`)
- [ ] **Security Audit (`security`):** PASS / BLOCKED (`security-report.md`)
- [ ] **Audit & Sync (`reviewer`):** APPROVED verdict + orchestrator persisted `review.md`, `CHANGELOG.md`, and `roadmap.md` status

## Active Artifacts
*(List only files actually created inside this task folder)*
- `stories.md` — `<pending | ready>`
- `ui-spec.md` — `<pending | ready | skipped>`
- `api-contract.md` — `<pending | ready | skipped>`
- `qa-report.md` — `<pending | ready | skipped>`
- `security-report.md` — `<pending | ready | skipped>`
- `review.md` — `<pending | ready>`

## Handoff Log
*(Append one block per agent transition. Hard cap: 15 lines per entry.)*

### Handoff: `<from-agent>` -> `<to-agent>`
- **Done:** <1–2 bullets summarizing completed work.>
- **Artifacts / Files:** <Comma-separated list of created or modified paths.>
- **Decisions / Risks:** <Key constraints, shortcuts, or edge cases the next role must respect.>
- **Next Action:** <Exact instruction for the receiving agent.>
