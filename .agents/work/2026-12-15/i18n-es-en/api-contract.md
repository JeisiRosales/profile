# Technical & API Contract: Bilingual Portfolio (`ES` / `EN`)

> **Location:** `.agents/work/2026-12-15/i18n-es-en/api-contract.md`

## 1. Server Action & Validation Contract (`ContactSection`)

### 1.1 Procedure Overview

| Procedure | Transport / Path | Auth / Role | Idempotency & Side Effects |
| :--- | :--- | :--- | :--- |
| `submitContactAction` | Next.js Server Action (`src/features/home/components/ContactSection/actions/submitContact.action.ts`) | Public (anonymous visitor) | Non-idempotent outbound lead email via `mailService.sendTextEmail` (Resend). Client disables submit button (`disabled` + `aria-busy="true"`) while in flight (`isSubmitting`). Internal owner email remains in Spanish (`[NUEVO LEAD] - <sanitizedName>`). |

### 1.2 Shared Validation Schema (`src/features/home/components/ContactSection/schemas/contact.schema.ts`)

Use one shared Zod schema emitting locale-agnostic `ContactValidationErrorKey` codes so both client `zodResolver(contactSchema)` and server `contactSchema.safeParse(data)` enforce identical rules, and active inline errors translate synchronously on render without re-running `trigger()`:

```ts
import { z } from "zod";

export const CONTACT_VALIDATION_KEYS = [
    "name_min",
    "email_invalid",
    "message_min",
] as const;

export type ContactValidationErrorKey = (typeof CONTACT_VALIDATION_KEYS)[number];

export function isContactValidationErrorKey(
    value: unknown
): value is ContactValidationErrorKey {
    return (
        typeof value === "string" &&
        (CONTACT_VALIDATION_KEYS as readonly string[]).includes(value)
    );
}

export const contactSchema = z.object({
    name: z.string().trim().min(2, "name_min"),
    email: z.string().trim().email("email_invalid"),
    message: z.string().trim().min(10, "message_min"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
```

### 1.3 Server Action Request & Response Schemas (`submitContact.action.ts`)

```ts
export type ContactErrorCode = "invalid_data" | "send_failed";

export type SubmitContactResult =
    | { success: true }
    | { success: false; errorCode: ContactErrorCode };

export async function submitContactAction(
    data: ContactFormValues
): Promise<SubmitContactResult>;
```

- **Trust-Boundary Rules (`submitContact.action.ts`):**
  1. Run `const parsed = contactSchema.safeParse(data);` at entry. Never trust client-validated inputs; if `!parsed.success`, return `{ success: false, errorCode: "invalid_data" }`.
  2. Strip CR/LF control characters from `parsed.data.name` before interpolating into the email `subject` (`const safeSubjectName = name.replace(/[\r\n]+/g, " ").trim();`).
  3. Keep owner-bound email payload invariant in Spanish (`to: "jeisirosales2003@gmail.com"`, `replyTo: email`, `subject: \`[NUEVO LEAD] - \${safeSubjectName}\``, `text: \`Nombre: \${name}\\nEmail: \${email}\\n\\nMensaje:\\n\${message}\``).
  4. If `!mailResult.success`, return `{ success: false, errorCode: "send_failed" }` (never leak Resend SDK errors or stack traces).
  5. Otherwise return `{ success: true }`.

### 1.4 Error & Status Matrix

| Layer / Condition | Code / Key | Transport Result | UI Element & Role | Spanish (`es`) Copy | English (`en`) Copy |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Field `name` (`trim().length < 2`) | `name_min` | Client Zod block (no network call) | Inline `<span role="alert">` + `border-red-500` | `El nombre debe tener al menos 2 caracteres.` | `Name must be at least 2 characters.` |
| Field `email` (invalid email format) | `email_invalid` | Client Zod block (no network call) | Inline `<span role="alert">` + `border-red-500` | `Por favor, ingresa un correo electrónico válido.` | `Please enter a valid email address.` |
| Field `message` (`trim().length < 10`) | `message_min` | Client Zod block (no network call) | Inline `<span role="alert">` + `border-red-500` | `El mensaje debe tener al menos 10 caracteres para entender tu solicitud.` | `Message must be at least 10 characters so I can understand your request.` |
| Server Zod re-validation fails | `invalid_data` | `{ success: false, errorCode: "invalid_data" }` | Banner `role="alert"` (`bg-red-500/10`) | `Datos de formulario inválidos.` | `Invalid form data. Please check the fields and try again.` |
| Resend failure or client `try/catch` network error | `send_failed` | `{ success: false, errorCode: "send_failed" }` (or caught throw) | Banner `role="alert"` (`bg-red-500/10`), keep user inputs intact | `No se pudo procesar tu solicitud en este momento.` | `Unable to process your request right now. Please try again or email me directly.` |
| Email accepted by Resend | `success` | `{ success: true }` | Banner `role="status"` (`bg-green-500/10`), call `reset()` | `Mensaje recibido. Te contactaré a la brevedad.` | `Message received. I'll get back to you shortly.` |
| Restricted browser storage (`document.cookie` throws) | N/A (caught) | Silent `try/catch` fallback | Normal active locale UI | In-memory session switch succeeds | In-memory session switch succeeds |

