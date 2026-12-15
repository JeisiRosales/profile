# User Stories — Projects Section & Expandable Project Cards

## US-1: Flat Chronological Project List with "Ver más" / "Ver menos" Toggle
**As a** portfolio visitor,  
**I want** to see all projects in a single chronological list sorted from newest to oldest without category tabs, initially showing 3 projects with a toggle to view the rest,  
**So that** I can immediately scan the most recent work without switching tabs or being overwhelmed.

### Acceptance Criteria
- `ProjectTabs` is removed from `ProjectSection.tsx` (and no longer rendered).
- All entries in `PROJECTS` are sorted by `deploymentDate` descending (newest first, ISO `YYYY-MM-DD` comparison).
- Initially, at most 3 projects are rendered (`PROJECTS.slice(0, 3)`).
- When `PROJECTS.length > 3`, a toggle button labeled `"Ver más"` (when collapsed) / `"Ver menos"` (when expanded) is rendered below the project list.
- When `PROJECTS.length <= 3`, the toggle button is not rendered.
- Clicking `"Ver más"` reveals all remaining projects; clicking `"Ver menos"` collapses the list back to 3.
- If `PROJECTS` is empty, the existing empty-state block is rendered.

---

## US-2: Supporting Contact Copy Above Bottom CTA
**As a** potential client,  
**I want** to read brief inviting copy above the bottom contact CTA in `ProjectSection.tsx`,  
**So that** I understand why I should reach out and feel encouraged to start a conversation.

### Acceptance Criteria
- A concise supporting copy block is rendered directly above the bottom CTA (`COTIZAR_PROYECTO` / `#contacto` link) in `ProjectSection.tsx`.
- The copy invites visitors to get in touch about their own project (matching the portfolio's Spanish tone).
- The `SvgMascot` and primary CTA button remain intact and aligned without horizontal overflow on mobile or desktop.

---

## US-3: Horizontally Scrollable Highlights and Stack Lists
**As a** visitor on any viewport,  
**I want** both `highlights` and `stack` lists inside `ProjectCard.tsx` to scroll horizontally,  
**So that** long lists of highlights or technologies stay compact and never cause vertical bloat or page-level horizontal overflow.

### Acceptance Criteria
- `highlights` container uses horizontal overflow scrolling (`overflow-x-auto`) with `whitespace-nowrap` / `shrink-0` items on a single row.
- `stack` (`fullStack` when expanded) container uses horizontal overflow scrolling (`overflow-x-auto`) with `shrink-0` `TechBadge` items on a single row.
- Neither container causes horizontal overflow on the page (`document.documentElement.scrollWidth <= window.innerWidth`).

---

## US-4: Project Image Carousel with StaticImageData Support
**As a** visitor inspecting a project,  
**I want** to browse project screenshots in an accessible carousel when images exist,  
**So that** I can preview the visual execution of the project.

### Acceptance Criteria
- `Project` interface in `projects.data.ts` supports `images?: StaticImageData[]` imported from `@public/assets/...`.
- When `images` is undefined or empty (`images.length === 0`), no carousel or broken image placeholder is rendered (clean empty-image fallback).
- When `images.length >= 1`, the active image is rendered using `next/image` inside the expanded card area.
- When `images.length > 1`:
  - Previous and Next navigation buttons are rendered and keyboard-accessible.
  - Square indicator buttons (1 per image) are rendered, showing the active slide and allowing direct slide selection.
  - Navigation wraps around (Next on last goes to first; Previous on first goes to last).

---

## US-5: Card Footer with Repository and Live Site Actions
**As a** visitor,  
**I want** "Ver repositorio" and "Ver sitio en línea" buttons in the `ProjectCard` footer,  
**So that** I can easily access the source code or live deployment from a predictable location.

### Acceptance Criteria
- `ProjectCard` footer displays `"Ver repositorio"` (when `project.githubUrl` is present) and `"Ver sitio en línea"` (when `project.liveUrl` is present and `project.id !== "jeisi-rosales-portfolio"`).
- Both links open in a new tab (`target="_blank" rel="noopener noreferrer"`) with clear, accessible button/link styling.
- Footer actions are always visible in both collapsed and expanded states and are not hidden behind `:hover`.

---

## US-6: Collapsed-by-Default Expandable Project Card
**As a** visitor,  
**I want** each `ProjectCard` to start collapsed showing key summary info and expand on toggle to reveal full details,  
**So that** I can scan all projects quickly and dive deeper only into the ones that interest me.

### Acceptance Criteria
- Each `ProjectCard` defaults to collapsed (`isExpanded = false`).
- **Collapsed state displays:**
  1. Project title (`project.title`)
  2. Publication date (`project.deploymentDate`)
  3. Horizontally scrollable `highlights`
  4. Card footer with `"Ver repositorio"`, `"Ver sitio en línea"`, and the expand/collapse toggle button (`aria-expanded={isExpanded}`).
- **Expanded state additionally reveals:**
  1. Image carousel (if `images.length > 0`)
  2. Full description (`project.description`)
  3. Horizontally scrollable `fullStack` (`TechBadge` list)
  4. Project story (`challenge`, `satisfaction`, `lessonsLearned` when `project.story` is defined)
- Toggling expand/collapse is keyboard-accessible (`Enter` / `Space` on the toggle button) and updates `aria-expanded` and `aria-controls`.
