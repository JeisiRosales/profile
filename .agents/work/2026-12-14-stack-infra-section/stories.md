# User Stories: Extract Stack & Infra into Standalone Home Section

## US-1: Standalone Stack & Infra Section on Home (`#stack`)
**As a** visitor exploring the portfolio,
**I want** to see a dedicated Stack & Infrastructure section directly below the About section,
**So that** I can immediately understand the engineering capabilities and technologies used without hunting inside the Projects tabs.

### Acceptance Criteria
- `StackInfraSection` renders as a standalone `<section id="stack">` directly below `AboutSection` in `src/app/page.tsx`.
- Displays the 4 categories from `INFRA_DATA` (`01` Frontend, `02` Datos & API, `03` Infraestructura, `04` Workflows & Core) in a brutalist bento/grid layout.
- Each block shows its index (`01`–`04`), category title, concise description, and `TechBadge` list.
- Uses existing semantic tokens (`bg-secundary`, `bg-primary`, `bg-background`, `bg-cream`, `bg-accent`) and `Container` / `TechBadge` primitives.

## US-2: Clean AboutSection Focus
**As a** visitor reading the About section,
**I want** `AboutSection` to focus on personal bio and narrative without the `[ FOCUS_TÉCNICO ]` block,
**So that** the page avoids redundant technical summaries before `#stack`.

### Acceptance Criteria
- The `[ FOCUS_TÉCNICO ]` block is removed from `src/features/home/components/AboutSection.tsx`.
- `AboutSection` layout remains balanced and responsive on mobile and desktop.

## US-3: Simplified ProjectSection Tabs
**As a** visitor browsing the Projects section,
**I want** `ProjectSection` and `ProjectTabs` to show only project-related tabs,
**So that** the Projects section is focused solely on work/case studies now that Stack & Infra lives in `#stack`.

### Acceptance Criteria
- The `"infra"` tab is removed from `ProjectTabs.tsx`.
- The `StackInfraView` conditional branch and import are removed from `ProjectSection.tsx`.
- `StackInfraView` and `infra.data.ts` are moved/extracted from `src/features/projects/` to `src/features/home/`.

## US-4: Updated Primary Navigation (`MAIN_NAV`)
**As a** visitor using the site navigation,
**I want** `[ STACK ]` (`#stack`) in the main navigation bar after `[ SOBRE MI ]`,
**So that** I can jump directly to the new Stack & Infra section.

### Acceptance Criteria
- In `src/data/navigation.data.ts`, `[ SERVICIOS ]` (`#servicios`) is replaced by `[ STACK ]` (`#stack`) positioned immediately after `[ SOBRE MI ]`.
- Clicking `[ STACK ]` smoothly scrolls to `#stack`.
