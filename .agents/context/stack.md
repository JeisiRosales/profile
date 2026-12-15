# Tech Stack & Path Map

> Single source of truth for technologies and physical paths in this repository. Agents must resolve all file creation and imports against this map.

## Core Technologies
- **Repository Shape:** Single-repo
- **Language & Runtime:** TypeScript 5 (`strict`), Node.js 24.12.0 (`.nvmrc`), React 19.2
- **Package Manager:** npm (`package-lock.json`)
- **Frontend Framework:** Next.js 16.3 (App Router)
- **Styling & UI System:** Tailwind CSS v4 (`@theme` in `src/app/globals.css`), custom primitives, `framer-motion`, `@iconify/react`
- **Backend Framework:** Next.js Server Actions (`"use server"`); no route handlers
- **Database & ORM:** None
- **Testing Runner:** None configured
- **Deployment:** Cloudflare Workers via `@opennextjs/cloudflare` (`wrangler.jsonc`, scripts `build:worker`, `deploy`, `preview`)

## Dynamic Project Paths
*(Use these exact paths when generating modules, migrations, components, or tests)*

| Logical Role | Target Path in Repo | Notes |
| :--- | :--- | :--- |
| **UI Primitives / Design System** | `src/components/ui/` | `Button`, `Container`, `SmartLink`, `TechBadge`, `mascot/` |
| **App Views / Pages** | `src/app/` (routes) + `src/features/<feature>/components/` | `page.tsx` composes feature sections; layout chrome in `src/components/layout/` |
| **API / Controllers / Adapters** | `src/features/<feature>/**/actions/*.action.ts` | Server Actions only |
| **Domain & Use Cases** | N/A | No separate domain layer; schemas in `**/schemas/`, infra in `src/services/` |
| **DB Schema & Migrations** | N/A | No database |
| **Integration & E2E Tests** | N/A | No tests present |

## Path Aliases
- `@/*` -> `./src/*`
- `@public/*` -> `./public/*`

## Key Installed Libraries
- **Validation:** `zod` ^4 (+ `react-hook-form`, `@hookform/resolvers`)
- **Auth:** None
- **State / Data Fetching:** React `useState`; Server Actions
- **Other Core Packages:** `resend` (email), `framer-motion`, `@iconify/react`, `@iconify-react/pixel`
