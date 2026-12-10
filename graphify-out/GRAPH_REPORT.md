# Graph Report - profile  (2026-12-10)

## Corpus Check
- 89 files · ~29,471 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .env 2, .css 1)

## Summary
- 510 nodes · 676 edges · 53 communities (45 shown, 8 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `590d233f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ProjectSection.tsx
- react
- package.json
- sprite-engine.tsx
- ContactForm.tsx
- compilerOptions
- TrustSection.tsx
- Project Agent Router
- Project Agent Router
- Architect — Contracts, Schema & Module Boundaries
- Orchestrator — Triage, Routing & Quality Control
- Product & UX — Requirements, User Flows & Interface Specification
- Reviewer — Final Audit, Governance & Context Sync
- System Architecture & Layer Boundaries
- Code, API & Git Conventions
- Design System & Visual State
- Architect — Contracts, Schema & Module Boundaries
- Backend — Domain Logic, APIs & Persistence
- Frontend — UI Components, Views & Client State
- QA — Integration, E2E & Regression Verification
- Security — Continuous AppSec, Dependency & Config Auditor
- System Architecture & Layer Boundaries
- Code, API & Git Conventions
- Design System & Visual State
- Domain Glossary & Business Invariants
- Task: <Short Descriptive Title>
- Tech Stack & Path Map
- UX Principles & Quality Bar
- Unslop — Diff Hygiene & Slop Removal
- Tech Stack & Path Map
- Technical Changelog
- Database Schema & Persistence Rules
- Ponytail
- Bootstrap Context
- Technical Changelog
- Database Schema & Persistence Rules
- Portfolio Profesional - Jeisi Rosales
- install.sh
- sync-adapters.sh
- templates/CLAUDE.md
- CLAUDE.md
- postcss.config.mjs
- Orchestrator — Triage, Routing & Quality Control
- Product & UX — Requirements, User Flows & Interface Specification
- Reviewer — Final Audit, Governance & Context Sync
- Backend — Domain Logic, APIs & Persistence
- Frontend — UI Components, Views & Client State
- QA — Integration, E2E & Regression Verification
- Security — Continuous AppSec, Dependency & Config Auditor
- Modular README Generator
- uninstall.sh
- update.sh
- express-log.md

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `react` - 15 edges
3. `Container()` - 13 edges
4. `framer-motion` - 12 edges
5. `next` - 11 edges
6. `ProjectsSection()` - 10 edges
7. `SvgMascot()` - 10 edges
8. `SmartLink()` - 10 edges
9. `Project Agent Router` - 9 edges
10. `Project Agent Router` - 9 edges

## Surprising Connections (you probably didn't know these)
- `Ubiquitous Language` --references--> `Client`  [INFERRED]
  .agents/context/domain.md → src/data/client.data.ts
- `Ubiquitous Language` --references--> `ContactFormValues`  [INFERRED]
  .agents/context/domain.md → src/features/home/components/ContactSection/schemas/contact.schema.ts
- `Ubiquitous Language` --references--> `TechKey`  [INFERRED]
  .agents/context/domain.md → src/data/tech.data.ts
- `Ubiquitous Language` --references--> `InfraCategory`  [INFERRED]
  .agents/context/domain.md → src/features/projects/data/infra.data.ts
- `Ubiquitous Language` --references--> `Project`  [INFERRED]
  .agents/context/domain.md → src/features/projects/data/projects.data.ts

## Import Cycles
- None detected.

## Communities (53 total, 8 thin omitted)

### Community 0 - "ProjectSection.tsx"
Cohesion: 0.10
Nodes (28): Business Invariants, Domain Glossary & Business Invariants, Entity Lifecycles & State Transitions, Product Scope & Actors, Regional & Regulatory Constraints, Ubiquitous Language, @iconify/react, TechBadge() (+20 more)

### Community 1 - "react"
Cohesion: 0.09
Nodes (24): nextConfig, next, jetbrainsMono, metadata, RootLayout(), syne, Home(), Footer() (+16 more)

### Community 2 - "package.json"
Cohesion: 0.07
Nodes (33): eslintConfig, devDependencies, eslint@^9, eslint-config-next@16.3.4, @opennextjs/cloudflare@^1.20.6, tailwindcss@^4, @tailwindcss/postcss@^4, @types/node@^20 (+25 more)

### Community 3 - "sprite-engine.tsx"
Cohesion: 0.08
Nodes (33): drawing(), face(), laptop(), legs(), normalize(), OUTFIT_COLORS, partsFromSeed(), path() (+25 more)

### Community 4 - "ContactForm.tsx"
Cohesion: 0.10
Nodes (23): dependencies, framer-motion@^13.2.0, @hookform/resolvers@^5.9.1, @iconify/react@^6.0.2, @iconify-react/pixel@^1.0.3, next@16.3.4, react@19.2.8, react-dom@19.2.8 (+15 more)

### Community 5 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 6 - "TrustSection.tsx"
Cohesion: 0.14
Nodes (20): framer-motion, react, NotFound(), Container(), CLIENTS, DecryptedText(), Service, ServiceCard() (+12 more)

### Community 7 - "Project Agent Router"
Cohesion: 0.20
Nodes (9): Agent Roster (`.agents/kit/agents/`), Context & Exploration Protocol, Execution Lanes, How to Invoke (Subagent Entrypoints), Language Rules, Mandatory Guardrails, Mandatory Human Execution Gate (Zero Unapproved Side Effects), Project Agent Router (+1 more)

### Community 8 - "Project Agent Router"
Cohesion: 0.20
Nodes (9): Agent Roster (`.agents/kit/agents/`), Context & Exploration Protocol, Execution Lanes, How to Invoke (Subagent Entrypoints), Language Rules, Mandatory Guardrails, Mandatory Human Execution Gate (Zero Unapproved Side Effects), Project Agent Router (+1 more)

### Community 9 - "Architect — Contracts, Schema & Module Boundaries"
Cohesion: 0.22
Nodes (8): 1. Context & Impact Discovery, 2. Deliverables, 3. Human Gate 2 & Handoff, A. `api-contract.md` (Required), Architect — Contracts, Schema & Module Boundaries, B. Architecture Decision Record (Conditional), C. Context Sync, Mandatory Guardrails

### Community 10 - "Orchestrator — Triage, Routing & Quality Control"
Cohesion: 0.25
Nodes (7): 1. Greenfield Bootstrap Protocol, 2. Task Triage (3 Execution Lanes), 3. Lazy Context & Delegation Rules, 4. Human Gates & Handoff Validation, 5. Session Resume & Circuit Breaker, Mandatory Guardrails, Orchestrator — Triage, Routing & Quality Control

### Community 11 - "Product & UX — Requirements, User Flows & Interface Specification"
Cohesion: 0.25
Nodes (7): 1. Context Discovery & Design System Alignment, 2. Deliverables, 3. Human Gate 1 & Handoff, A. `stories.md` (Required), B. `ui-spec.md` (Required for Any User-Facing Change), Mandatory Guardrails, Product & UX — Requirements, User Flows & Interface Specification

### Community 12 - "Reviewer — Final Audit, Governance & Context Sync"
Cohesion: 0.25
Nodes (7): 1. Audit Scope & Context Discovery, 2. 5-Point Diff & Architecture Audit, 3. Deliverable (`review.md`), 4. Post-Approval Context & Changelog Sync (Only on `APPROVED`), 5. Handoff / Sign-Off (`<= 15 lines` hard cap), Mandatory Guardrails, Reviewer — Final Audit, Governance & Context Sync

### Community 13 - "System Architecture & Layer Boundaries"
Cohesion: 0.29
Nodes (6): Architectural Pattern, Architecture Decision Records (ADRs), Cross-Module & Boundary Rules, Layer Boundaries, Module / Bounded Context Map, System Architecture & Layer Boundaries

### Community 14 - "Code, API & Git Conventions"
Cohesion: 0.29
Nodes (6): API & Data Contracts, Code, API & Git Conventions, File & Identifier Naming, Git & Commit Standards, Testing Conventions, Validation & Error Handling

### Community 15 - "Design System & Visual State"
Cohesion: 0.29
Nodes (6): Design System & Visual State, Reusable UI Component Inventory, Semantic Color Tokens, State Transition Rules, Typography & Spatial Scale, Visual State

### Community 16 - "Architect — Contracts, Schema & Module Boundaries"
Cohesion: 0.22
Nodes (8): 1. Context & Impact Discovery, 2. Deliverables, 3. Human Gate 2 & Handoff, A. `api-contract.md` (Required), Architect — Contracts, Schema & Module Boundaries, B. Architecture Decision Record (Conditional), C. Context Sync, Mandatory Guardrails

### Community 17 - "Backend — Domain Logic, APIs & Persistence"
Cohesion: 0.29
Nodes (6): 1. Context Discovery & Operating Modes, 2. Implementation Standards, 3. Pre-Handoff Gate (`unslop` & Deterministic Checks), 4. Handoff Output, Backend — Domain Logic, APIs & Persistence, Mandatory Guardrails

### Community 18 - "Frontend — UI Components, Views & Client State"
Cohesion: 0.29
Nodes (6): 1. Context Discovery & Dual Operating Modes, 2. Implementation Standards, 3. Pre-Handoff Gate (`unslop` & Deterministic Checks), 4. Handoff Output, Frontend — UI Components, Views & Client State, Mandatory Guardrails

### Community 19 - "QA — Integration, E2E & Regression Verification"
Cohesion: 0.29
Nodes (6): 1. Context & Specification Discovery, 2. Verification Protocol, 3. Deliverable (`qa-report.md`), 4. Handoff Routing (`<= 15 lines` hard cap), Mandatory Guardrails, QA — Integration, E2E & Regression Verification

### Community 20 - "Security — Continuous AppSec, Dependency & Config Auditor"
Cohesion: 0.29
Nodes (6): 1. Context & Diff Discovery, 2. 6-Point Security Audit Protocol, 3. Deliverable (`security-report.md`), 4. Handoff Routing (`<= 15 lines` hard cap), Mandatory Guardrails, Security — Continuous AppSec, Dependency & Config Auditor

### Community 21 - "System Architecture & Layer Boundaries"
Cohesion: 0.29
Nodes (6): Architectural Pattern, Architecture Decision Records (ADRs), Cross-Module & Boundary Rules, Layer Boundaries, Module / Bounded Context Map, System Architecture & Layer Boundaries

### Community 22 - "Code, API & Git Conventions"
Cohesion: 0.29
Nodes (6): API & Data Contracts, Code, API & Git Conventions, File & Identifier Naming, Git & Commit Standards, Testing Conventions, Validation & Error Handling

### Community 23 - "Design System & Visual State"
Cohesion: 0.29
Nodes (6): Design System & Visual State, Reusable UI Component Inventory, Semantic Color Tokens, State Transition Rules, Typography & Spatial Scale, Visual State

### Community 24 - "Domain Glossary & Business Invariants"
Cohesion: 0.29
Nodes (6): Business Invariants (Never Violate), Domain Glossary & Business Invariants, Entity Lifecycles & State Transitions, Product Scope & Actors, Regional & Regulatory Constraints, Ubiquitous Language (Domain Glossary)

### Community 25 - "Task: <Short Descriptive Title>"
Cohesion: 0.29
Nodes (6): Active Artifacts, Execution Checklist, Handoff: `<from-agent>` -> `<to-agent>`, Handoff Log, Objective & Scope, Task: <Short Descriptive Title>

### Community 26 - "Tech Stack & Path Map"
Cohesion: 0.33
Nodes (5): Core Technologies, Dynamic Project Paths, Key Installed Libraries, Path Aliases, Tech Stack & Path Map

### Community 27 - "UX Principles & Quality Bar"
Cohesion: 0.33
Nodes (5): 1. Forbidden Anti-Patterns (Never Do), 2. Visual & Spatial Laws, 3. Interaction & State Completeness, 4. Binary Audit Gate (`Pass / Fail`), UX Principles & Quality Bar

### Community 28 - "Unslop — Diff Hygiene & Slop Removal"
Cohesion: 0.33
Nodes (5): 1. Scope & Diff Discovery, 2. 5-Point Diff Audit, 3. Verification Gate, 4. Handoff Note, Unslop — Diff Hygiene & Slop Removal

### Community 29 - "Tech Stack & Path Map"
Cohesion: 0.33
Nodes (5): Core Technologies, Dynamic Project Paths, Key Installed Libraries, Path Aliases, Tech Stack & Path Map

### Community 30 - "Technical Changelog"
Cohesion: 0.40
Nodes (4): Format Rules (`reviewer`), Schema & Architecture, Technical Changelog, [Unreleased]

### Community 31 - "Database Schema & Persistence Rules"
Cohesion: 0.40
Nodes (4): Database Schema & Persistence Rules, Domain Schema Map, Engine & Migration Strategy, Schema & Query Conventions

### Community 32 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 33 - "Bootstrap Context"
Cohesion: 0.40
Nodes (4): Bootstrap Context, Completion Report, Discovery Protocol, Guardrails

### Community 34 - "Technical Changelog"
Cohesion: 0.40
Nodes (4): Format Rules (`reviewer`), Schema & Architecture, Technical Changelog, [Unreleased]

### Community 35 - "Database Schema & Persistence Rules"
Cohesion: 0.40
Nodes (4): Database Schema & Persistence Rules, Domain Schema Map, Engine & Migration Strategy, Schema & Query Conventions

### Community 36 - "Portfolio Profesional - Jeisi Rosales"
Cohesion: 0.50
Nodes (3): Estructura del Proyecto, Portfolio Profesional - Jeisi Rosales, Tecnologías Utilizadas

### Community 42 - "Orchestrator — Triage, Routing & Quality Control"
Cohesion: 0.25
Nodes (7): 1. Greenfield Bootstrap Protocol, 2. Task Triage (3 Execution Lanes), 3. Lazy Context & Delegation Rules, 4. Human Gates & Handoff Validation, 5. Session Resume & Circuit Breaker, Mandatory Guardrails, Orchestrator — Triage, Routing & Quality Control

### Community 43 - "Product & UX — Requirements, User Flows & Interface Specification"
Cohesion: 0.25
Nodes (7): 1. Context Discovery & Design System Alignment, 2. Deliverables, 3. Human Gate 1 & Handoff, A. `stories.md` (Required), B. `ui-spec.md` (Required for Any User-Facing Change), Mandatory Guardrails, Product & UX — Requirements, User Flows & Interface Specification

### Community 44 - "Reviewer — Final Audit, Governance & Context Sync"
Cohesion: 0.25
Nodes (7): 1. Audit Scope & Context Discovery, 2. 5-Point Diff & Architecture Audit, 3. Deliverable (`review.md`), 4. Post-Approval Context & Changelog Sync (Only on `APPROVED`), 5. Handoff / Sign-Off (`<= 15 lines` hard cap), Mandatory Guardrails, Reviewer — Final Audit, Governance & Context Sync

### Community 45 - "Backend — Domain Logic, APIs & Persistence"
Cohesion: 0.29
Nodes (6): 1. Context Discovery & Operating Modes, 2. Implementation Standards, 3. Pre-Handoff Gate (`unslop` & Deterministic Checks), 4. Handoff Output, Backend — Domain Logic, APIs & Persistence, Mandatory Guardrails

### Community 46 - "Frontend — UI Components, Views & Client State"
Cohesion: 0.29
Nodes (6): 1. Context Discovery & Dual Operating Modes, 2. Implementation Standards, 3. Pre-Handoff Gate (`unslop` & Deterministic Checks), 4. Handoff Output, Frontend — UI Components, Views & Client State, Mandatory Guardrails

### Community 47 - "QA — Integration, E2E & Regression Verification"
Cohesion: 0.29
Nodes (6): 1. Context & Specification Discovery, 2. Verification Protocol, 3. Deliverable (`qa-report.md`), 4. Handoff Routing (`<= 15 lines` hard cap), Mandatory Guardrails, QA — Integration, E2E & Regression Verification

### Community 48 - "Security — Continuous AppSec, Dependency & Config Auditor"
Cohesion: 0.29
Nodes (6): 1. Context & Diff Discovery, 2. 6-Point Security Audit Protocol, 3. Deliverable (`security-report.md`), 4. Handoff Routing (`<= 15 lines` hard cap), Mandatory Guardrails, Security — Continuous AppSec, Dependency & Config Auditor

### Community 49 - "Modular README Generator"
Cohesion: 0.40
Nodes (4): 1. Context Discovery (Read Only What Applies), 2. Dynamic Section Selection (What to Include vs. Omit), 3. Strict Writing Rules, Modular README Generator

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `TrustSection.tsx` to `ProjectSection.tsx`, `react`, `package.json`, `sprite-engine.tsx`, `ContactForm.tsx`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `ProjectSection.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09581646423751687 - nodes in this community are weakly interconnected._
- **Why does `framer-motion` connect `TrustSection.tsx` to `ProjectSection.tsx`, `package.json`, `sprite-engine.tsx`, `ContactForm.tsx`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.08668076109936575 - nodes in this community are weakly interconnected._
- **Why does `next` connect `react` to `package.json`, `ContactForm.tsx`, `TrustSection.tsx`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.07301587301587302 - nodes in this community are weakly interconnected._
- **Should `sprite-engine.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07936507936507936 - nodes in this community are weakly interconnected._