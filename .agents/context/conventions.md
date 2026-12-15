# Code, API & Git Conventions

> Project-specific naming, error handling, API contract, and testing conventions. Loaded by `backend`, `frontend`, `qa`, and `reviewer` to keep new code consistent with the existing codebase.

## File & Identifier Naming
- **Folders & Non-Component Files:** `<TODO: kebab-case (e.g. create-invoice.use-case.ts) | camelCase>`
- **UI Component Files:** `<TODO: PascalCase (e.g. InvoiceTable.tsx) | kebab-case (invoice-table.tsx)>`
- **Variables & Functions:** `<TODO: camelCase (TS/Java/Go) | snake_case (Python/Rust)>` (prefix booleans with `is`, `has`, `can`, or `should`)
- **Types, Interfaces & Classes:** `PascalCase` (avoid `I` prefixes on interfaces unless already standard in this repo)
- **Constants & Env Vars:** `UPPER_SNAKE_CASE`

## Validation & Error Handling
- **Boundary Validation:** Parse and validate all external inputs (HTTP payloads, query params, forms, webhooks, env vars) at entrypoints using `<TODO: Zod | Valibot | Pydantic>`.
- **Domain vs. Transport Errors:** Raise typed domain errors (`<TODO: e.g. NotFoundError, ConflictError, ForbiddenError>`) inside use cases; map them to HTTP status codes exclusively in inbound adapters.
- **Safe Error Payloads:** Never expose stack traces, raw SQL/ORM errors, or internal system details to clients.

## API & Data Contracts
- **JSON Casing:** `<TODO: camelCase | snake_case>`
- **Error Response Envelope:** `<TODO: e.g. { error: { code: string, message: string, fieldErrors?: Record<string, string[]> } }>`
- **Pagination Pattern:** `<TODO: Cursor-based (?cursor=&limit=) | Offset-based (?page=&pageSize=)>`

## Testing Conventions
- **Unit Tests:** `<TODO: Co-located (*.test.ts) | Mirrored under tests/unit/>`
- **Integration & E2E Tests:** Placed in the test path declared in `.agents/context/stack.md`.
- **Naming Style:** Describe observable behavior (`should reject expired invoice`), never generic names (`test1`).
- **Scope (`ponytail`):** Test business invariants, branches, parsers, money/security logic, and bug regressions; avoid testing framework internals or trivial pass-through code.

## Git & Commit Standards
- **Commit Messages:** Conventional Commits (`feat:`, `fix:`, `refactor:`, `test:`, `docs:`, `chore:`) in imperative mood (`< 72` chars).
- **Branch Naming:** `<TODO: feat/<slug>, fix/<slug>, chore/<slug>>`