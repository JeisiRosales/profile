# ADR-001: Lightweight Bilingual i18n via Edge SSR Cookie/Header Hydration

- **Status:** Accepted
- **Date:** 2026-12-15

## Context
The portfolio requires instant Spanish (`es`) and English (`en`) switching across all sections, project stories, contact validation/submission states, and `404` views on Next.js 16 App Router deployed to Cloudflare Workers (`@opennextjs/cloudflare`). Visitors must receive auto-detected English when their primary browser language is `en*` (falling back to `es`), persist manual overrides across reloads without `/es` or `/en` URL subpaths (preserving `#proyectos`, `#sobre-mi`, `#contacto` anchors), and experience zero flash of wrong language or React hydration mismatches under `ponytail` (`full`) minimal-dependency rules.

## Decision
1. **Zero-Dependency `src/i18n/` Module:** Use compile-time typed TypeScript dictionaries (`DICTIONARIES: Record<Locale, Dictionary>`) and localized data selectors (`getProjects(locale)`, `getMainNav(locale)`, `getClients(locale)`, `getTrustData(locale)`, `getInfraData(locale)`) instead of `next-intl` or `i18next`.
2. **Edge SSR Resolution + Matched Client Hydration:** Resolve `initialLocale` per request in `RootLayout` and `generateMetadata()` using `next/headers` (`jr_locale` cookie precedence, then bounded RFC 9110 `Accept-Language` highest-`q` primary tag `en`/`en-*`, else `"es"`), set `<html lang={initialLocale}>`, and pass `initialLocale` into `<LanguageProvider initialLocale={initialLocale}>`.
3. **In-Place Toggle + Resilient First-Party Cookie:** Switching languages updates React context state in `0ms` without `router.refresh()`, syncs `document.documentElement.lang` and `document.title`, and writes `jr_locale` (`Path=/; Max-Age=31536000; SameSite=Lax`, plus `Secure` on HTTPS) wrapped in `try/catch` for restricted-storage resilience.
4. **Locale-Agnostic Boundary Codes:** `contactSchema` and `submitContactAction` emit stable keys (`"name_min" | "email_invalid" | "message_min"` and `"invalid_data" | "send_failed"`) so active validation errors and status banners re-translate immediately on toggle.

Why alternatives were rejected:
- **`next-intl` / `i18next`:** Adds bundle weight and routing machinery unnecessary for a two-locale single-page portfolio without locale URL prefixes.
- **Static HTML + Client `useEffect` Detection:** Either flashes Spanish before switching to English after mount or triggers React hydration mismatch errors when `<html lang>` and text differ between server and client.

## Consequences
- `/` and `404` execute lightweight dynamic SSR in the Cloudflare Worker isolate (~2–5 ms CPU, zero DB/network I/O) with `Cache-Control: private, no-store`, while `/_next/static/*` and media assets remain edge-cached via the `ASSETS` binding.
- Adding or modifying UI copy is enforced at compile time by the `Dictionary` TypeScript interface across both locales.
