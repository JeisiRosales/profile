# QA Verification Report: Bilingual Portfolio Support (`ES` / `EN`)

> **Task:** `.agents/work/2026-12-15/i18n-es-en/plan.md`
> **Target Server:** `http://localhost:3100` (`npx next start -p 3100`)
> **Overall Verdict:** `PASS`

---

## Scope & Environment Note (Browser Automation Limitation)
Live Chrome DevTools browser automation could **not** connect in this environment (`DevToolsActivePort` `ENOENT`), so interactive DOM/browser-rendered checks (live `window.scrollY` preservation, live click-time `document.title` mutation, computed `320px`–`1440px` layout boxes, and browser keyboard Tab/Enter focus ring screenshots) were **not** executed in a live Chromium instance.

All other verification layers were executed directly after the final edits:
1. **Static & Toolchain Baseline:** `npx tsc --noEmit`, targeted `npx eslint` on all 20 created/modified `src/` files, `git status -s`, and source inspection confirming preserved uncommitted tweaks.
2. **Live Production SSR HTTP Verification (`http://localhost:3100`):** Full HTTP requests testing `Accept-Language`, `jr_locale` cookie precedence, invalid cookie fallback, `Cache-Control` headers, and `/non-existent-route-qa` (`404`) across both locales.
3. **Runtime Contract, Dictionary & Invariant Assertions:** Bundled and executed directly against the TypeScript modules via `esbuild` + `node:assert/strict` (with `mailService` mocked for `submitContactAction` so real Resend emails were never sent), plus a `src/` scan for leftover hardcoded Spanish strings.

---

## 1. Baseline & Preservation Checks

| Check | Command / Scope | Result | Evidence / Notes |
| :--- | :--- | :--- | :--- |
| **TypeScript** | `npx tsc --noEmit` | `PASS` | Exited `0` with `0` errors. |
| **ESLint (changed files)** | `npx eslint` on all 20 created/modified files in `src/` | `PASS` | Exited `0`, `0` errors, `2` pre-existing warnings (`AboutSection.tsx` `<img>`, `ContactForm.tsx` `watch()`). |
| **Preserved tweaks** | Inspection of `NavBar.tsx`, `Footer.tsx`, `ProjectCard.tsx` | `PASS` | Preserved `SCROLL_IDLE_MS = 300` (`NavBar.tsx`), `pr-[0.05em]` (`Footer.tsx`), and `shadow-[6px_6px_0_0_var(--color-accent)]`, `SCROLL_MARGIN_PX = 80`, `scroll-my-20` (`ProjectCard.tsx`). |
| **Hardcoded Spanish scan** | `Get-ChildItem ... Select-String` across `src/` | `PASS` | Zero untranslated UI strings left in JSX/components (remaining Spanish matches are inside `dictionaries.ts`, `*.data.ts`, `submitContact.action.ts` owner email, `TestimonialGlitch.tsx` default prop fallback, comments, and `#proyectos`/`#sobre-mi`/`#contacto` anchor IDs). |

---

## 2. Live SSR HTTP Verification (`http://localhost:3100`)

| Request | Request Headers | Expected | Actual | Result |
| :--- | :--- | :--- | :--- | :--- |
| `GET /` | `Accept-Language: en-US,en;q=0.9` | `200`, `<html lang="en"`, EN `<title>`, EN copy, private `Cache-Control` | `200`, `<html lang="en"`, `Full-Stack Developer, Nueva Esparta \| Jeisi Rosales`, `FEATURED PROJECTS`, `GET IN TOUCH`, `REQUEST_CONNECTION`, `My Portfolio`, `Margarita Island, VE`, `cache-control: private, no-cache, no-store, max-age=0, must-revalidate` | `PASS` |
| `GET /` | `Accept-Language: es-VE,es;q=0.9,en;q=0.8` | `200`, `<html lang="es"`, ES `<title>`, ES copy | `200`, `<html lang="es"`, `Desarrollador Full Stack, Nueva Esparta \| Jeisi Rosales`, `PROYECTOS REALIZADOS`, `CONTACTAR`, `SOLICITAR_CONEXIÓN`, `Mi Portafolio`, `Isla de Margarita, VE` | `PASS` |
| `GET /` | `Accept-Language: fr-FR,fr;q=0.9,en;q=0.8` | `200`, fallback `<html lang="es"` (`AC-01.2`) | `200`, `<html lang="es"`, `PROYECTOS REALIZADOS`, `CONTACTAR` | `PASS` |
| `GET /` | `Cookie: jr_locale=en`, `Accept-Language: es-ES` | `200`, cookie overrides header -> `<html lang="en"` (`AC-01.1`) | `200`, `<html lang="en"`, `FEATURED PROJECTS`, `GET IN TOUCH` | `PASS` |
| `GET /` | `Cookie: jr_locale=invalid`, `Accept-Language: en-GB` | `200`, invalid cookie ignored, header wins -> `<html lang="en"` | `200`, `<html lang="en"`, `FEATURED PROJECTS`, `GET IN TOUCH` | `PASS` |
| `GET /non-existent-route-qa` | `Cookie: jr_locale=en` | `404`, `<html lang="en"`, EN 404 copy | `404`, `<html lang="en"`, `SYSTEM NOT FOUND`, `BACK TO HOME` | `PASS` |
| `GET /non-existent-route-qa` | `Cookie: jr_locale=es` | `404`, `<html lang="es"`, ES 404 copy | `404`, `<html lang="es"`, `SISTEMA NO ENCONTRADO`, `VOLVER AL INICIO` | `PASS` |

