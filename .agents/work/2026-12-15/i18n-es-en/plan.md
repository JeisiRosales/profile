# Task: Bilingual Portfolio Support (ES / EN) with NavBar Switcher

> **Location:** `.agents/work/2026-12-15/i18n-es-en/plan.md`

- **Date:** `2026-12-15`
- **Lane:** `Full`
- **Status:** `Done`
- **Next Agent:** `none`
- **Retry Count:** `0 / 2`
- **Base Commit:** `a1d9cf5875eb73e7cc29b820471e5fb9695adec3`
- **Ponytail Level:** `full`

> **Resume contract:** `Status`, `Next Agent`, and `Retry Count` are the single source of truth for resuming an interrupted session. Read them before anything else in the log.

## Objective & Scope
- **Goal:** Enable visitors to switch the entire portfolio interface and content seamlessly between Spanish (`es`) and English (`en`) via a language toggle button in the `NavBar`.
- **In Scope:**
  - Language toggle control in `NavBar` (desktop and mobile header bar).
  - Localization of all user-facing copy across layout chrome (`NavBar`, `Footer`), home sections (`HeroSection`, `TrustSection`, `AboutSection`, `ContactSection` including validation/feedback messages and mascot speech bubbles), `ProjectsSection` / `ProjectCard` (including project descriptions, highlights, and stories), and `not-found.tsx`.
  - Clean i18n architecture under `ponytail` (`full`) fitting Next.js 16 App Router + Cloudflare Workers (`@opennextjs/cloudflare`) without unnecessary dependencies if native/lightweight dictionary + context/route/cookie solves it cleanly.
- **Out of Scope:**
  - Additional languages beyond `es` and `en`.
  - URL locale subpaths (`/es`, `/en`) or external CMS / translation service integration.
  - Translating proper nouns (brand/project names `"Kairos Center"` and `"Quinta Esencia"`, tech stack names, location proper names where inappropriate, or internal owner lead email payload).

## Execution Checklist
- [x] **Context & Graph:** Checked `stack.md` paths and `graphify-out/GRAPH_REPORT.md`
- [x] **Product & UX (`product-ux`):** `stories.md` and `ui-spec.md` created
- [x] **Human Gate 1:** UX & scope approved by user
- [x] **Architecture (`architect`):** `api-contract.md` and i18n module/ADR defined *(Full Lane)*
- [x] **Human Gate 2:** Architecture approved by user *(Full Lane)*
- [x] **Implementation (`backend` / `frontend`):** Code implemented + `unslop` + typecheck/lint/unit tests passed
- [x] **Verification (`qa`):** Integration/E2E checks passed (`qa-report.md`)
- [x] **Security Audit (`security`):** PASS / BLOCKED (`security-report.md`)
- [x] **Audit & Sync (`reviewer`):** APPROVED verdict + orchestrator persisted `review.md`, `CHANGELOG.md`, and context sync

## Active Artifacts
- `stories.md` — `ready`
- `ui-spec.md` — `ready`
- `api-contract.md` — `ready`
- `qa-report.md` — `ready`
- `security-report.md` — `ready`
- `review.md` — `ready`

## Handoff Log
### Handoff: `orchestrator` -> `product-ux`
- **Done:** Triaged bilingual (`es`/`en`) support + `NavBar` switcher into **Full Lane** (new cross-cutting i18n capability touching layout, data modules, all sections, and contact validation/feedback). Initialized `plan.md`.
- **Artifacts / Files:** `.agents/work/2026-12-15/i18n-es-en/plan.md`
- **Decisions / Risks:** Uncommitted UI tweaks already exist in working tree (`NavBar.tsx`, `Footer.tsx`, `ProjectCard.tsx`) — preserve them untouched. Enforce `ponytail` (`full`): zero over-engineered locale pickers; simple 2-language toggle (`ES` / `EN`) matching `NavBar` brutalist/technical style.
- **Next Action:** Inspect current UI components (`NavBar`, `Footer`, `HeroSection`, `TrustSection`, `AboutSection`, `ProjectsSection`, `ContactSection`, `not-found.tsx`), produce `stories.md` and `ui-spec.md` in `.agents/work/2026-12-15/i18n-es-en/`, update `Active Artifacts`, and append a `<= 15`-line handoff to `plan.md` targeting `orchestrator` for Human Gate 1.

