# User Stories & Acceptance Criteria: Bilingual Portfolio (`ES` / `EN`)

> **Location:** `.agents/work/2026-12-15/i18n-es-en/stories.md`

## Problem Statement & Outcome
English-speaking prospective clients and recruiters visiting Jeisi Rosales's portfolio currently encounter a Spanish-only interface, creating friction when evaluating case studies or submitting a contact inquiry. Enabling instant, zero-flash bilingual switching (`es` <-> `en`) from the `NavBar` makes 100% of user-facing interface chrome, project stories, testimonials, mascot interactions, 404 recovery, and contact form validation/submission states intelligible in both Spanish and English while preserving the portfolio's Neo-Brutalist/Retro-Tech visual craft.

## Explicit Out of Scope (`ponytail` — `full`)
- **Additional locales:** Strictly limited to Spanish (`es`) and English (`en`); no multi-option dropdown or locale picker modal.
- **URL locale subpaths (`/es/...`, `/en/...`):** No route duplication or URL rewriting; section anchor hashes (`#proyectos`, `#sobre-mi`, `#contacto`) remain invariant across both languages so existing links and smooth scrolling never break.
- **Heavy i18n libraries or external CMS:** No `i18next`, `next-intl`, or external translation APIs; use a native TypeScript dictionary and lightweight state/cookie persistence.
- **Proper nouns & universal technical tokens:** Do not translate `"Jeisi Rosales"`, `"Kairos Center"`, `"Quinta Esencia"`, `"ncn gimnasios"`, `"GitHub"`, `"LinkedIn"`, `"Nueva Esparta, Venezuela"`, or `TECH_STACK` badge names (`Next.js`, `Clean Architecture`, `RLS & Triggers`, etc.).
- **Owner-bound internal email payload:** The internal lead notification sent via Resend to the site owner (`[NUEVO LEAD] - <name>`) remains in the owner's primary domain language (`es`).

---

## User Stories & Acceptance Criteria

### `US-01` — Initial Language Resolution, Persistence & Document Metadata Sync
**As a** first-time or returning visitor,
**I want** the portfolio to load in my saved or preferred supported language (`es` or `en`) and remember my selection across reloads and routes,
**So that** I do not have to re-select my language or endure layout flashes.

- **AC-01.1 (Saved Preference Precedence):**
  - **Given** a visitor previously toggled the language to `en` (or `es`),
  - **When** they reload `/` or navigate to a non-existent route (`404`),
  - **Then** the entire UI renders in their saved locale and `<html lang>` matches that locale (`"en"` or `"es"`).
- **AC-01.2 (First-Visit Browser Detection & Canonical Fallback):**
  - **Given** a first-time visitor has no saved language preference,
  - **When** their browser preferred language starts with `en` (`en`, `en-US`, `en-GB`),
  - **Then** the active locale resolves to `en`; for `es*` or any unsupported language (`pt`, `fr`, `de`, etc.), it falls back to canonical `es`.
- **AC-01.3 (Storage Resilience):**
  - **Given** browser storage/cookies are restricted (e.g., strict private browsing),
  - **When** the visitor toggles the language,
  - **Then** in-memory session switching still updates 100% of the UI without throwing uncaught runtime errors.
- **AC-01.4 (Document Language & Title Sync):**
  - **Given** the active locale changes between `es` and `en`,
  - **When** the update commits,
  - **Then** `document.documentElement.lang` updates immediately to `"es"` or `"en"`, and `document.title` reflects the active locale (`"Desarrollador Full Stack, Nueva Esparta | Jeisi Rosales"` vs `"Full-Stack Developer, Nueva Esparta | Jeisi Rosales"`).

---

### `US-02` — `NavBar` Language Switcher on Desktop & Mobile
**As a** visitor on desktop or mobile,
**I want** a clear 1-click `ES / EN` switcher in the top navigation bar,
**So that** I can toggle languages from anywhere on the page without losing my scroll position or UI context.