### 1.5 Persistence & Migration Plan
- **Database Migrations:** `N/A` (no database in stack).
- **Client Preference Storage:** Single first-party cookie `jr_locale` (no dual `localStorage` state to avoid SSR/client drift):
  - **Value:** `"es" | "en"` (validated strictly via `isLocale`; any other value is ignored).
  - **Attributes:** `Path=/; Max-Age=31536000; SameSite=Lax` + `; Secure` appended dynamically when `window.location.protocol === "https:"`.

---

## 2. i18n Module Public Interface & Zero-Mismatch Hydration Contract

### 2.1 SSR -> Hydration Architecture on Cloudflare Workers (`@opennextjs/cloudflare`)
1. **Server Request Resolution (`src/i18n/server.ts` -> `src/app/layout.tsx`):**
   - `RootLayout` and `generateMetadata()` are `async` Server Components calling `await getRequestLocale()`.
   - `getRequestLocale()` reads `cookies().get("jr_locale")?.value` and `headers().get("accept-language")` via `next/headers`, passing both into pure `resolveLocale(...)`.
   - `RootLayout` renders `<html lang={initialLocale}>` and passes `<LanguageProvider initialLocale={initialLocale}>`.
2. **Zero Hydration Mismatch Guarantee:**
   - `LanguageProvider` initializes `useState<Locale>(initialLocale)`. It MUST NOT read `navigator.language`, `document.cookie`, or `localStorage` inside `useState` initializer or overwrite `locale` in a mount `useEffect`.
   - Because Next.js serializes `initialLocale` in the RSC payload, the initial client render pass produces the exact same virtual DOM as Edge SSR on both `/` and `not-found.tsx` (`404`).
3. **In-Place Client Switching (`0ms`, Zero Network Roundtrip):**
   - `setLocale(next)` updates React state immediately, writes `document.cookie` inside `try/catch`, and triggers a `useEffect([locale])` that updates `document.documentElement.lang = locale` and `document.title = DICTIONARIES[locale].meta.title`.
   - Never call `router.refresh()` or mutate URL paths on toggle so scroll offset, accordion `expandedId`, `AboutSection` `activeTabIndex`, mobile `isMenuOpen`, and `ContactForm` input values stay untouched (`AC-02.3`, `AC-05.1`).
4. **Cloudflare Caching Compatibility:**
   - Using `cookies()`/`headers()` in `RootLayout` marks HTML responses dynamic (`Cache-Control: private, no-cache, no-store, max-age=0, must-revalidate`), preventing shared edge cache poisoning across visitors with different `Accept-Language` headers while keeping `/_next/static/*` and `/assets/*` served directly from the Cloudflare `ASSETS` binding.

### 2.2 Locale Resolution Algorithm (`src/i18n/config.ts`)

```ts
export const SUPPORTED_LOCALES = ["es", "en"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "es";
export const LOCALE_COOKIE_NAME = "jr_locale";
export const LOCALE_COOKIE_MAX_AGE = 31_536_000; // 365 days

export function isLocale(value: unknown): value is Locale {
    return value === "es" || value === "en";
}

export function resolveLocale(input: {
    cookieValue?: string | null;
    acceptLanguage?: string | null;
}): Locale;
```