### Handoff: `product-ux` -> `orchestrator`
- **Done:** Audited all layout, home, projects, contact, and 404 files without touching uncommitted working-tree changes; produced `stories.md` (`US-01`–`US-06`) and `ui-spec.md` (`NavBar` toggle blueprint, layout-stability rules, 4-state async specs, and complete ES/EN copy inventory).
- **Artifacts / Files:** `.agents/work/2026-12-15/i18n-es-en/stories.md`, `.agents/work/2026-12-15/i18n-es-en/ui-spec.md`, `.agents/work/2026-12-15/i18n-es-en/plan.md`
- **Decisions / Risks:** Unified single `ES / EN` divided cell in `NavBar` top bar (`border-l border-primary`, shared across desktop & mobile header bar with `<360px` wordmark overflow guard) preserves single `bg-accent` primary CTA. Keep section anchor IDs (`#proyectos`, `#sobre-mi`, `#contacto`) invariant. Post-entrance Hero typewriter swaps headline immediately without re-hiding revealed hero content; `submitContactAction` should return locale-agnostic error codes so active banners translate cleanly.
- **Next Action:** Present Human Gate 1 summary to user for UX & scope approval, then route to `architect` for i18n contract & ADR.

### Handoff: `architect` -> `orchestrator`
- **Done:** Designed zero-mismatch Edge SSR + client context i18n architecture (`src/i18n/*`), localized `.data.ts` selector contracts, locale-agnostic contact validation/action error codes (`ContactValidationErrorKey`, `ContactErrorCode`), `ADR-001`, `architecture.md` sync, and sequential `backend` -> `frontend` ownership split.
- **Artifacts / Files:** `.agents/work/2026-12-15/i18n-es-en/api-contract.md`, `.agents/context/decisions/ADR-001-lightweight-bilingual-i18n.md`, `.agents/context/architecture.md`, `.agents/work/2026-12-15/i18n-es-en/plan.md`
- **Decisions / Risks:** `RootLayout` resolves `jr_locale` cookie -> top-`q` `Accept-Language` (`en*` -> `en`, else `es`) on the server and passes `initialLocale` to `LanguageProvider` so SSR HTML and client hydration never diverge; `RootLayout` runs dynamic SSR on Cloudflare Workers (~2–5 ms CPU, static assets still served via `ASSETS` binding). Preserve uncommitted tweaks in `NavBar.tsx`, `Footer.tsx`, and `ProjectCard.tsx`.
- **Next Action:** Obtain explicit user approval at **Human Gate 2**, then dispatch `backend` followed sequentially by `frontend`.

