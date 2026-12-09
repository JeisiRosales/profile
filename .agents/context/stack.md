# Tech Stack & Path Map

> Single source of truth for technologies and physical paths in this repository. Agents must resolve all file creation and imports against this map.

## Core Technologies
- **Repository Shape:** Single-repo
- **Language & Runtime:** TypeScript 5 with Node.js and strict compiler settings
- **Package Manager:** npm (`package-lock.json`)
- **Frontend Framework:** Next.js 16 App Router with React 19
- **Styling & UI System:** Tailwind CSS 4 plus custom CSS theme utilities
- **Backend / Server Logic:** Next.js Server Actions and a Resend-backed mail integration
- **Database & ORM:** None configured
- **Testing Runner:** None configured

## Dynamic Project Paths
*(Use these exact paths when generating modules, migrations, components, or tests)*

| Logical Role | Target Path in Repo | Notes |
| :--- | :--- | :--- |
| **UI Primitives / Design System** | `src/components/ui/` | Shared layout, controls, link, badge, and mascot components |
| **App Views / Pages** | `src/app/` | App Router layouts and route entrypoints |
| **API / Controllers / Adapters** | `src/features/home/components/ContactSection/actions/` and `src/services/` | Server Action plus Resend infrastructure adapter |
| **Domain & Use Cases** | `src/features/` | Feature components, static feature data, validation, and contact use-case action |
| **DB Schema & Migrations** | `N/A` | No schema or migration files are present |
| **Integration & E2E Tests** | `N/A` | No test directory or test runner is configured |

## Path Aliases
*(Mirror `tsconfig.json` / `pyproject.toml` aliases so imports never break)*
- `@/*` -> `./src/*`
- `@public/*` -> `./public/*`
- `@ui/*` -> Not configured
- `@db/*` -> Not configured

## Key Installed Libraries
- **Validation:** Zod 4 with React Hook Form and `@hookform/resolvers`
- **Auth:** None
- **State / Data Fetching:** React state; Next.js Server Actions
- **Other Core Packages:** Framer Motion 13, Iconify React, Resend, OpenNext Cloudflare, Wrangler