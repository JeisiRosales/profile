# Security Audit Report: Bilingual Portfolio Support (`ES` / `EN`)

> **Task:** `.agents/work/2026-12-15/i18n-es-en/plan.md`
> **Base Commit:** `a1d9cf5875eb73e7cc29b820471e5fb9695adec3`
> **Scope:** 4 created + 19 modified files in `src/` (`package.json` & `package-lock.json` unchanged)
> **Overall Verdict:** `PASS`

*(Zero `CRITICAL` or `HIGH` vulnerabilities introduced by the `i18n-es-en` diff. Four pre-existing dependency CVEs reported by `npm audit --omit=dev` on unchanged `package.json`/`package-lock.json` are documented separately under **Dependency & Config Status** for out-of-band remediation.)*

---

## 1. 6-Point Audit Summary

1. **Injection & Web Vulnerabilities:** `PASS` — `resolveLocale` (`src/i18n/config.ts`) uses bounded string splitting (`.slice(0, 256)`) with zero regular expressions (no ReDoS), strict `isLocale` literal equality (`"es" | "en"`, safe against prototype pollution), and strict RFC 9110 `q` range validation `(0, 1]`. All localized copy in `DICTIONARIES` and `.data.ts` renders via JSX text interpolation (no `dangerouslySetInnerHTML`, `innerHTML`, or dynamic `href` from cookies/headers). `src/app/layout.tsx` uses `<Script id="schema-person" type="application/ld+json">` with static dictionary values only. `submitContactAction` strips CR/LF characters (`replace(/[\r\n]+/g, " ").trim()`) before interpolating `name` into the email `subject`, and sends plain text (`sendTextEmail`) rather than HTML.
2. **Authentication & Authorization:** `N/A` (public portfolio with no auth/session/RBAC). The `jr_locale` cookie (`src/i18n/LanguageProvider.tsx`) stores only a non-sensitive UI preference (`"es" | "en"`) with `Path=/; Max-Age=31536000; SameSite=Lax` and conditional `; Secure` over HTTPS (`HttpOnly` is intentionally omitted so client toggles can update `document.cookie`).
3. **Sensitive Data & Secret Protection:** `PASS` — Zero hardcoded secrets, keys, or `.env` leaks in the diff. `RESEND_API_KEY` is read exclusively server-side in `src/services/mail.service.ts`. `submitContactAction` maps validation and Resend failures to opaque error codes (`"invalid_data" | "send_failed"`) without leaking SDK errors or stack traces.
4. **Dependency Security:** `PASS` *(for task diff — zero dependencies added or updated)* / **Pre-existing Baseline Debt Flagged** (see Section 3).
5. **Infrastructure, API & Database Hardening:** `PASS` *(for edge caching)* — `RootLayout` and `generateMetadata()` invoke `cookies()` and `headers()` via `getRequestLocale()`, forcing `Cache-Control: private, no-cache, no-store, max-age=0, must-revalidate` on SSR HTML (`/` and `404`), preventing cross-user edge cache poisoning on Cloudflare Workers while keeping `/assets/*` and `/_next/static/*` on the `ASSETS` binding. Pre-existing gaps (no rate limit on `submitContactAction`, no custom security headers in `next.config.ts`) are recorded below.
6. **Continuous Diff Verification:** `PASS` — Trust boundaries (`jr_locale` cookie, `Accept-Language` header, and `submitContactAction` payload via `contactSchema.safeParse`) are validated at entry. Missing `.max()` length bounds on `contactSchema` and a missing runtime `isLocale` guard in `setLocale` are noted as non-blocking `MEDIUM`/`LOW` hardening items.

---

## 2. Findings Table

| Severity | Category | Location | Vulnerability / Exposure Description | Required Remediation | Owner |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `MEDIUM` | Trust-Boundary Validation | `src/features/home/components/ContactSection/schemas/contact.schema.ts:20-24` | `contactSchema` enforces `.min()` on `name`, `email`, and `message` without `.max()` upper bounds. A caller hitting `submitContactAction` directly can send payloads up to Next.js's 1 MB Server Action limit into the email `subject` (`name`) or body (`message`). | Add `.max(120)` (`name`), `.max(254)` (`email`), and `.max(5000)` (`message`) in `contactSchema` (or cap/reject oversized strings in `submitContactAction` returning `"invalid_data"`). | `backend` |
| `MEDIUM` *(pre-existing)* | API Hardening / Abuse | `src/features/home/components/ContactSection/actions/submitContact.action.ts:12-36` | Public unauthenticated Server Action triggers outbound Resend emails (`mailService.sendTextEmail`) with no rate limiting or bot/Turnstile challenge (pre-existing prior to `i18n-es-en`). | Consider adding Cloudflare rate limiting or Turnstile verification in a dedicated hardening task (out of scope for `i18n-es-en`). | `backend` |
| `LOW` | Defense-in-Depth | `src/i18n/LanguageProvider.tsx:41-50` | `setLocale(next: Locale)` relies on TypeScript typing and does not validate `isLocale(next)` at runtime before updating state (`DICTIONARIES[locale]`) and writing `document.cookie`. | Add `if (!isLocale(next)) return;` at the top of `setLocale`. | `frontend` |
| `LOW` | Injection Hardening | `src/app/layout.tsx:117-119` | `JSON.stringify(personSchema)` inside `<Script type="application/ld+json">` does not escape `<` (`</script>`). Currently non-exploitable because `personSchema` uses only static dictionary literals without `<` or user input. | Optional defense-in-depth: escape `<` via `JSON.stringify(personSchema).replace(/</g, "\\u003c")` if dynamic fields are ever introduced. | `frontend` |

---

## 3. Dependency & Config Status

- **Manifest & Lockfile Diff:** `package.json` and `package-lock.json` are **unchanged** in this task (zero packages added, removed, or bumped).
- **Automated CVE Audit (`npm audit --omit=dev`):** Executed by `orchestrator` on the pre-existing unchanged dependency tree (not run directly by `security`, which operates in read-only mode without terminal access). Results reported **4 pre-existing vulnerabilities**:
  - `1 CRITICAL`: `next` (`16.0.0–16.4.4`; `package.json:19` pins `"next": "16.3.4"`)
  - `3 HIGH`: `zod` (`<4.6.6`; `package.json:24` specifies `"^4.6.2"`), `sharp` (`<0.35.5`), and `source-map-js` (`1.0.0–1.2.1`)
- **Assessment:** None of these CVEs were introduced by the `i18n-es-en` changes. Under `ponytail` (`full`) scope, upgrading `next` and lockfile dependencies is out of scope for this feature diff; however, because `RootLayout` now runs dynamic Edge SSR and `submitContactAction` exposes a public Server Action on `next@16.3.4`, schedule an immediate out-of-band dependency-update task (`next >= 16.4.5`, `zod >= 4.6.6`, and transitive lockfile audit) before or alongside production deployment.
- **Configuration Checks:**
  - `wrangler.jsonc`: `main: ".open-next/worker.js"`, `ASSETS` binding on `.open-next/assets`; no exposed secrets.
  - `next.config.ts`: Contains only `allowedDevOrigins: ['192.168.1.169']`; no custom security response headers (`Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options` / `frame-ancestors`, `Referrer-Policy`) are configured at the Next.js layer (pre-existing; configure via Cloudflare Transform Rules or `next.config.ts` `headers()` in a separate hardening pass).
  - `qa-report.md` SSR HTTP check confirmed `cache-control: private, no-cache, no-store, max-age=0, must-revalidate` on dynamic SSR routes.
