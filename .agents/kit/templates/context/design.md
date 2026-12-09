# Design System & Visual State

> Source of truth for visual tokens, typography, and reusable UI primitives. `product-ux` and `frontend` must check this inventory before specifying or building new components.

## Visual State
- **Status:** `<GREENFIELD | ACTIVE | N/A (Backend-only)>` *(Switch to `ACTIVE` once baseline tokens or existing UI components are mapped)*
- **Figma Reference:** `<TODO: None | URL to primary Figma file>`
- **UI Package Path:** *(Resolved dynamically from `.agents/context/stack.md`)*

## Semantic Color Tokens
*(Limit each screen to 1 primary accent color plus neutrals and semantic status colors)*

| Token | Role | Value / CSS Variable |
| :--- | :--- | :--- |
| `surface` | Page and primary container background | `<TODO: e.g. #FFFFFF / --background>` |
| `surface-subtle` | Secondary panels, table headers, muted blocks | `<TODO: e.g. #F8FAFC / --muted>` |
| `border` | Hairline dividers and input borders | `<TODO: e.g. #E2E8F0 / --border>` |
| `text-primary` | Headings and primary body copy | `<TODO: e.g. #0F172A / --foreground>` |
| `text-muted` | Captions, metadata, secondary labels | `<TODO: e.g. #64748B / --muted-foreground>` |
| `accent` | Single primary CTA and active focus indicators | `<TODO: e.g. #2563EB / --primary>` |
| `accent-foreground` | High-contrast text on `accent` surfaces | `<TODO: e.g. #FFFFFF / --primary-foreground>` |
| `destructive` | Delete actions and validation/error states | `<TODO: e.g. #DC2626 / --destructive>` |
| `success` | Confirmation badges and positive toast feedback | `<TODO: e.g. #16A34A / --success>` |
| `warning` | Non-blocking alerts and pending indicators | `<TODO: e.g. #D97706 / --warning>` |

## Typography & Spatial Scale
- **Primary Font:** `<TODO: e.g. Inter / system-ui>`
- **Monospace Font:** `<TODO: e.g. JetBrains Mono / monospace>`
- **Spacing Rhythm:** Strict `4px` / `8px` multiples (`4, 8, 12, 16, 24, 32, 48, 64`).
- **Border Radius:** `<TODO: e.g. 6px inputs/buttons, 8px modals/containers>`

## Reusable UI Component Inventory
*(Update this table whenever a reusable primitive is created or detected in the UI path)*

| Component | Import Path | Variants / Notes |
| :--- | :--- | :--- |
| `<TODO: Button>` | `<TODO: @ui/button>` | `primary`, `secondary`, `ghost`, `destructive` |
| `<TODO: Input>` | `<TODO: @ui/input>` | Supports label, helper text, and inline error state |
| `<TODO: Modal / Dialog>` | `<TODO: @ui/dialog>` | Focus-trapped, Escape-dismissible |

## State Transition Rules
- **When `GREENFIELD`:** `product-ux` defines the initial tokens above in the first UI task and updates **Status** to `ACTIVE`.
- **When `ACTIVE`:** Reuse listed primitives strictly; propose a new primitive only if no existing component fits without forced overrides.