- **Exact Precedence Rules for `resolveLocale`:**
  1. **Saved Cookie (`AC-01.1`):** If `isLocale(input.cookieValue)`, return `input.cookieValue`.
  2. **`Accept-Language` Primary Preference (`AC-01.2`):**
     - If `typeof input.acceptLanguage === "string"` and non-empty:
     - Slice to at most `256` characters (`input.acceptLanguage.slice(0, 256)`) to bound parsing work.
     - Split on `","`. For each segment `(segment, index)`:
       - Split on `";"`; `tag = parts[0]?.trim().toLowerCase() ?? ""`. Ignore empty tags and `"*"`.
       - Default `q = 1`. If a parameter trimmed starts with `"q="`, parse `Number(param.slice(2))`; if `!Number.isFinite(q) || q <= 0 || q > 1`, discard that segment (`q=0` means unacceptable per RFC 9110).
     - Select the valid segment with highest `q` (tie-break by lowest `index`).
     - If the winning `tag === "en" || tag.startsWith("en-")`, return `"en"`.
  3. **Canonical Fallback (`AC-01.2`):** Return `"es"` for `"es*"`, unsupported primary tags (`"fr-FR,fr;q=0.9,en;q=0.8"` -> primary is `"fr-fr"` -> `"es"`), missing headers, or malformed inputs.

### 2.3 Public Interfaces (`src/i18n/*`)

| File | Environment | Exported Symbols & Contract |
| :--- | :--- | :--- |
| `src/i18n/config.ts` | Universal (pure TS) | `SUPPORTED_LOCALES`, `Locale`, `DEFAULT_LOCALE`, `LOCALE_COOKIE_NAME`, `LOCALE_COOKIE_MAX_AGE`, `isLocale`, `resolveLocale` |
| `src/i18n/dictionaries.ts` | Universal (pure TS) | `Dictionary` interface + `DICTIONARIES: Record<Locale, Dictionary>` + `getDictionary(locale: Locale): Dictionary`. Must include 100% of copy & ARIA strings in `ui-spec.md` Section 4 (meta, nav, hero, trust, about, projects UI chrome, contact labels/placeholders/validation/status, footer, notFound). |
| `src/i18n/server.ts` | Server-only (`next/headers`) | `getRequestLocale(): Promise<Locale>` (reads `await cookies()` and `await headers()`, delegates to `resolveLocale`). Must NEVER be imported by `"use client"` files. |
| `src/i18n/LanguageProvider.tsx` | Client (`"use client"`) | `LanguageContextValue` (`{ locale: Locale; t: Dictionary; setLocale: (next: Locale) => void; toggleLocale: () => void }`), `LanguageProvider({ initialLocale: Locale; children: React.ReactNode })`, `useLanguage(): LanguageContextValue`. |

### 2.4 Localized Data Selector Contracts

Keep static assets, `TechKey[]` arrays, URLs, dates, and entity interfaces (`NavItem`, `Client`, `InfraCategory`, `Project`, `ProjectStory`) unchanged so consumer prop types stay stable:

| File | Required Exports | Notes |
| :--- | :--- | :--- |
| `src/data/navigation.data.ts` | `NavItem`, `getMainNav(locale: Locale): NavItem[]`, `getFooterNav(locale: Locale): NavItem[]` (+ `MAIN_NAV`, `FOOTER_NAV` defaulting to `"es"`) | Anchor `href`s (`#proyectos`, `#sobre-mi`) remain invariant (`AC-03.1`). `es` label for `#sobre-mi` uses `"[ SOBRE MÍ ]"`; `en` uses `"[ ABOUT ME ]"`. |
| `src/data/client.data.ts` | `Client`, `getClients(locale: Locale): Client[]` (+ `CLIENTS` defaulting to `"es"`) | Localizes `name` (author/role) and `testimonial` quote per `ui-spec.md` 4.2; preserves `id` and `logoPath` once. |
| `src/features/home/data/trust.data.ts` | `TrustedTestimonial` (`{ client: string; text: string }`), `getTrustData(locale: Locale)` returning `{ totalProjects: number; trustedClients: Client[]; trustedTestimonials: TrustedTestimonial[] }` (+ backward-compatible `TRUST_METRICS`, `TRUSTED_CLIENTS`, `TRUSTED_TESTIMONIALS`, `LATEST_PROJECT`) | Derives counts from `getProjects(locale)` and testimonials from `getClients(locale)`. |
| `src/features/home/data/infra.data.ts` | `InfraCategory`, `getInfraData(locale: Locale): InfraCategory[]` (+ `INFRA_DATA` defaulting to `"es"`) | Consolidates the 4 stack tab titles & descriptions from `ui-spec.md` 4.2 (`frontend`, `datos`, `infra`, `workflows`) so `AboutSection.tsx` deletes its duplicate inline `STACK_COPY`. |
| `src/features/projects/data/projects.data.ts` | `ProjectCategory`, `ProjectStory`, `Project`, `getProjects(locale: Locale): Project[]` (+ `PROJECTS` defaulting to `"es"`) | Defines image arrays, `mainStack`, `fullStack`, `deploymentDate`, `liveUrl`, `githubUrl`, `clientId` once per project; localizes `title` (`"Kairos Center"`, `"Quinta Esencia"` invariant; `"Mi Portafolio"` <-> `"My Portfolio"`), `description`, `highlights`, and `story` per `ui-spec.md` 4.3. |