---

## 3. Acceptance & Contract Matrix (`US-01`–`US-06`)

| ID | Acceptance / Contract Check | Verification Method | Result | Notes |
| :--- | :--- | :--- | :--- | :--- |
| `US-01` (`AC-01.1`–`AC-01.4`) | `resolveLocale` precedence (`jr_locale` cookie > top-`q` `Accept-Language` > `"es"` fallback), `q=0`/invalid/oversized headers, zero-mismatch `useState(initialLocale)`, `try/catch` cookie write, `document.documentElement.lang` & `document.title` sync | Node assert suite + Live SSR HTTP + Code inspection (`config.ts`, `server.ts`, `LanguageProvider.tsx`, `layout.tsx`) | `PASS` | `LanguageProvider` does not read `navigator.language` or `document.cookie` on mount; `setLocale` wraps `document.cookie` in `try/catch`. Live client `document.title` update verified by inspection only (no live browser). |
| `US-02` (`AC-02.1`–`AC-02.3`) | Unified `ES / EN` top-bar toggle, `CONTACTO`/`CONTACT` sole `bg-accent` CTA, `<360px` wordmark hide (`hidden min-[360px]:inline`), no `router.refresh()` preserving scroll/accordion/tab/menu state | Code inspection (`NavBar.tsx`, `LanguageProvider.tsx`) | `PASS` (static/code) | Scroll/open-menu state preservation and `<360px` layout overflow verified by code inspection; live browser viewport verification unexecuted (`DevToolsActivePort` unavailable). |
| `US-03` (`AC-03.1`–`AC-03.4`) | Invariant `#proyectos` / `#sobre-mi` / `#contacto` anchors, post-entrance `HeroSection` typewriter swap (`14`-char `"Jeisi Rosales,"` prefix parity), `TrustSection` / `TestimonialGlitch` (`emptyTestimonials` wired), `AboutSection` (`getInfraData`, live `vetTime`), 4 localized `SvgMascot` messages, `Footer` | Node assert suite + Live SSR HTTP + Code inspection | `PASS` | `HeroSection` `hasCompletedEntrance` branch prevents re-hiding CTA/lead/mascot when toggling after entrance completes. |
| `US-04` (`AC-04.1`–`AC-04.2`) | `getProjects("en")` vs `getProjects("es")` parity, `"Kairos Center"` & `"Quinta Esencia"` invariant, `"Mi Portafolio"` <-> `"My Portfolio"`, `"jeisi-rosales-portfolio"` live URL button hidden in both locales | Node assert suite + Live SSR HTTP + Code inspection (`ProjectSection.tsx`, `ProjectCard.tsx`) | `PASS` | Confirmed `totalProjects === 3`, identical `id`/`slug`/`liveUrl`/`githubUrl`/`mainStack`/`fullStack`/`images.length`, and `project.id !== "jeisi-rosales-portfolio"` guard. |
| `US-05` (`AC-05.1`–`AC-05.3`) | `contactSchema` keys (`name_min`, `email_invalid`, `message_min`) + `.trim()`, `submitContactAction` `{ success, errorCode }` + CR/LF subject sanitization + Spanish owner mail, `ContactForm` `htmlFor`/`id`, `ENVIANDO...`/`SENDING...`, `try/catch`, `404` view | Node assert suite (real `contactSchema` + mocked `mailService` for `submitContactAction`) + Live SSR HTTP (`/non-existent-route-qa`) + Code inspection (`ContactForm.tsx`, `not-found.tsx`) | `PASS` | Tested without invoking real Resend API. Active `serverStatus` & RHF error keys translate dynamically on `locale` switch via `t.contact.validation` and `t.contact.status`. |
| `US-06` (`AC-06.1`–`AC-06.2`) | Keyboard `<button type="button">` with `focus-visible:ring-accent`, next-action `aria-label` (`"Switch language to English"` / `"Cambiar idioma a Español"`), mobile `>=44x44px` header cell, localized ARIA landmarks & controls (`NavBar`, `Footer`, `HeroSection`, `AboutSection`, `ProjectCard`, `ContactForm`) | Code inspection + Dictionary parity assertions | `PASS` (static/code) | All icon-only controls and `<nav>`/`tablist` landmarks consume localized dictionary ARIA labels; live Tab/focus ring verification unexecuted (`DevToolsActivePort` unavailable). |

---

## 4. Blocking Defects
None (`0` blocking defects).
