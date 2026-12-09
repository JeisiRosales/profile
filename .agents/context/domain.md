# Domain Glossary & Business Invariants

## Product Scope & Actors
- **Core Purpose:** Present Jeisi Rosales as a full-stack software developer and convert B2B prospects into project inquiries for custom web, e-commerce, and digital product work.
- **Primary Locale / Currency:** `es-VE`; project pricing and currency are not stored in this repository.

| Actor / Role | Description | Primary Capabilities |
| :--- | :--- | :--- |
| `Visitor / Prospect` | A visitor evaluating services and portfolio work | Browses projects, reads trust indicators, submits a contact request |
| `Portfolio Owner` | Jeisi Rosales, the professional and service provider | Maintains static portfolio content and receives contact leads |

## Ubiquitous Language

| Domain Term | Code Identifier | Definition & Boundaries |
| :--- | :--- | :--- |
| `Proyecto / Project` | `Project` | Portfolio work item with category, stack, highlights, deployment date, and optional live/repository links |
| `Cliente / Client` | `Client` | Person or organization associated with a testimonial or project |
| `Lead / Contact Request` | `ContactFormValues` | Validated inquiry containing name, email, and message |
| `Stack & Infra` | `TechKey` / `InfraCategory` | Technology metadata and infrastructure capability grouping |

## Business Invariants
- Contact name must contain at least 2 characters.
- Contact email must be a valid email address.
- Contact message must contain at least 10 characters.
- Contact input must be revalidated server-side before an email is sent.
- Project and client records are static source-of-truth data; deployment and repository links must not be invented.

## Entity Lifecycles & State Transitions
- Contact request: `form_idle` -> `submitting` -> `success` or `error`.
- Project filtering: active category is selected locally; `Custom` is the initial view.

## Regional & Regulatory Constraints
- Portfolio copy and metadata are in Spanish and target Venezuela (`es-VE`).
- No privacy, consent, tax, or data-retention requirements are defined in code.