---

## 3. Module Boundaries & Sequential Ownership Split (`backend` -> `frontend`)

### 3.1 Layer Dependency Rules
- `src/i18n/config.ts` and `src/i18n/dictionaries.ts` depend on **nothing** outside `src/i18n/` and remain 100% independent of `src/features/`. `dictionaries.ts` defines `contact.validation` with keys `"name_min" | "email_invalid" | "message_min"` and `contact.status` with keys `"success" | "invalid_data" | "send_failed"`, and `contact.schema.ts` / `submitContact.action.ts` match those exact string literal unions.
- `src/data/*.data.ts` and `src/features/*/data/*.data.ts` may import `type { Locale } from "@/i18n/config"`.
- `src/components/ui/*` remains completely untouched and free of `features/*` imports.

### 3.2 File Ownership Table (Zero-Conflict Sequential Execution)

| Phase / Agent | Owned Files (Create / Modify) | Scope & Pre-Handoff Verification Contract |
| :--- | :--- | :--- |
| **1. `backend`** | **Create:**<br>- `src/i18n/config.ts`<br>- `src/i18n/dictionaries.ts`<br>- `src/i18n/server.ts`<br>**Modify:**<br>- `src/data/navigation.data.ts`<br>- `src/data/client.data.ts`<br>- `src/features/home/data/infra.data.ts`<br>- `src/features/home/data/trust.data.ts`<br>- `src/features/projects/data/projects.data.ts`<br>- `src/features/home/components/ContactSection/schemas/contact.schema.ts`<br>- `src/features/home/components/ContactSection/actions/submitContact.action.ts`<br>- `src/features/home/components/ContactSection/ContactForm.tsx` *(minimal compatibility update in `onSubmit` for `!response.success` so `tsc --noEmit` passes immediately; full UI localization completed by `frontend`)* | 1. Implement `resolveLocale`, complete ES/EN `DICTIONARIES` (100% of `ui-spec.md` Section 4), `getRequestLocale()`, all 5 localized `.data.ts` selectors (keeping `"es"` default constant exports intact so untouched UI files still compile), `contactSchema` error keys, and `submitContactAction` `{ success, errorCode }` contract.<br>2. Run an assert-based self-check verifying `resolveLocale` (cookie precedence, invalid cookie fallback, `en-US`, `es-VE,es;q=0.9,en;q=0.8`, `fr-FR,fr;q=0.9,en;q=0.8`, `q=0`, malformed/oversized headers) and `contactSchema` validation keys, and confirm `npx tsc --noEmit` and `npm run lint` both pass cleanly. |
| **2. `frontend`** | **Create:**<br>- `src/i18n/LanguageProvider.tsx`<br>**Modify:**<br>- `src/app/layout.tsx`<br>- `src/app/not-found.tsx`<br>- `src/components/layout/NavBar.tsx` *(preserve uncommitted scroll/style tweaks)*<br>- `src/components/layout/Footer.tsx` *(preserve uncommitted layout tweaks)*<br>- `src/features/home/components/HeroSection.tsx`<br>- `src/features/home/components/TrustSection/TrustSection.tsx`<br>- `src/features/home/components/TrustSection/TestimonialGlitch.tsx`<br>- `src/features/home/components/AboutSection.tsx`<br>- `src/features/projects/components/ProjectSection.tsx`<br>- `src/features/projects/components/ProjectCard.tsx` *(preserve uncommitted scroll tweaks)*<br>- `src/features/home/components/ContactSection/ContactSection.tsx`<br>- `src/features/home/components/ContactSection/ContactForm.tsx` | 1. Wire `getRequestLocale()` + `generateMetadata()` + `<LanguageProvider initialLocale={initialLocale}>` in `layout.tsx`.<br>2. Add unified `ES / EN` top-bar switcher + `<360px` wordmark guard in `NavBar.tsx` per `ui-spec.md` Section 2.<br>3. Connect all sections, cards, mascot speech bubbles, ARIA landmarks/labels, post-entrance `HeroSection` typewriter swap (`AC-03.2`), `ContactForm` (`htmlFor`/`id`, localized inline errors & status codes, `ENVIANDO...`/`SENDING...` busy label, `try/catch` submit guard), and `not-found.tsx`.<br>4. Pass `npx tsc --noEmit`, `npm run lint`, and `npm run build`. |
