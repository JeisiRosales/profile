# System Architecture & Layer Boundaries

> Source of truth for module boundaries, dependency direction, and architectural decisions.

## Architectural Pattern
- **Style:** Feature-oriented Next.js application with shared UI and static data modules
- **Core Dependency Rule:** App routes compose feature components; feature components use shared UI, static data, hooks, schemas, and infrastructure services.

## Layer Boundaries

| Layer | Responsibility | Allowed Imports | Forbidden Imports |
| :--- | :--- | :--- | :--- |
| **App Routes** | Metadata, layout, route composition, robots and sitemap | Shared components and feature components | Direct infrastructure SDK setup in route modules |
| **Feature Modules** | Home sections, project views, feature data, contact workflow | Shared UI, data, hooks, schemas, services | Cross-feature internal coupling |
| **Shared Components** | Reusable layout and UI primitives | React and Next.js primitives | Feature-specific business data |
| **Inbound Adapter** | Server Action validates contact input and invokes mail | Zod schema and mail service | UI components |
| **Outbound Adapter** | Resend email provider | Environment variable and Resend SDK | Feature components or UI state |

## Module / Bounded Context Map

| Module | Core Responsibility | Public Interface / Port |
| :--- | :--- | :--- |
| `home` | Overview, services, trust, about, and contact sections | `src/features/home/components/` |
| `projects` | Project filtering, cards, stack and infrastructure views | `src/features/projects/components/` and project data |
| `shared UI` | Cross-feature layout and visual primitives | `src/components/` |
| `shared data` | Navigation, social links, clients, and technology metadata | `src/data/` |

## Cross-Module & Boundary Rules
- Import feature components and static data through stable feature paths; avoid importing another feature's internal helpers.
- Revalidate Server Action input with Zod before invoking infrastructure.
- Keep implementations direct unless reuse or an external boundary requires abstraction.

## Architecture Decision Records (ADRs)

| ID | Decision | Status | Date |
| :--- | :--- | :--- | :--- |
| `ADR-001` | Feature-oriented Next.js App Router structure | `Accepted` | `<TODO: needs human input>` |