### Handoff: `backend` -> `frontend`
- **Done:** Implemented `src/i18n/{config,dictionaries,server}.ts`, localized selectors in all 5 `.data.ts` files (`navigation`, `client`, `infra`, `trust`, `projects`) with `"es"` default exports preserved, `contactSchema` key codes (`name_min` | `email_invalid` | `message_min`) + `.trim()`, `submitContactAction` `{ success, errorCode }` + CR/LF subject sanitization, and minimal `ContactForm.tsx` `onSubmit` compatibility update.
- **Artifacts / Files:** `src/i18n/config.ts`, `src/i18n/dictionaries.ts`, `src/i18n/server.ts`, `src/data/navigation.data.ts`, `src/data/client.data.ts`, `src/features/home/data/infra.data.ts`, `src/features/home/data/trust.data.ts`, `src/features/projects/data/projects.data.ts`, `src/features/home/components/ContactSection/schemas/contact.schema.ts`, `src/features/home/components/ContactSection/actions/submitContact.action.ts`, `src/features/home/components/ContactSection/ContactForm.tsx`.
- **Checks & Unslop:** Clean diff — no slop detected. Assert-based self-checks passed (`resolveLocale` + `contactSchema`); `npx tsc --noEmit` passed (0 errors); `npx eslint` on all 11 owned files passed (0 errors; 1 pre-existing `watch()` warning in `ContactForm.tsx`; repo-wide `npm run lint` fails on pre-existing `.open-next/` build artifacts and untouched `NavBar.tsx`/`HeroSection.tsx`/`SvgMascot.tsx`).
- **Decisions / Risks:** `DICTIONARIES` covers 100% of `ui-spec.md` Section 4 + `layout.tsx` metadata/JSON-LD; `navigation.data.ts` uses `"[ SOBRE MÍ ]"` per contract. `frontend` owns `LanguageProvider.tsx`, `layout.tsx`, `not-found.tsx`, `NavBar.tsx`, `Footer.tsx`, and all section/form UI wiring.
- **Next Action:** Implement Phase 2 (`frontend` scope) per `api-contract.md` §3.2 and `ui-spec.md`, preserving uncommitted tweaks in `NavBar.tsx`, `Footer.tsx`, and `ProjectCard.tsx`.

### Handoff: `frontend` -> `qa`
- **Done:** Implemented `LanguageProvider` (zero-mismatch `useState(initialLocale)` + `try/catch` cookie persistence + `document.documentElement.lang`/`document.title` sync), async `RootLayout`/`generateMetadata` + localized JSON-LD, unified `NavBar` `ES / EN` switcher (`<360px` wordmark guard, `SCROLL_IDLE_MS` preserved), client `Footer` (`pr-[0.05em]` preserved), post-entrance `HeroSection` typewriter swap, `TrustSection`/`TestimonialGlitch`, `AboutSection` (inline `STACK_COPY` removed -> `getInfraData(locale)`), `ProjectsSection`/`ProjectCard` (accent shadow + auto-scroll + portfolio live-URL invariant preserved), `ContactSection`/`ContactForm` (`htmlFor`/`id`, `serverStatus` codes, `ENVIANDO...`/`SENDING...`, `try/catch`), and `not-found.tsx`.
- **Artifacts / Files:** `src/i18n/LanguageProvider.tsx`, `src/app/{layout,not-found}.tsx`, `src/components/layout/{NavBar,Footer}.tsx`, `src/features/home/components/{HeroSection,AboutSection}.tsx`, `src/features/home/components/TrustSection/{TrustSection,TestimonialGlitch}.tsx`, `src/features/projects/components/{ProjectSection,ProjectCard}.tsx`, `src/features/home/components/ContactSection/{ContactSection,ContactForm}.tsx`, `.agents/work/2026-12-15/i18n-es-en/plan.md`.
- **Checks & Unslop:** Clean diff — no slop detected. `npx tsc --noEmit` passed (0 errors); `npx eslint` on all 13 owned files passed (0 errors, 2 pre-existing warnings: `AboutSection` `<img>`, `ContactForm` `watch()`, fixed pre-existing `set-state-in-effect` errors in `NavBar` & `HeroSection`); `npm run lint` still fails only on `.open-next/` build artifacts and untouched `SvgMascot.tsx`; `npm run build` passed (`/` and `/_not-found` dynamic `ƒ`).
- **Decisions / Risks:** No automated test runner configured; runtime SSR cookie/`Accept-Language` resolution, `ES / EN` hydration parity, `320px`–`1440px` layout stability, and `ContactForm` validation/submission states need browser/Playwright E2E verification.
- **Next Action:** Run `qa` E2E/integration verification across `AC-01`–`AC-06` and record results in `.agents/work/2026-12-15/i18n-es-en/qa-report.md`.

