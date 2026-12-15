---
name: bootstrap-context
description: >
  Scans an existing codebase using Graphify reports, package manifests, and
  configuration files to replace <TODO> placeholders in AGENTS.md and populate
  .agents/context/ accurately without inventing facts.
---

# Bootstrap Context

Analyze an existing repository and populate `AGENTS.md` and `.agents/context/` with verified project facts so every agent operates with accurate paths, commands, and architectural boundaries.

## Discovery Protocol

Execute these steps in order using read-only inspection first:

1. **Structural Graph & Top-Level Layout**
   - Read `graphify-out/GRAPH_REPORT.md` first (if present) to map modules, entrypoints, and dependency hubs without reading raw source files blindly.
   - Inspect root manifests (`package.json`, `pnpm-workspace.yaml`, `turbo.json`, `pyproject.toml`, `requirements.txt`, `go.mod`, `Cargo.toml`, `pom.xml`, `build.gradle`, `build.gradle.kts`, `composer.json`, `supabase/config.toml`, `tsconfig.json`) and list top-level directories (`src/`, `apps/`, `packages/`, `libs/`, `supabase/`, `tests/`).

2. **Populate `AGENTS.md` Commands**
   - Extract the exact scripts for **Dev**, **Typecheck**, **Lint**, and **Test** from `package.json` or task runners (`Makefile`, `pyproject.toml`).
   - Replace the `<TODO: ...>` placeholders in `AGENTS.md`. If a script does not exist in the repo, mark it as `None configured` rather than guessing.

3. **Populate `.agents/context/stack.md`**
   - Fill **Core Technologies** (repo shape, language/runtime, package manager, frontend, styling/UI, backend, DB/ORM, test runner) and **Key Installed Libraries** strictly from dependency manifests.
   - Resolve the exact physical directories in **Dynamic Project Paths** (`UI Primitives`, `App Views`, `API / Controllers`, `Domain & Use Cases`, `DB Schema & Migrations`, `Integration & E2E Tests`) and mirror `tsconfig.json` / workspace path aliases (or mark `N/A` if the language uses standard package/module imports such as Java, Go, or Python).

4. **Populate `.agents/context/design.md`**
   - Inspect global CSS files, Tailwind config (`tailwind.config.*` or `@theme` in CSS), and the detected UI primitives directory.
   - If tokens or reusable UI components exist: extract semantic color variables, fonts, border radius, list existing components in **Reusable UI Component Inventory**, and switch **Status** from `GREENFIELD` to `ACTIVE`.
   - If the repository has no frontend or UI layer, set **Status** to `N/A (Backend-only)` and leave token tables untouched.

5. **Populate `.agents/context/architecture.md` & `database.md`**
   - In `architecture.md`: document the actual folder layering observed in the codebase, dependency flow rules, and existing bounded contexts/modules.
   - In `database.md`: identify the DB engine, ORM, and migration command; index existing tables grouped by domain and key foreign-key relationships from schema files (`schema.prisma`, Drizzle schemas, SQL migrations, or ORM models).

6. **Populate `.agents/context/domain.md` & `conventions.md`**
   - In `domain.md`: extract core business entities, user roles, and domain invariants evident in models/validators. Keep domain terms in the project's business language mapped to English code identifiers.
   - In `conventions.md`: document observed file/identifier casing, validation library, API error envelope, test file placement, and recent git commit style (`git log -n 10 --oneline`).

## Guardrails
- **Zero fabrication:** Never invent paths, commands, architectural patterns, or business rules not backed by files in the repository. Leave `<TODO: needs human input>` where intent cannot be inferred from code.
- **Preserve manual edits:** If any file in `.agents/context/` already contains non-template notes, merge new findings without overwriting existing human decisions.
- **Token discipline (`ponytail`):** Keep tables compact and factual; list module indexes rather than dumping full file trees or raw schemas.

## Completion Report
End with a concise summary listing:
- Updated files in `AGENTS.md` and `.agents/context/`.
- Detected dynamic paths and `design.md` status (`ACTIVE` vs `GREENFIELD`).
- Any remaining `<TODO>` items that require user confirmation.