- **AC-02.1 (1-Click Toggle & Visual State):**
  - **Given** the visitor is on any viewport (`320px` mobile to `1440px+` desktop),
  - **When** they view the `NavBar` top bar,
  - **Then** a single `ES / EN` toggle control is visible immediately left of the desktop `CONTACTO`/`CONTACT` CTA (and left of the mobile menu button on `<768px`), clearly indicating which code (`ES` or `EN`) is currently active.
- **AC-02.2 (Single Primary CTA Hierarchy):**
  - **Given** the `NavBar` is rendered in either scrolled (`bg-cream`) or top (`bg-transparent`) state,
  - **When** comparing interactive controls in the `NavBar`,
  - **Then** `CONTACTO` / `CONTACT` remains the sole `bg-accent` primary CTA, and the language toggle uses neutral surface/border tokens (`border-l border-primary`, `hover:bg-primary hover:text-cream`).
- **AC-02.3 (Scroll & UI State Preservation):**
  - **Given** the visitor has scrolled halfway down the page, expanded a specific `ProjectCard`, selected a tab in `AboutSection`, or opened the mobile `NavBar` dropdown,
  - **When** they click the language switcher,
  - **Then** the language updates in place without resetting `window.scrollY`, collapsing the active `ProjectCard`, resetting the active `AboutSection` tab, or closing an open mobile menu.

---

### `US-03` — Complete Copy Switching Across Layout Chrome & Home Sections
**As a** visitor toggling between Spanish and English,
**I want** all navigation links, hero messaging, trust metrics/testimonials, about details, footer copy, and mascot speech bubbles to switch completely,
**So that** I never encounter mixed-language UI fragments.

- **AC-03.1 (Layout Chrome & Stable Anchors):**
  - **Given** the visitor switches from `es` to `en`,
  - **When** inspecting `NavBar` and `Footer`,
  - **Then** navigation labels update (`[ PROYECTOS ]` -> `[ PROJECTS ]`, `[ SOBRE MI ]` -> `[ ABOUT ME ]`, `CONTACTO` -> `CONTACT`), footer tagline, copyright, and mascot message update to English, while link `href` targets (`#proyectos`, `#sobre-mi`, `#contacto`) remain unchanged and scroll smoothly to their sections.
- **AC-03.2 (`HeroSection` Typewriter Stability):**
  - **Given** the initial `HeroSection` typewriter animation has already completed (`isComplete === true`),
  - **When** the visitor toggles the language,
  - **Then** the hero headline updates immediately to the full target string (`"Jeisi Rosales, Full-Stack Developer"` / `"Jeisi Rosales, Desarrollador Full-Stack"`) with the blinking caret at the end, without hiding or re-animating the lead paragraph, primary CTA button, social links, or walking mascot.
- **AC-03.3 (`TrustSection` & `AboutSection`):**
  - **Given** the active locale is `en` (or `es`),
  - **When** viewing `TrustSection` and `AboutSection`,
  - **Then** all section titles, metric labels, client role subtitles and rotating testimonials in `TestimonialGlitch`, `02 // LOCATION & HOURS` definition list terms/values (keeping live `HH:MM VET` clock running), and all 4 `04 // STACK` tab labels and descriptions render in the active language without overflowing their brutalist grid cells.
- **AC-03.4 (Mascot Speech Bubbles):**
  - **Given** any of the 4 `SvgMascot` instances (`HeroSection`, `ProjectsSection`, `ContactForm`, `Footer`),
  - **When** hovered or tapped in `es` or `en`,
  - **Then** the speech bubble displays the localized message for the active locale within its `max-w-[220px]` frame.

---

### `US-04` — `ProjectsSection` & `ProjectCard` Localization
**As a** prospective client evaluating past work,
**I want** project summaries, technical highlights, engineering stories, and card controls translated into my selected language while keeping domain rules intact,
**So that** I can assess technical depth and business outcomes accurately.

