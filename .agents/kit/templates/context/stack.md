# Tech Stack & Path Map

> Single source of truth for technologies and physical paths in this repository. Agents must resolve all file creation and imports against this map.

## Core Technologies
- **Repository Shape:** `<TODO: Single-repo | Monorepo (Turborepo / pnpm workspaces)>`
- **Language & Runtime:** `<TODO: TypeScript / Node.js 22 | Python 3.12 | Go>`
- **Package Manager:** `<TODO: pnpm | npm | bun | uv>`
- **Frontend Framework:** `<TODO: Next.js | React + Vite | Astro | None>`
- **Styling & UI System:** `<TODO: Tailwind CSS + shadcn/ui | CSS Modules>`
- **Backend Framework:** `<TODO: NestJS | Fastify | Hono | Next.js Route Handlers | FastAPI>`
- **Database & ORM:** `<TODO: PostgreSQL + Drizzle | Prisma | Supabase>`
- **Testing Runner:** `<TODO: Vitest | Jest | Playwright | Pytest>`

## Dynamic Project Paths
*(Use these exact paths when generating modules, migrations, components, or tests)*

| Logical Role | Target Path in Repo | Notes |
| :--- | :--- | :--- |
| **UI Primitives / Design System** | `<TODO: packages/ui/src or src/components/ui>` | Shared reusable components & tokens |
| **App Views / Pages** | `<TODO: apps/web/src/app or src/pages>` | Route entrypoints & screen composition |
| **API / Controllers / Adapters** | `<TODO: apps/api/src/http or src/api>` | Inbound HTTP/RPC handlers & validation |
| **Domain & Use Cases** | `<TODO: apps/api/src/modules or src/domain>` | Core business logic & ports |
| **DB Schema & Migrations** | `<TODO: packages/db/src or prisma/ or drizzle/>` | Schemas, migrations, and seed scripts |
| **Integration & E2E Tests** | `<TODO: tests/ or apps/*/tests>` | Test suites outside unit co-location |

## Path Aliases
*(Mirror `tsconfig.json` / `pyproject.toml` aliases so imports never break)*
- `@/*` -> `<TODO: ./src/*>`
- `@ui/*` -> `<TODO: ./packages/ui/src/*>`
- `@db/*` -> `<TODO: ./packages/db/src/*>`

## Key Installed Libraries
- **Validation:** `<TODO: zod | valibot | pydantic>`
- **Auth:** `<TODO: Better Auth | Auth.js | Supabase Auth | JWT>`
- **State / Data Fetching:** `<TODO: TanStack Query | Zustand | Server Actions>`
- **Other Core Packages:** `<TODO: list only key installed dependencies>`