# UI Specification: AboutSection Bento "Expediente Técnico"

## Layout & Grid Architecture
- **Outer Container:** `mb-16` wrapper inside `<Container>` (replaces the `float-right` bio block; `// STACK & INFRAESTRUCTURA` below remains untouched).
- **Bento Grid:** `grid grid-cols-1 lg:grid-cols-12 gap-px bg-primary/50 p-px`
  - **Mobile (`< lg`):** Single-column stacked layout (`grid-cols-1`) with `1px` hairline dividers (`gap-px bg-primary/50 p-px`).
  - **Desktop (`lg+`):** 12-column grid (`lg:grid-cols-12`):
    - **Row 1:**
      - Cell 01 (`01 // MANIFIESTO`): `lg:col-span-7`
      - Cell 02 (`02 // TELEMETRÍA`): `lg:col-span-5`
    - **Row 2:**
      - Cell 03 (`03 // CREDENCIAL DE OPERADOR`): `lg:col-span-4`
      - Cell 04 (`04 // TERMINAL INTERACTIVA`): `lg:col-span-5`
      - Cell 05 (`05 // SPEC / PRINCIPIOS`): `lg:col-span-3`

## Semantic Tokens & Surfaces
Use only existing semantic tokens from `.agents/context/design.md`:
- **Cell 01 (`MANIFIESTO`):** `bg-cream text-primary p-6 md:p-8 flex flex-col justify-between gap-6`
- **Cell 02 (`TELEMETRÍA`):** `bg-background text-primary p-6 md:p-8 flex flex-col justify-between gap-6`
  - Live status dot: `bg-secundary` (or `bg-accent` for active pulse) with `text-primary/80` monospace metadata.
- **Cell 03 (`CREDENCIAL DE OPERADOR`):** `bg-cream text-primary p-4 md:p-6 flex flex-col justify-between gap-4`
  - Image frame: `relative overflow-hidden border border-primary/50 aspect-square`
  - Image classes: `w-full h-full object-cover grayscale contrast-115 hover:grayscale-0 active:grayscale-0 transition-all duration-100`
- **Cell 04 (`TERMINAL INTERACTIVA`):** `bg-primary text-cream p-6 md:p-8 flex flex-col justify-between gap-6`
  - Active tab: `text-accent border-b border-accent`
  - Inactive tab: `text-cream/70 hover:text-cream`
  - Transitions: `transition-colors duration-100`
  - Blinking cursor: `<span className="inline-block animate-pulse text-accent">_</span>`
- **Cell 05 (`SPEC / PRINCIPIOS`):** `bg-background text-primary p-6 md:p-8 flex flex-col justify-between gap-6`
  - Badge: `text-tech-3 font-mono uppercase text-secundary` (`BUILD_2026 // VERIFIED`)

## Typography & Spacing
- **Index Labels:** `font-mono text-tech-3 uppercase tracking-wider text-primary/70` (or `text-cream/70` on `bg-primary`).
- **Spacing Rhythm:** `p-6 md:p-8` (`24px` / `32px`), `gap-4` / `gap-6` (`16px` / `24px`), `1px` hairline grid dividers via `gap-px bg-primary/50 p-px`.
- **Transitions:** Strictly `duration-100` (`100ms`) for crisp brutalist state changes.

## Accessibility & Keyboard Interaction
- **Terminal Tabs (Cell 04):**
  - Container uses `role="tablist"` with `aria-label="Expediente técnico"`.
  - Each tab is a native `<button type="button" role="tab" aria-selected={isActive} aria-controls={panelId} id={tabId}>`.
  - Supports `ArrowLeft` / `ArrowRight` keyboard navigation between tabs, plus `Enter` / `Space` activation.
  - Visible focus ring: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`.
  - Tab panel uses `role="tabpanel" id={panelId} aria-labelledby={tabId}`.
- **Hydration Safety (Cell 02):**
  - Clock initializes to `"--:-- VET"` on SSR/first render and updates inside `useEffect` using `Intl.DateTimeFormat("es-VE", { timeZone: "America/Caracas", hour: "2-digit", minute: "2-digit", hour12: false })`.