- **AC-04.1 (Project Content & Proper Nouns):**
  - **Given** the active locale is `en`,
  - **When** viewing `ProjectsSection` and expanding each `ProjectCard`,
  - **Then** section headers, record counter (`>_ TOTAL_RECORDS= +3`), `Show more` / `Show less` button, `TECH_STACK` label, descriptions, highlight pills, story columns (`Challenge`, `Outcome`, `Key Learnings`), and action buttons (`View repo`, `View live`) render in English; brand titles `"Kairos Center"` and `"Quinta Esencia"` remain unchanged, while `"Mi Portafolio"` renders as `"My Portfolio"`.
- **AC-04.2 (Domain Invariant — Self-Portfolio Live Link):**
  - **Given** `project.id === "jeisi-rosales-portfolio"`,
  - **When** rendered in either `es` or `en`,
  - **Then** the live URL button remains hidden (preserving the `domain.md` business invariant) while `View repo` / `Ver repo` remains visible.

---

### `US-05` — `ContactSection`, Form Validation/Async States & 404 Page
**As a** visitor submitting an inquiry or hitting an unknown URL,
**I want** all form labels, validation errors, submission states, and 404 recovery prompts presented in my active language without losing my typed input,
**So that** I can complete my inquiry or recover smoothly.

- **AC-05.1 (Form Labels, Placeholders & Non-Destructive Language Switch):**
  - **Given** a visitor has typed partial values into `name`, `email`, or `message` in `ContactForm`,
  - **When** they toggle the language in `NavBar`,
  - **Then** their typed text is preserved verbatim while all visible `<label>`s, placeholders, clear-form button tooltip/ARIA label, and submit CTA label update to the new language.
- **AC-05.2 (Localized Client & Server Validation / Mutation Feedback):**
  - **Given** the active locale is `en` (or `es`),
  - **When** the visitor submits invalid fields (`name < 2`, invalid `email`, `message < 10`), submits a valid form (in-flight -> success), or encounters a Server Action error,
  - **Then** inline field error messages, the disabled in-flight submit indicator (`"SENDING..."` / `"ENVIANDO..."`), and the server result banner (`success` or `error`) render in the active language (and update cleanly if the visitor switches language while errors or a status banner are visible).
- **AC-05.3 (404 Not Found View):**
  - **Given** a visitor lands on an unknown route (e.g., `/unknown-route`),
  - **When** the 404 view renders or the visitor toggles `ES / EN` in `NavBar`,
  - **Then** the 404 heading, terminal explanation copy, and home recovery button (`"VOLVER AL INICIO"` <-> `"BACK TO HOME"`) render in the active language.

---

### `US-06` — Keyboard, Touch & Screen-Reader Accessibility
**As a** keyboard or assistive-technology user,
**I want** the language switcher and all localized interactive controls to expose accurate ARIA labels, focus states, and touch targets,
**So that** switching languages is predictable and accessible.

- **AC-06.1 (Keyboard Operation & Focus Retention):**
  - **Given** keyboard focus reaches the `NavBar` language toggle via `Tab`,
  - **When** the user presses `Enter` or `Space`,
  - **Then** the language switches, keyboard focus remains on the language toggle button with a visible `ring-accent` focus indicator, and its `aria-label` updates to announce the next target action (`"Switch language to English"` when `es` is active; `"Cambiar idioma a Español"` when `en` is active).
- **AC-06.2 (Touch Target & Localized Landmarks):**
  - **Given** mobile and desktop layouts,
  - **When** auditing interactive elements,
  - **Then** the language toggle maintains at least a `44x44px` hit area on mobile, and landmark/icon-only controls (`NavBar` menu toggle, `NavBar`/`Footer` `<nav>` landmarks, `HeroSection` social icon links, `AboutSection` stack `tablist`, `ProjectCard` image carousel buttons/dots, and `ContactForm` clear button) expose localized `aria-label` attributes matching the active language.
