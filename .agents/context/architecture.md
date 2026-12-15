# System Architecture & Layer Boundaries

> Source of truth for module boundaries, dependency direction, and architectural decisions. Loaded by `architect`, `backend`, `frontend`, and `reviewer` when adding modules or auditing layer integrity.

## Architectural Pattern
- **Style:** `<TODO: Hexagonal Modular Monolith | Layered Full-Stack | Event-Driven>`
- **Core Dependency Rule:** Dependencies point strictly **inward**. Core domain logic must never import HTTP frameworks, ORMs, UI libraries, or external SDKs.

## Layer Boundaries
*(Physical paths are resolved from `.agents/context/stack.md`)*

| Layer | Responsibility | Allowed Imports | Forbidden Imports |
| :--- | :--- | :--- | :--- |
| **Domain** | Entities, value objects, domain rules, domain errors | Standard library only | Frameworks, DB/ORM, HTTP, other modules' internals |
| **Application (Use Cases)** | Orchestrates domain objects and ports to fulfill user actions | Domain, Port interfaces | Concrete adapters, HTTP request/response objects |
| **Ports (Interfaces)** | Contracts for persistence, external services, and inbound actions | Domain types | Concrete DB clients, third-party SDK types |
| **Inbound Adapters** | HTTP controllers, route handlers, CLI, cron/queue consumers | Application use cases, validation schemas | Direct DB/ORM queries |
| **Outbound Adapters** | Repositories (ORM/SQL), payment/email/storage clients | Ports, Domain types, external SDKs | Inbound controllers, UI state |

## Module / Bounded Context Map
*(Update whenever `architect` introduces a new domain module)*

| Module | Core Responsibility | Public Interface / Port |
| :--- | :--- | :--- |
| `<TODO: auth>` | Identity, sessions, role permissions | `<TODO: AuthPort / session middleware>` |
| `<TODO: users>` | User profiles and account settings | `<TODO: UserQueryPort>` |

## Cross-Module & Boundary Rules
- **Inter-module communication:** Modules interact exclusively through exported use cases, query ports, or domain events—never by importing another module's internal repository or DB tables directly.
- **Validation at trust boundaries:** Validate and parse all external inputs (HTTP bodies, query params, webhooks, env vars) inside inbound adapters before passing typed data to use cases.
- **Pragmatic layering (`ponytail`):** Avoid empty pass-through interfaces or duplicate DTOs when a module has a single obvious implementation and no external contract boundary.

## Architecture Decision Records (ADRs)
*(Store detailed decision files in `.agents/context/decisions/ADR-NNN-<slug>.md`)*

| ID | Decision | Status | Date |
| :--- | :--- | :--- | :--- |
| `ADR-001` | `<TODO: Initial architecture & stack baseline>` | `Accepted` | `<YYYY-MM-DD>` |