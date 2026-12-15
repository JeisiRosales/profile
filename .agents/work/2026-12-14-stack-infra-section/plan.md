# Task: Extract Stack & Infra into Standalone Home Section

- **Lane:** Standard
- **Status:** `APPROVED`
- **Next Agent:** `none`
- **Base Commit:** `042673c0ab34fe16859b69e34c6d49cdb995d7cf`
- **Retry Count:** `0 / 2`

## Objective & Scope
1. Remove `[ FOCUS_TÉCNICO ]` from `AboutSection` (`src/features/home/components/AboutSection.tsx`).
2. Extract `StackInfraView` and `INFRA_DATA` from `src/features/projects/` into a standalone brutalist section under `src/features/home/` (`StackInfraSection` + `infra.data.ts`), placed below `AboutSection` in `src/app/page.tsx`.
3. Remove the `"infra"` tab and `StackInfraView` branch from `ProjectSection.tsx` and `ProjectTabs.tsx`.
4. Replace `[ SERVICIOS ]` (`#servicios`) in `MAIN_NAV` (`src/data/navigation.data.ts`) with `[ STACK ]` (`#stack`) placed after `[ SOBRE MI ]`.
5. Design the new section with a brutalist bento/grid aesthetic inspired by the user's reference image (`media_1797291446420_c3cb5675.jpg`), using semantic tokens from `.agents/context/design.md` (e.g., `bg-secundary` or recommended surface).

## Active Artifacts
- `stories.md` *(complete — ready for Gate 1)*
- `ui-spec.md` *(complete — ready for Gate 1)*

## Handoff Log

### Handoff: product-ux -> orchestrator
- **Artifacts:** `stories.md` (US-1..US-4) and `ui-spec.md` (brutalist `01`..`04` grid spec using `bg-secundary`, `bg-cream`, `bg-accent`, `bg-background`, `bg-primary`).
- **Gate Status:** Ready for Human Gate 1 approval.
- **Next:** Dispatch `frontend` after Gate 1 approval to implement `StackInfraSection`, update `AboutSection`, `ProjectSection`/`ProjectTabs`, `MAIN_NAV`, and `src/app/page.tsx`.


### Handoff: frontend -> reviewer
- **Created:** `src/features/home/data/infra.data.ts`, `src/features/home/components/StackInfraSection.tsx`
- **Modified:** `src/app/page.tsx`, `src/features/home/components/AboutSection.tsx`, `src/features/projects/components/ProjectTabs.tsx`, `src/features/projects/components/ProjectSection.tsx`, `src/data/navigation.data.ts`
- **Deleted:** `src/features/projects/data/infra.data.ts`, `src/features/projects/components/StackInfraView.tsx`
- **Unslop:** Clean diff — no slop detected; semantic tokens, `Container`, and `TechBadge` reused.
- **Checks:** `npx eslint` (0 errors, 2 pre-existing warnings) and `npm run build` (TypeScript + Turbopack) passed.
- **Next:** Dispatch `reviewer` for final diff audit.

### Handoff: reviewer -> orchestrator
- **Verdict:** `APPROVED`
- **Stories:** US-1, US-2, US-3, US-4 verified against implementation.
- **Spec & Architecture:** `ui-spec.md` tokens/layout/animation and `architecture.md` feature boundaries respected; no `StackInfraView` or `#servicios` leftovers.
