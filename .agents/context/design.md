# Design System & Visual State

> Source of truth for visual tokens, typography, and reusable UI primitives.

## Visual State
- **Status:** `ACTIVE`
- **Figma Reference:** Figma appears in project metadata, but no primary repository file or URL is defined
- **UI Package Path:** `src/components/ui/`

## Semantic Color Tokens

| Token | Role | Value / CSS Variable |
| :--- | :--- | :--- |
| `surface` | Page and primary container background | `#E0C49F / --color-background` |
| `surface-subtle` | Secondary panels and muted surfaces | `--color-cream` or primary/accent colors with opacity |
| `border` | Hairline dividers and input borders | `--color-primary` at component-specific opacity |
| `text-primary` | Headings and primary body copy | `#2E2910 / --color-primary` |
| `text-muted` | Secondary copy | `--color-primary` at component-specific opacity |
| `accent` | Primary CTA and active focus indicators | `#EB900C / --color-accent` |
| `accent-foreground` | Text on accent surfaces | `#2E2910 / --color-primary` |
| `destructive` | Validation and error states | Tailwind `red-500` |
| `success` | Confirmation states | Green tint with primary text |
| `secondary` | Secondary brand surfaces | `#394E27 / --color-secundary` |
| `pink` | Photo frame surface | `#f6829e / --color-pink` |

## Typography & Spatial Scale
- **Primary Font:** Syne (`--font-syne`)
- **Monospace Font:** JetBrains Mono (`--font-jetbrains`)
- **Spacing Rhythm:** Components use Tailwind spacing scales and the global responsive display utilities.
- **Border Radius:** No shared repository-wide radius scale is defined; most components use sharp or lightly bordered layouts.

## Reusable UI Component Inventory

| Component | Import Path | Variants / Notes |
| :--- | :--- | :--- |
| `Button` | `@/components/ui/Button` | `solid`, `outline`, `ghost`, `accent`; `sm`, `md`, `lg` |
| `Container` | `@/components/ui/Container` | Responsive max-width section wrapper |
| `SmartLink` | `@/components/ui/SmartLink` | Internal anchor or external link behavior |
| `TechBadge` | `@/components/ui/TechBadge` | Technology label rendered from shared tech metadata |
| `SvgMascot` | `@/components/ui/mascot/SvgMascot` | Sprite mascot with actions and accessory props |

## State Transition Rules
- **When `ACTIVE`:** Reuse listed primitives and existing Tailwind tokens. Introduce a new primitive only when no existing component fits.