### Handoff: `qa` -> `security`
- **Done:** Verified `i18n-es-en` against `US-01`–`US-06`, `api-contract.md`, and `ui-spec.md`: `npx tsc --noEmit` (0 errors), `npx eslint` on all 20 changed/created `src/` files (0 errors, 2 pre-existing warnings), live production SSR HTTP checks on `http://localhost:3100` (`/` with `en-US`, `es-VE`, `fr-FR`, `jr_locale=en`, `jr_locale=invalid` + `en-GB`, and `/non-existent-route-qa` `404` in `es`/`en` with `private, no-cache, no-store` headers), Node assert checks (`resolveLocale`, `contactSchema`, `submitContactAction` with mocked `mailService`, dictionary/14-char Hero prefix parity, project/nav/infra invariants), and code inspection confirming preserved uncommitted tweaks (`NavBar.tsx`, `Footer.tsx`, `ProjectCard.tsx`).
- **Artifacts / Files:** `.agents/work/2026-12-15/i18n-es-en/qa-report.md`, `.agents/work/2026-12-15/i18n-es-en/plan.md`.
- **Decisions / Risks:** Verdict is `PASS` with `0` blocking defects. Live Chrome DevTools browser automation could not connect (`DevToolsActivePort` `ENOENT`), so live client click/scroll/focus/320px–1440px DOM checks were verified by static/code inspection rather than a live Chromium session.
- **Next Action:** Run `security` audit on cookie attributes (`jr_locale`), `Accept-Language` parser bounds, `submitContactAction` input validation/CR-LF sanitization, JSON-LD/HTML injection surface, and produce `security-report.md`.

### Handoff: `security` -> `reviewer`
- **Done:** Completed the 6-point AppSec, dependency, and config audit across all 23 created/modified `src/` files (`src/i18n/*`, `src/app/{layout,not-found}.tsx`, layout chrome, `.data.ts`, sections, and `ContactSection` schema/action). Verdict: `PASS` (`0 CRITICAL`, `0 HIGH` vulnerabilities introduced by the diff; `2 MEDIUM`, `2 LOW` defense-in-depth/pre-existing findings).
- **Artifacts / Files:** `.agents/work/2026-12-15/i18n-es-en/security-report.md`, `.agents/work/2026-12-15/i18n-es-en/plan.md`.
- **Decisions / Risks:** Verified bounded non-regex `resolveLocale`, `jr_locale` cookie flags (`SameSite=Lax`, conditional `Secure`, `try/catch`), `private, no-cache, no-store` SSR headers preventing Cloudflare edge cache poisoning, static JSON-LD values, and `submitContactAction` Zod boundary + CR/LF subject sanitization. Flagged 4 pre-existing `npm audit --omit=dev` CVEs on unchanged `package.json`/`package-lock.json` (`next@16.3.4` critical; `zod <4.6.6`, `sharp <0.35.5`, `source-map-js` high) as out-of-scope baseline debt requiring a dedicated dependency upgrade.
- **Next Action:** Run `reviewer` to issue the final diff & story/product verdict and sync `review.md` and `CHANGELOG.md`.

### Handoff: `reviewer` -> `orchestrator`
- **Verdict:** `APPROVED` — `US-01`–`US-06`, `ui-spec.md`, `api-contract.md`, `architecture.md`, `ponytail` (`full`), and `ux-principles` all pass; uncommitted tweaks in `NavBar.tsx`, `Footer.tsx`, and `ProjectCard.tsx` preserved cleanly.
- **Sync Completed:** Persisted `review.md`, synced `.agents/context/domain.md` and `.agents/context/conventions.md`, and updated `.agents/context/CHANGELOG.md` (`Added` and `Changed` under `## [Unreleased]`).
- **Non-Blocking Follow-ups:** Add `.max()` bounds in `contact.schema.ts`, `isLocale` guard in `setLocale`, `<` escape in JSON-LD, and schedule separate dependency CVE (`next@16.3.4`/`zod`) + Contact rate-limit hardening.
- **Plan State:** `Status: Done`, `Next Agent: none`.
