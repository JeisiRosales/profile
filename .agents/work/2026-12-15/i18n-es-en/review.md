# Code Review Report: Bilingual Portfolio Support (`ES` / `EN`)

- **Task:** `.agents/work/2026-12-15/i18n-es-en/plan.md` (`Full` lane, `ponytail: full`)
- **Base Commit:** `a1d9cf5875eb73e7cc29b820471e5fb9695adec3`
- **Verdict:** `APPROVED`

## 5-Point Diff & Architecture Audit Summary
1. **Spec & Product Alignment (`stories.md`, `ui-spec.md`, `api-contract.md`):**
   - `product.md` carries `> STATUS: TEMPLATE` (skipped per `reviewer.md` §1.3).
   - `US-01`–`US-06` are satisfied: `getRequestLocale()` (`src/i18n/server.ts`) + bounded non-regex `resolveLocale()` (`src/i18n/config.ts`) drive `<html lang={initialLocale}>`, `generateMetadata()`, and `<LanguageProvider initialLocale={initialLocale}>` (`src/app/layout.tsx`, `src/i18n/LanguageProvider.tsx`) with zero hydration mismatch, `try/catch` cookie persistence (`jr_locale`), and `document.documentElement.lang` / `document.title` sync.
   - `NavBar.tsx` implements the unified `ES / EN` cell (`border-l border-primary`, `ml-auto md:ml-0`, `<360px` wordmark hide `hidden min-[360px]:inline`), keeps `CONTACTO`/`CONTACT` as the sole `bg-accent` CTA, and switches in place without `router.refresh()`.
   - `HeroSection.tsx`, `TrustSection.tsx`, `TestimonialGlitch.tsx`, `AboutSection.tsx`, `ProjectsSection.tsx`, `ProjectCard.tsx`, `ContactSection.tsx`, `ContactForm.tsx`, `Footer.tsx`, and `not-found.tsx` consume typed dictionaries/selectors with invariant anchors and `project.id !== "jeisi-rosales-portfolio"` live-link guard.
   - `contact.schema.ts` and `submitContact.action.ts` emit locale-agnostic `ContactValidationErrorKey` and `ContactErrorCode` values, sanitize CR/LF in email `subject`, keep owner emails in Spanish, and show `"ENVIANDO..."` / `"SENDING..."` while `isSubmitting` is true.
   - Preserved prior uncommitted tweaks in `NavBar.tsx` (`SCROLL_IDLE_MS`, `idleTimer`), `Footer.tsx` (`pr-[0.05em]`), and `ProjectCard.tsx` (`SCROLL_MARGIN_PX = 80`, `scrollIntoView` auto-center `useEffect`, `scroll-my-20`, `shadow-[6px_6px_0_0_var(--color-accent)]`).
2. **Architectural & Module Integrity (`architecture.md`):**
   - `src/i18n/config.ts` and `src/i18n/dictionaries.ts` have zero external/feature imports; `src/i18n/server.ts` is imported only by `src/app/layout.tsx`; `.data.ts` modules import only `type { Locale } from "@/i18n/config"`; `src/components/ui/*` is untouched.
3. **Domain, Security & Data Safety (`security-report.md`):**
   - `security-report.md` verdict is `PASS` (`0 CRITICAL`, `0 HIGH` introduced; `2 MEDIUM`, `2 LOW` non-blocking/pre-existing findings).
4. **Simplicity & Slop Hygiene (`ponytail.md` & `unslop`):**
   - Zero external i18n dependencies (`package.json` & `package-lock.json` unchanged), zero debug logs, zero new `any` casts, and `AboutSection.tsx` deleted duplicate inline `STACK_COPY`.
5. **Deterministic & QA Verification:**
   - `npx tsc --noEmit`: PASS (0 errors).
   - `npx eslint` on all 20 created/modified `src/` files: PASS (0 errors; 2 pre-existing warnings in `AboutSection.tsx` `<img>` and `ContactForm.tsx` `watch()`).
   - `npm run build`: PASS (`/` and `/_not-found` dynamic `ƒ`).
   - `qa-report.md`: `PASS` (`http://localhost:3100` live SSR HTTP checks + `node:assert/strict` checks + code audit).

## Non-Blocking Notes
1. Security hardening follow-ups (`security-report.md`): add `.max()` bounds in `contact.schema.ts`, add `isLocale(next)` guard in `setLocale` (`LanguageProvider.tsx`), escape `<` as `\u003c` in `JSON.stringify(personSchema)` (`layout.tsx`), and schedule an out-of-band dependency CVE upgrade (`next@16.3.4`/`zod`) + Contact rate-limit hardening.
2. Live Chrome DevTools interactive DOM/viewport checks (`320px`–`1440px` overflow, click-time scroll/focus retention, `document.title` live update) were skipped (`DevToolsActivePort` `ENOENT`); manual browser spot-check before production deploy is recommended.
