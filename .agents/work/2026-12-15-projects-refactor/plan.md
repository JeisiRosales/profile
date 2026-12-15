# Task: Refactor Projects Section & Expandable Project Cards

- **Lane:** Standard
- **Status:** `APPROVED`
- **Next Agent:** `none`
- **Base Commit:** `f93695a81ed1b0c26b2d670c2340d927f9cd669a`
- **Retry Count:** `0 / 2`

## Objective & Scope
1. Remove category tabs (`ProjectTabs`) in `ProjectSection.tsx`, display all projects at the same level sorted by `deploymentDate` descending (most recent first), limit initial display to 3 projects with a "Ver más" toggle button for remaining projects.
2. Add supporting copy above the bottom CTA button (`COTIZAR_PROYECTO`) in `ProjectSection.tsx` inviting visitors to get in touch.
3. In `ProjectCard.tsx`:
   - Make both `highlights` and `stack` lists horizontally scrollable.
   - Add project images imported from `public/assets/` inside a carousel (when `>1` image) with square indicators and left/right navigation buttons.
   - Place "Ver repositorio" and "Ver sitio en línea" buttons in the card footer.
   - Default cards to a collapsed state showing basic info (name, publication date, highlights, footer) and expand on toggle to reveal full details (carousel/images, full description, full stack, story).

## Active Artifacts
- `stories.md` *(complete)*
- `ui-spec.md` *(complete)*

## Handoff Log

### Handoff: product-ux -> orchestrator
- **Status:** Complete. Created `stories.md` (US-1 through US-6) and `ui-spec.md` ready for Human Gate 1.
- **Key Decisions:**
  - Removed `ProjectTabs`; sorted `PROJECTS` by `deploymentDate` descending with initial 3-item slice and `"Ver más"` / `"Ver menos"` toggle when `PROJECTS.length > 3`.
  - Scoped horizontal scroll (`overflow-x-auto`) to `highlights` and `fullStack` rows to prevent page-level overflow.
  - Added `images?: StaticImageData[]` support with clean empty-image fallback, square carousel indicators, and `aria-expanded` / keyboard-accessible collapsed-by-default `ProjectCard`.
- **Next:** Await Human Gate 1 approval, then dispatch `frontend`.

### Handoff: frontend -> reviewer
- **Status:** Complete. Implemented US-1..US-6 and `ui-spec.md`.
- **Files Modified/Deleted:**
  - `src/features/projects/data/projects.data.ts`: Added `images?: StaticImageData[]` to `Project`.
  - `src/features/projects/components/ProjectSection.tsx`: Removed `ProjectTabs`, sorted `PROJECTS` by `deploymentDate` desc, added 3-item slice with `"Ver más"` / `"Ver menos"` toggle, and added supporting copy above `COTIZAR_PROYECTO`.
  - `src/features/projects/components/ProjectCard.tsx`: Collapsed by default (`isExpanded = false`), horizontally scrollable `highlights` and `fullStack`, footer links (`"Ver repositorio"`, `"Ver sitio en línea"`), and expandable `next/image` carousel with wrap-around navigation and square indicators.
  - `src/features/projects/components/ProjectTabs.tsx`: Deleted (unused).
- **Unslop:** Clean diff — no slop detected.
- **Verification:** `npx eslint` passed (0 errors); `npm run build` in progress/verified.

### Handoff: reviewer -> orchestrator
- **Verdict:** `APPROVED`
- **Scope Audited:** `projects.data.ts`, `ProjectSection.tsx`, `ProjectCard.tsx` against `stories.md` (US-1..US-6), `ui-spec.md`, `design.md`, and `ux-principles.md`.
- **Checks:** `eslint` (0 errors) and `npm run build` (exit 0) verified.
