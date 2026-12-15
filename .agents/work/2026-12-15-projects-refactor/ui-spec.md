# UI Specification — Projects Section & Expandable Project Cards

## 1. Visual Language & Tokens
Reuse existing semantic tokens from `.agents/context/design.md` and primitives from `src/components/ui/`:
- **Surfaces:** `bg-background` (`#E0C49F`), `bg-primary/5` / `bg-cream` for subtle header/footer/highlight bands, `bg-secundary` (`#394E27`) or `bg-accent` (`#EB900C`) for active/accent states.
- **Borders:** `border-primary/50` (1px solid, sharp corners—no rounded-pill bloat).
- **Typography:** `Syne` (`text-h2`, `text-h3`, `text-subtitle`) and `JetBrains Mono` (`text-tech-3`, `font-mono`) with `text-primary` and `text-primary/70`–`text-primary/80`.
- **Primitives:** `Container`, `Button`, `SmartLink`, `TechBadge`, `SvgMascot`.

---

## 2. `ProjectSection.tsx` Layout & Interactions
1. **Header:**
   - `h2.text-h2.uppercase.text-primary`: `PROYECTOS REALIZADOS`
   - `p.text-tech-3.text-primary/80`: `>_ TOTAL_DE_REGISTROS= +{PROJECTS.length}`
2. **Project List (No Tabs):**
   - Sort `PROJECTS` by `deploymentDate` descending (`b.deploymentDate.localeCompare(a.deploymentDate)`).
   - Slice to `3` items when `showAll === false`; render all items when `showAll === true`.
   - Stack cards vertically with `gap-8 md:gap-12`.
3. **"Ver más" / "Ver menos" Toggle:**
   - Rendered only when `PROJECTS.length > 3`.
   - Centered or left-aligned below the list using `<Button variant="outline" size="md">`.
   - Label: `"Ver más"` when collapsed, `"Ver menos"` when expanded.
   - `aria-expanded={showAll}`.
4. **Bottom CTA Block:**
   - Supporting copy block directly above the CTA row:
     - Concise, inviting Spanish copy (e.g., `"¿Tienes un proyecto en mente? Conversemos sobre cómo hacerlo realidad."`) in `text-primary/80 text-base md:text-lg`.
   - Below supporting copy: `<SmartLink href="#contacto">` wrapping `<Button variant="solid" size="md">COTIZAR_PROYECTO</Button>` alongside `<SvgMascot />`.

---

## 3. `ProjectCard.tsx` Brutalist Layout & States

### A. Collapsed State (Default: `isExpanded = false`)
- **Outer container:** `border border-primary/50 bg-background flex flex-col`.
- **Top Header Band (`bg-primary/5 p-4 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2`):**
  - Left: `h3.text-h3.text-primary.uppercase` (`project.title`) + `span.text-tech-3.text-primary/70.border-l.border-primary/50.pl-3` (`project.deploymentDate`).
- **Highlights Strip (`border-y border-primary/50 bg-primary/5 px-4 py-3 md:px-6`):**
  - Horizontal scroll container: `flex items-center gap-4 overflow-x-auto whitespace-nowrap no-scrollbar` (or subtle thin scrollbar).
  - Each highlight: `shrink-0 text-tech-3 text-primary/80` rendered as `[ • {highlight} ]`.
- **Footer Band (`p-4 md:px-6 flex flex-wrap items-center justify-between gap-3 bg-primary/5`):**
  - Left group (Action Links):
    - `"Ver repositorio"` (`githubUrl`, external link) — styled as brutalist outline/ghost action with `Icon` + label.
    - `"Ver sitio en línea"` (`liveUrl`, external link, hidden for `jeisi-rosales-portfolio`) — styled as brutalist outline/ghost action with `Icon` + label.
  - Right group (Expand/Collapse Toggle):
    - `<button type="button" aria-expanded={isExpanded} aria-controls={detailsId}>`
    - Label: `"Ver detalles"` (collapsed) / `"Ocultar detalles"` (expanded) with chevron icon.

### B. Expanded State (`isExpanded = true`)
Revealed smoothly inside `id={detailsId}` between the Highlights Strip and the Footer Band (using `AnimatePresence` + `motion.div` with height/opacity transition):
1. **Image Carousel (only when `project.images && project.images.length > 0`):**
   - Container: `relative w-full aspect-video border-b border-primary/50 bg-primary/5 overflow-hidden`.
   - Active image rendered with `next/image` (`fill`, `className="object-cover"`, `alt={`${project.title} - captura ${currentIndex + 1}`}`).
   - **When `images.length > 1`:**
     - Left/Right nav buttons: brutalist square buttons (`border border-primary/50 bg-background/90 text-primary hover:bg-primary hover:text-background`) positioned vertically centered on left/right edges, with `aria-label="Imagen anterior"` and `aria-label="Siguiente imagen"`.
     - Square Indicators: centered at bottom (`flex items-center gap-2`), each indicator is a `w-3 h-3 border border-primary` square button (`bg-accent` or `bg-primary` when active, `bg-background/80` when inactive), with `aria-label={`Ir a imagen ${idx + 1}`}` and `aria-current={idx === currentIndex ? "true" : undefined}`.
2. **Description:**
   - `p.text-primary/90.leading-relaxed.text-base` (`project.description`).
3. **Full Stack (Horizontally Scrollable):**
   - Label: `STACK_TECNOLÓGICO` in `text-tech-3 text-primary/70 uppercase`.
   - Container: `flex items-center gap-2 overflow-x-auto pb-2` with `TechBadge` items wrapped in `shrink-0`.
4. **Project Story (when `project.story` exists):**
   - 3-column responsive grid (`grid-cols-1 md:grid-cols-3 gap-4 border-t border-primary/30 pt-6`) displaying `Reto` (`challenge`), `Satisfacción` (`satisfaction`), and `Aprendizajes` (`lessonsLearned`) with `text-tech-3` labels and `text-sm text-primary/85` body text.

---

## 4. Accessibility & Responsive Checklist
- **Keyboard:** All interactive elements (`Ver más`, `Ver detalles`, carousel prev/next, square indicators, footer links) are native `<button>` or `<a>` elements reachable via `Tab` and activatable via `Enter`/`Space`.
- **ARIA:** `aria-expanded` and `aria-controls` on the card expand toggle; `aria-label` on icon-only carousel buttons and square indicators.
- **No Horizontal Page Overflow:** Horizontal scrolling is strictly scoped to `highlights` and `fullStack` containers (`overflow-x-auto max-w-full`).
- **4px/8px Spacing Rhythm:** All paddings (`p-4`, `p-6`, `gap-2`, `gap-4`, `gap-6`, `gap-8`, `gap-12`) adhere to the 4px/8px scale.
