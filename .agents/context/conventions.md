# Code, API & Git Conventions

> Project-specific naming, error handling, API contract, and testing conventions. Loaded by `backend`, `frontend`, `qa`, and `reviewer` to keep new code consistent with the existing codebase.

## File & Identifier Naming
- **Folders & Non-Component Files:** Feature folders lowercase (`projects`, `home`); component subfolders PascalCase (`ContactSection/`, `TrustSection/`); `actions/`, `schemas/`, `data/` lowercase. Non-component files use dotted suffix: `*.data.ts`, `*.action.ts`, `*.schema.ts`, `*.service.ts`
- **UI Component Files:** `PascalCase.tsx` (`ProjectCard.tsx`); hooks `useCamelCase.ts`
- **Variables & Functions:** `camelCase` (prefix booleans with `is`, `has`, `can`, or `should`)
- **Types, Interfaces & Classes:** `PascalCase` (avoid `I` prefixes on interfaces unless already standard in this repo)
- **Constants & Env Vars:** `UPPER_SNAKE_CASE`

## Validation & Error Handling
- **Boundary Validation:** Parse and validate all external inputs (HTTP payloads, query params, forms, webhooks, env vars) at entrypoints using Zod.
- **Domain vs. Transport Errors:** Raise typed domain errors (none; not used) inside use cases; map them to HTTP status codes exclusively in inbound adapters.
- **Safe Error Payloads:** Never expose stack traces, raw SQL/ORM errors, or internal system details to clients.

## API & Data Contracts
- **JSON Casing:** N/A (no HTTP API)
- **Error Response Envelope:** Server Actions return `{ success: true }` or `{ success: false; errorCode: ContactErrorCode }` (see `submitContact.action.ts`); Zod schemas emit locale-agnostic validation keys (`ContactValidationErrorKey`) resolved by UI dictionaries.
- **Pagination Pattern:** N/A

## Testing Conventions
- **Unit Tests:** None configured; no tests exist
- **Integration & E2E Tests:** Placed in the test path declared in `.agents/context/stack.md`.
- **Naming Style:** Describe observable behavior (`should reject expired invoice`), never generic names (`test1`).
- **Scope (`ponytail`):** Test business invariants, branches, parsers, money/security logic, and bug regressions; avoid testing framework internals or trivial pass-through code.

## Git & Commit Standards
- **Commit Messages:** Conventional Commits (`feat:`, `fix:`, `refactor:`, `test:`, `docs:`, `chore:`) in imperative mood (`< 72` chars).
- **Branch Naming:** `<TODO: needs human input>`

## Observed Code Style
- 4-space indentation, double quotes, semicolons; bilingual `es` / `en` user-facing copy via `src/i18n/dictionaries.ts` and `get*(locale)` data selectors, comments mixed Spanish/English.
- Recent commits follow Conventional Commits (`feat:`, `fix:`, `refactor:`).
- Static imagery lives under `public/assets/` as WebP: project galleries ≤1600px wide (q≈78), nav/footer logos 96px, client logos ≤360px, About 768×768; metadata assets live in `public/assets/logos/` (`favicon-32.png`, `favicon-48.png`, `apple-touch-icon.png`, `og-image.jpg` 1200×630).
- Lint: ESLint 9 with `eslint-config-next` (core-web-vitals + typescript).
