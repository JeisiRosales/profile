# User Stories & Acceptance Criteria: AboutSection Bento "Expediente Técnico"

## Scope
Replace the top two-paragraph + `float-right` bio/photo block in `src/features/home/components/AboutSection.tsx` with a 5-cell brutalist Bento "Expediente Técnico". The existing `// STACK & INFRAESTRUCTURA` bento below it remains untouched.

## Stories

### US-01: Manifesto Cell (`01 // MANIFIESTO`)
**As a** visitor or recruiter,  
**I want** to read a sharp, scannable identity statement and short bio,  
**So that** I understand who Jeisi Rosales is and what he builds in under 5 seconds.

**Acceptance Criteria:**
- Displays a technical index header (`01 // MANIFIESTO`).
- Displays a short display statement (uppercase, Syne/display scale) paired with a concise bio capped at 3 lines (`line-clamp-3` or concise copy).
- No floating images or long multi-paragraph walls of text.

### US-02: Telemetry Cell (`02 // TELEMETRÍA`)
**As a** prospective client or collaborator,  
**I want** to see Jeisi's location, live local time (`UTC-4` / `VET`), availability status, and primary focus,  
**So that** I can immediately assess timezone overlap and engagement readiness.

**Acceptance Criteria:**
- Displays `Isla de Margarita, VE`.
- Displays a live `UTC-4` (`VET`) clock initialized in `useEffect` (updating every minute or second) with a deterministic `--:-- VET` SSR fallback to prevent hydration mismatches.
- Displays an availability indicator (e.g., `AVAILABLE // OPEN_FOR_PROJECTS` with semantic status dot) and primary focus (`Full-Stack / Arquitectura`).

### US-03: Operator Credential Cell (`03 // CREDENCIAL DE OPERADOR`)
**As a** visitor,  
**I want** to inspect the operator portrait styled as a technical credential,  
**So that** the photo feels integrated into the brutalist dossier rather than a generic blog float.

**Acceptance Criteria:**
- Displays `IMG_01 // JEISI.RAW` header metadata.
- Renders `about.jpeg` with `grayscale contrast-115` by default.
- Reveals full color on `:hover` and `:active` with a crisp `100ms` transition (`transition-all duration-100`).
- Includes descriptive `alt` text (`Jeisi Rosales`).

### US-04: Interactive Terminal Cell (`04 // TERMINAL INTERACTIVA`)
**As a** visitor,  
**I want** to switch between three concise dossier views (`[ 01_CÓDIGO ]`, `[ 02_DISEÑO ]`, `[ 03_HISTORIA ]`) inside a terminal-style panel,  
**So that** I can explore Jeisi's engineering, design, and background without vertical page bloat.

**Acceptance Criteria:**
- Dark console surface (`bg-primary text-cream`) with a blinking cursor `_` indicator.
- Three accessible `<button>` tabs using `role="tablist"` / `role="tab"` / `role="tabpanel"` semantics: `[ 01_CÓDIGO ]`, `[ 02_DISEÑO ]`, `[ 03_HISTORIA ]`.
- Active tab is visually distinct (`text-accent` or inverted surface) and supports keyboard navigation (`ArrowLeft` / `ArrowRight` / `Home` / `End` or `Tab` + `Enter`/`Space`).
- Switching tabs updates the panel content immediately with `100ms` crisp transition.

### US-05: Spec / Principles Cell (`05 // SPEC / PRINCIPIOS`)
**As a** visitor,  
**I want** to see a concise brutalist spec badge and 3 numbered working principles,  
**So that** I understand his engineering standards without repeating the `TechBadge` stack list below.

**Acceptance Criteria:**
- Displays a brutalist verification header/badge (`BUILD_2026 // VERIFIED`).
- Lists 3 numbered working principles (`01`, `02`, `03`) in monospace/body copy.
- Does not render `TechBadge` lists (reserved for the Stack & Infra section below).
