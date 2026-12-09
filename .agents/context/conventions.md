# Code, API & Git Conventions

## File & Identifier Naming
- **Folders & Non-Component Files:** Feature folders use PascalCase or lowercase feature names; non-component files use lower camel or dot-separated names, such as `contact.schema.ts` and `submitContact.action.ts`.
- **UI Component Files:** PascalCase for React components, such as `ProjectCard.tsx`.
- **Variables & Functions:** camelCase; boolean state commonly uses `is`, `has`, or `should`.
- **Types, Interfaces & Classes:** PascalCase; avoid `I` prefixes.
- **Constants & Env Vars:** `UPPER_SNAKE_CASE`.

## Validation & Error Handling
- **Boundary Validation:** Zod validates contact form input in the shared schema and again in the Server Action.
- **Domain vs. Transport Errors:** The contact action returns `{ success: true }` or `{ error: string }`; provider failures are converted to user-facing fallback text.
- **Safe Error Payloads:** Never expose stack traces, provider internals, or implementation details to clients.

## API & Data Contracts
- **JSON Casing:** No JSON API contract is present.
- **Error Response Envelope:** Contact Server Action uses `{ error: string }`; no shared API envelope exists.
- **Pagination Pattern:** No paginated API is present.

## Testing Conventions
- **Unit Tests:** None configured.
- **Integration & E2E Tests:** None configured.
- **Test Path:** `N/A`.
- **Scope:** Test business invariants, parsers, security-sensitive branches, external integrations, and bug regressions where added.

## Git & Commit Standards
- **Commit Messages:** Recent history uses Conventional Commits such as `feat:`, `fix:`, `test:`, and `revert` in short imperative English.
- **Branch Naming:** No repository convention is documented.
