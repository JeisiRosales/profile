---
name: unslop
description: >
  Audits and cleans the active git diff before any agent handoff or reviewer
  gate. Removes AI-generated noise, scope creep, unsafe type/error shortcuts,
  and UI slop while preserving trust-boundary checks and required behavior.
---

# Unslop — Diff Hygiene & Slop Removal

Run a surgical cleanup pass over **only your own** uncommitted changes (`git status --short` and `git diff -- <your-files>`) after implementation and before creating a `Handoff` or submitting to `reviewer`.

## 1. Scope & Diff Discovery
1. Collect only the file paths created or modified by the current specialist during this turn (`git status --short`).
2. Run `git diff -- <owned-file-paths>` to inspect **only** your own changes. Never inspect, reformat, or revert uncommitted files belonging to another specialist's layer.
3. Untracked new files do not appear in `git diff`; open them directly so a new file is never implicitly judged clean.

## 2. 5-Point Diff Audit

Inspect every modified and newly created file in the active diff against these checks:

1. **Scope & Path Containment**
   - Revert unrelated formatting churn, untouched-file edits, or speculative refactors outside the active task scope.
   - Verify every new file lives in the exact directory mapped in `.agents/context/stack.md`.

2. **Execution & Comment Noise**
   - Remove temporary debug statements (`console.log`, `print`, `debugger`), commented-out code blocks, and unused imports or variables.
   - Delete obvious comments that restate *what* the code does; keep comments only when explaining non-obvious business constraints or trade-offs (*why*).

3. **Type & Error-Handling Shortcuts**
   - Replace `any`, unsafe double-casts (`as unknown as`), unjustified linter suppressions (`@ts-ignore`, `eslint-disable`), and empty `catch {}` blocks with explicit types and domain errors per `.agents/context/conventions.md`.

4. **Speculative Abstractions (`ponytail` alignment)**
   - Inline single-use helpers, pass-through wrappers, and premature abstractions added during the task (`@.agents/kit/rules/ponytail.md`).
   - **Never cut** boundary input validations, security checks, null/error guards on external data, or behavior required by acceptance criteria.

5. **UI & Copy Hygiene (`ux-principles` alignment)**
   - For frontend diffs, replace hardcoded colors/spacing with semantic tokens from `.agents/context/design.md`.
   - Remove placeholder copy (*Lorem ipsum*, `"Submit"`, `"OK"`) and flatten any nested card-within-a-card wrappers (`@.agents/kit/rules/ux-principles.md`).

## 3. Verification Gate

After cleaning the diff:
1. Run the **Typecheck**, **Lint**, and **Test** commands declared in `AGENTS.md`.
2. Re-check `git diff --stat` to confirm only intentional, clean changes remain.

## 4. Handoff Note

Summarize cleanup actions in 1–2 concise bullets inside your `Handoff` entry (or state `Clean diff — no slop detected`).