# UI Specification: `StackInfraSection` (`#stack`)

## 1. Layout & Brutalist Grid Architecture
Inspired by the reference image (`01`–`04` numbered bento grid with sharp hairline dividers and high-contrast color-blocked surfaces):

- **Section Wrapper:** `<section id="stack" className="border-t border-primary/50 bg-background">`
- **Container:** `<Container>` wrapping the section header and the brutalist grid.
- **Section Header:**
  - Eyebrow / kicker: `// STACK & INFRAESTRUCTURA` (`text-tech-3 uppercase text-primary/70`)
  - Heading: `TECNOLOGÍA PENSADA PARA ESCALAR` (`text-h2 uppercase text-primary`)
- **Bento / Grid Container:**
  - Outer frame: `border border-primary/50` with sharp corners (no border-radius).
  - **Desktop (`lg:`):** 12-column asymmetric brutalist grid (`grid-cols-1 lg:grid-cols-12`) with `divide-y lg:divide-y-0 lg:divide-x divide-primary/50`:
    - **Left Anchor Column (`lg:col-span-4`):** High-impact color-blocked intro panel (`bg-secundary text-cream p-6 md:p-8 flex flex-col justify-between`). Displays a bold uppercase statement (e.g., `ARQUITECTURA MODERNA. CERO PLANTILLAS.`) and a concise technical summary.
    - **Right 2x2 Matrix (`lg:col-span-8`):** Nested `grid-cols-1 md:grid-cols-2` with `divide-y md:divide-y-0` and sharp `border-primary/50` hairlines separating the 4 numbered blocks (`01`–`04`).

## 2. Color-Blocked Surface Alternation (Semantic Tokens Only)
Strictly use tokens from `.agents/context/design.md` (no raw hex codes):
- **Anchor Panel (Left):** `bg-secundary text-cream`
- **Block `01` (Frontend):** `bg-cream text-primary`
- **Block `02` (Datos & API):** `bg-accent text-primary`
- **Block `03` (Infraestructura):** `bg-background text-primary`
- **Block `04` (Workflows & Core):** `bg-primary text-cream`

## 3. Block Anatomy (`01`..`04`)
Each block (`p-6 md:p-8 flex flex-col justify-between gap-6`) contains:
1. **Top Row:**
   - Index number: `01`, `02`, `03`, `04` (`font-mono text-tech-2 font-bold`)
   - Category tag: `// FRONTEND`, `// DATOS & API`, etc. (`text-tech-3 uppercase tracking-wider opacity-80`)
2. **Body:**
   - Description copy (`text-body leading-relaxed opacity-90`)
3. **Footer (Tech Stack):**
   - `flex flex-wrap gap-2` rendering `<TechBadge key={tech} techKey={tech} />` from `@/components/ui/TechBadge`.

## 4. Typography & Spatial Rhythm
- **Headings:** `Syne` (`text-h2`, `text-h3`, uppercase)
- **Technical Labels & Numbers:** `JetBrains Mono` (`text-tech-2`, `text-tech-3`)
- **Spacing:** 4px/8px rhythm (`p-6`, `md:p-8`, `gap-2`, `gap-6`, `mb-12`).
- **Zero nested-card clutter:** Borders are structural grid dividers only (`border-primary/50`), never cards-inside-cards.

## 5. Responsive Behavior & Animation
- **Mobile (`< md`):** Single-column vertical stack; anchor panel on top, followed by `01`–`04` separated by `border-b border-primary/50`. Zero horizontal overflow.
- **Tablet (`md` to `lg`):** Anchor panel full-width on top; `01`–`04` in a 2x2 grid below.
- **Animation:** Subtle `framer-motion` `whileInView` reveal (`initial={{ opacity: 0, y: 16 }}`, `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true, amount: 0.2 }}`, staggered by block index `0.06s`).
