# System Architecture & Layer Boundaries

> Source of truth for module boundaries, dependency direction, and architectural decisions. Loaded by `architect`, `backend`, `frontend`, and `reviewer` when adding modules or auditing layer integrity.

## Architectural Pattern
- **Style:** Feature-sliced Next.js App Router single-page portfolio (edge-rendered bilingual static content + one Server Action).
- **Core Dependency Rule:** `app/` composes `features/`, `components/layout/`, and `i18n/`; `features/` and `components/layout/` may use `components/ui/`, `data/`, `i18n/`, `services/`, and `hooks/`. `data/` may import pure types from `i18n/config`. Neither `components/ui/` nor `i18n/` may import from `features/`.

## Layer Boundaries
*(Physical paths are resolved from `.agents/context/stack.md`)*

| Layer | Path | Responsibility | Observed imports |
| :--- | :--- | :--- | :--- |
| **Routes** | `src/app/` | `layout.tsx` (`generateMetadata`, `LanguageProvider`, JSON-LD), `page.tsx` (home composition), `robots.ts`, `sitemap.ts`, `not-found.tsx`, `globals.css` (tokens) | `features/*`, `components/layout`, `i18n/*` |
| **Internationalization** | `src/i18n/` | Locale config & RFC 9110 `Accept-Language`/cookie resolver (`config.ts`), typed ES/EN dictionaries (`dictionaries.ts`), server request helper (`server.ts`), client context & hook (`LanguageProvider.tsx`) | React, `next/headers` (`server.ts` only) |
| **Features** | `src/features/<feature>/{components,data,actions,schemas}` | Sections and their localized data selectors, schemas, and actions | `components/ui`, `data/`, `i18n/`, `services/` |
| **Shared UI** | `src/components/ui/` | Reusable primitives | none from features |
| **Layout chrome** | `src/components/layout/` | `NavBar` (with `ES / EN` toggle), `Footer` | `components/ui`, `data/`, `i18n/` |
| **Shared data** | `src/data/` | Navigation (`getMainNav`), socials, tech metadata, clients (`getClients`) | `i18n/config` (types only) |
| **Services** | `src/services/` | Outbound integrations (`mail.service.ts` → Resend) | external SDKs only |
| **Hooks** | `src/hooks/` | Shared client hooks (`useScrollPosition.ts`) | React |

## Module / Bounded Context Map

| Module | Core Responsibility | Public Interface |
| :--- | :--- | :--- |
| `i18n` | Bilingual (`es`/`en`) resolution, dictionaries, and client locale state | `Locale`, `resolveLocale`, `getRequestLocale`, `DICTIONARIES`, `LanguageProvider`, `useLanguage` |
| `features/home` | Hero, trust/infra, about, contact sections | `HeroSection`, `TrustSection`, `AboutSection`, `ContactSection`, `getTrustData`, `getInfraData` |
| `features/home/.../ContactSection` | Contact form → email | `submitContactAction` (`SubmitContactResult`, `ContactErrorCode`), `contactSchema` (`ContactValidationErrorKey`) |
| `features/projects` | Portfolio project list with accordion cards | `ProjectsSection`, `ProjectCard`, `getProjects`, `PROJECTS` (`data/projects.data.ts`) |

## Cross-Module & Boundary Rules
- **Validation at trust boundaries:** The Server Action re-validates input with `contactSchema.safeParse` before calling `mailService` and returns locale-agnostic `ContactErrorCode` values (`"invalid_data" | "send_failed"`).
- **Client/server split:** Interactive/localized view components carry `"use client"`; `src/i18n/server.ts` (`next/headers`) is imported exclusively by Server Components (`src/app/layout.tsx`); the action file carries `"use server"`.
- **Pragmatic layering (`ponytail`):** No domain/port abstractions or external i18n frameworks; do not add them for a two-locale static dictionary.

## Architecture Decision Records (ADRs)
*(Store detailed decision files in `.agents/context/decisions/ADR-NNN-<slug>.md`)*

| ID | Decision | Status | Date |
| :--- | :--- | :--- | :--- |
| `ADR-001` | [Lightweight Bilingual i18n via Edge SSR Cookie/Header Hydration](decisions/ADR-001-lightweight-bilingual-i18n.md) | `Accepted` | `2026-12-15` |
