# Graph Report - profile  (2026-12-15)

## Corpus Check
- 101 files · ~39,432 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 4, .env 2, .jsonc 1)

## Summary
- 613 nodes · 735 edges · 66 communities (59 shown, 7 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5e6c46b6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- package.json
- sprite-engine.tsx
- projects.data.ts
- compilerOptions
- TrustSection.tsx
- Project Agent Router
- AGENTS-KIT
- Project Agent Router
- submitContact.action.ts
- Architect — Contracts, Schema & Module Boundaries
- Security — Continuous AppSec, Dependency & Config Auditor
- Architect — Contracts, Schema & Module Boundaries
- Security — Continuous AppSec, Dependency & Config Auditor
- Backend — Domain Logic, APIs & Persistence
- Frontend — UI Components, Views & Client State
- Orchestrator — Triage, Routing & Quality Control
- Product & UX — Requirements, User Flows & Interface Specification
- Reviewer — Final Audit, Story & Product Alignment
- Product Context
- Backend — Domain Logic, APIs & Persistence
- Frontend — UI Components, Views & Client State
- Orchestrator — Triage, Routing & Quality Control
- Product & UX — Requirements, User Flows & Interface Specification
- Reviewer — Final Audit, Story & Product Alignment
- Product Context
- QA — Integration, E2E & Regression Verification
- System Architecture & Layer Boundaries
- Code, API & Git Conventions
- Design System & Visual State
- Domain Glossary & Business Invariants
- QA — Integration, E2E & Regression Verification
- Product Planner — Discovery, Scope & Sprint Breakdown
- System Architecture & Layer Boundaries
- Code, API & Git Conventions
- Design System & Visual State
- Domain Glossary & Business Invariants
- Task: <Short Descriptive Title>
- Product Planner — Discovery, Scope & Sprint Breakdown
- Tech Stack & Path Map
- UX Principles & Quality Bar
- Unslop — Diff Hygiene & Slop Removal
- Tech Stack & Path Map
- UX Principles & Quality Bar
- Unslop — Diff Hygiene & Slop Removal
- Technical Changelog
- Database Schema & Persistence Rules
- Product Roadmap
- Ponytail
- sync-adapters.sh
- Bootstrap Context
- Modular README Generator
- Technical Changelog
- Database Schema & Persistence Rules
- Product Roadmap
- Ponytail
- Bootstrap Context
- Modular README Generator
- Portfolio Profesional - Jeisi Rosales
- uninstall.sh
- Express Daily Log — <YYYY-MM-DD>
- install.sh
- update.sh
- templates/CLAUDE.md
- CLAUDE.md
- postcss.config.mjs

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `react` - 15 edges
3. `next` - 13 edges
4. `Container()` - 11 edges
5. `SvgMascot()` - 10 edges
6. `Project Agent Router` - 9 edges
7. `Project Agent Router` - 9 edges
8. `scripts` - 8 edges
9. `SmartLink()` - 8 edges
10. `ProjectsSection()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `NotFound()` --calls--> `Container()`  [EXTRACTED]
  src/app/not-found.tsx → src/components/ui/Container.tsx
- `Home()` --calls--> `TrustSection()`  [EXTRACTED]
  src/app/page.tsx → src/features/home/components/TrustSection/TrustSection.tsx
- `TrustSection()` --calls--> `Container()`  [EXTRACTED]
  src/features/home/components/TrustSection/TrustSection.tsx → src/components/ui/Container.tsx
- `TechBadgeProps` --references--> `TechKey`  [EXTRACTED]
  src/components/ui/TechBadge.tsx → src/data/tech.data.ts
- `SvgMascot()` --calls--> `Sprite()`  [EXTRACTED]
  src/components/ui/mascot/SvgMascot.tsx → src/components/ui/mascot/sprite-engine.tsx

## Import Cycles
- None detected.

## Communities (66 total, 7 thin omitted)

### Community 0 - "react"
Cohesion: 0.06
Nodes (37): nextConfig, framer-motion, @iconify/react, next, react, jetbrainsMono, metadata, RootLayout() (+29 more)

### Community 1 - "package.json"
Cohesion: 0.05
Nodes (48): eslintConfig, dependencies, framer-motion@^13.2.0, @hookform/resolvers@^5.9.1, @iconify/react@^6.0.2, @iconify-react/pixel@^1.0.3, next@16.3.4, react@19.2.8 (+40 more)

### Community 2 - "sprite-engine.tsx"
Cohesion: 0.09
Nodes (31): drawing(), face(), laptop(), legs(), normalize(), OUTFIT_COLORS, partsFromSeed(), path() (+23 more)

### Community 3 - "projects.data.ts"
Cohesion: 0.09
Nodes (11): TechBadgeProps, TECH_STACK, TechItem, TechKey, INFRA_DATA, InfraCategory, ProjectCardProps, Project (+3 more)

### Community 4 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+11 more)

### Community 5 - "TrustSection.tsx"
Cohesion: 0.25
Nodes (11): Client, CLIENTS, AnimatedCounter(), HorizontalLogoMarquee(), MarqueeItem(), TestimonialGlitch(), TrustSection(), LATEST_PROJECT (+3 more)

### Community 6 - "Project Agent Router"
Cohesion: 0.15
Nodes (12): Agent Roster (`.agents/kit/agents/`), Antigravity, Claude Code / OpenCode / DeepSeek, Context & Exploration Protocol, Execution Lanes, How to Invoke (Subagent Entrypoints), Lane Entrypoints, Language Rules (+4 more)

### Community 7 - "AGENTS-KIT"
Cohesion: 0.15
Nodes (12): Agent Access Scopes and Project Safety, Agent Roles, AGENTS-KIT, Architecture & Directory Structure, Direct Bash Execution, Execution Lanes, Local Setup & Scripts, PowerShell CLI Wrapper (Windows) (+4 more)

### Community 8 - "Project Agent Router"
Cohesion: 0.15
Nodes (12): Agent Roster (`.agents/kit/agents/`), Antigravity, Claude Code / OpenCode / DeepSeek, Context & Exploration Protocol, Execution Lanes, How to Invoke (Subagent Entrypoints), Lane Entrypoints, Language Rules (+4 more)

### Community 9 - "submitContact.action.ts"
Cohesion: 0.21
Nodes (9): resend@^6.28.0, resend, submitContactAction(), onSubmit(), ContactFormValues, contactSchema, mailService, resend (+1 more)

### Community 10 - "Architect — Contracts, Schema & Module Boundaries"
Cohesion: 0.22
Nodes (8): 1. Context & Impact Discovery, 2. Deliverables, 3. Human Gate 2 & Handoff, A. `api-contract.md` (Required), Architect — Contracts, Schema & Module Boundaries, B. Architecture Decision Record (Conditional), C. Context Sync, Mandatory Guardrails

### Community 11 - "Security — Continuous AppSec, Dependency & Config Auditor"
Cohesion: 0.22
Nodes (8): 1. Context & Diff Discovery, 2. 6-Point Security Audit Protocol, 3. Deliverable (`security-report.md`), 4. Handoff Routing (`<= 15 lines` hard cap), Express Mode (do NOT touch `plan.md`), Mandatory Guardrails, Security — Continuous AppSec, Dependency & Config Auditor, Standard / Full Lane

### Community 12 - "Architect — Contracts, Schema & Module Boundaries"
Cohesion: 0.22
Nodes (8): 1. Context & Impact Discovery, 2. Deliverables, 3. Human Gate 2 & Handoff, A. `api-contract.md` (Required), Architect — Contracts, Schema & Module Boundaries, B. Architecture Decision Record (Conditional), C. Context Sync, Mandatory Guardrails

### Community 13 - "Security — Continuous AppSec, Dependency & Config Auditor"
Cohesion: 0.22
Nodes (8): 1. Context & Diff Discovery, 2. 6-Point Security Audit Protocol, 3. Deliverable (`security-report.md`), 4. Handoff Routing (`<= 15 lines` hard cap), Express Mode (do NOT touch `plan.md`), Mandatory Guardrails, Security — Continuous AppSec, Dependency & Config Auditor, Standard / Full Lane

### Community 14 - "Backend — Domain Logic, APIs & Persistence"
Cohesion: 0.25
Nodes (7): 1. Context Discovery & Operating Modes, 2. Implementation Standards, 3. Pre-Handoff Gate (`unslop` & Deterministic Checks), 4. Handoff Output, Backend — Domain Logic, APIs & Persistence, Express Lane Completion Gate (Mandatory), Mandatory Guardrails

### Community 15 - "Frontend — UI Components, Views & Client State"
Cohesion: 0.25
Nodes (7): 1. Context Discovery & Dual Operating Modes, 2. Implementation Standards, 3. Pre-Handoff Gate (`unslop` & Deterministic Checks), 4. Handoff Output, Express Lane Completion Gate (Mandatory), Frontend — UI Components, Views & Client State, Mandatory Guardrails

### Community 16 - "Orchestrator — Triage, Routing & Quality Control"
Cohesion: 0.25
Nodes (7): 1. Greenfield Bootstrap Protocol, 2. Task Triage (3 Execution Lanes), 3. Lazy Context & Delegation Rules, 4. Human Gates & Handoff Validation, 5. Session Resume & Retry Circuit Breaker, Mandatory Guardrails, Orchestrator — Triage, Routing & Quality Control

### Community 17 - "Product & UX — Requirements, User Flows & Interface Specification"
Cohesion: 0.25
Nodes (7): 1. Context Discovery & Design System Alignment, 2. Deliverables, 3. Human Gate 1 & Handoff, A. `stories.md` (Required), B. `ui-spec.md` (Required for Any User-Facing Change), Mandatory Guardrails, Product & UX — Requirements, User Flows & Interface Specification

### Community 18 - "Reviewer — Final Audit, Story & Product Alignment"
Cohesion: 0.25
Nodes (7): 1. Audit Scope & Context Discovery, 2. 5-Point Diff & Architecture Audit, 3. Verdict (returned; the orchestrator persists `review.md`), 4. Post-Approval Sync Handoff (executed by `orchestrator`), 5. Handoff / Sign-Off (`<= 15 lines` hard cap), Mandatory Guardrails, Reviewer — Final Audit, Story & Product Alignment

### Community 19 - "Product Context"
Cohesion: 0.25
Nodes (7): Core Value Proposition, MVP Scope, Non-Goals (Out of Scope), Product Context, Success Criteria, Target Users, Vision & Problem Statement

### Community 20 - "Backend — Domain Logic, APIs & Persistence"
Cohesion: 0.25
Nodes (7): 1. Context Discovery & Operating Modes, 2. Implementation Standards, 3. Pre-Handoff Gate (`unslop` & Deterministic Checks), 4. Handoff Output, Backend — Domain Logic, APIs & Persistence, Express Lane Completion Gate (Mandatory), Mandatory Guardrails

### Community 21 - "Frontend — UI Components, Views & Client State"
Cohesion: 0.25
Nodes (7): 1. Context Discovery & Dual Operating Modes, 2. Implementation Standards, 3. Pre-Handoff Gate (`unslop` & Deterministic Checks), 4. Handoff Output, Express Lane Completion Gate (Mandatory), Frontend — UI Components, Views & Client State, Mandatory Guardrails

### Community 22 - "Orchestrator — Triage, Routing & Quality Control"
Cohesion: 0.25
Nodes (7): 1. Greenfield Bootstrap Protocol, 2. Task Triage (3 Execution Lanes), 3. Lazy Context & Delegation Rules, 4. Human Gates & Handoff Validation, 5. Session Resume & Retry Circuit Breaker, Mandatory Guardrails, Orchestrator — Triage, Routing & Quality Control

### Community 23 - "Product & UX — Requirements, User Flows & Interface Specification"
Cohesion: 0.25
Nodes (7): 1. Context Discovery & Design System Alignment, 2. Deliverables, 3. Human Gate 1 & Handoff, A. `stories.md` (Required), B. `ui-spec.md` (Required for Any User-Facing Change), Mandatory Guardrails, Product & UX — Requirements, User Flows & Interface Specification

### Community 24 - "Reviewer — Final Audit, Story & Product Alignment"
Cohesion: 0.25
Nodes (7): 1. Audit Scope & Context Discovery, 2. 5-Point Diff & Architecture Audit, 3. Verdict (returned; the orchestrator persists `review.md`), 4. Post-Approval Sync Handoff (executed by `orchestrator`), 5. Handoff / Sign-Off (`<= 15 lines` hard cap), Mandatory Guardrails, Reviewer — Final Audit, Story & Product Alignment

### Community 25 - "Product Context"
Cohesion: 0.25
Nodes (7): Core Value Proposition, MVP Scope, Non-Goals (Out of Scope), Product Context, Success Criteria, Target Users, Vision & Problem Statement

### Community 26 - "QA — Integration, E2E & Regression Verification"
Cohesion: 0.29
Nodes (6): 1. Context & Specification Discovery, 2. Verification Protocol, 3. Deliverable (`qa-report.md`), 4. Handoff Routing (`<= 15 lines` hard cap), Mandatory Guardrails, QA — Integration, E2E & Regression Verification

### Community 27 - "System Architecture & Layer Boundaries"
Cohesion: 0.29
Nodes (6): Architectural Pattern, Architecture Decision Records (ADRs), Cross-Module & Boundary Rules, Layer Boundaries, Module / Bounded Context Map, System Architecture & Layer Boundaries

### Community 28 - "Code, API & Git Conventions"
Cohesion: 0.29
Nodes (6): API & Data Contracts, Code, API & Git Conventions, File & Identifier Naming, Git & Commit Standards, Testing Conventions, Validation & Error Handling

### Community 29 - "Design System & Visual State"
Cohesion: 0.29
Nodes (6): Design System & Visual State, Reusable UI Component Inventory, Semantic Color Tokens, State Transition Rules, Typography & Spatial Scale, Visual State

### Community 30 - "Domain Glossary & Business Invariants"
Cohesion: 0.29
Nodes (6): Business Invariants (Never Violate), Domain Glossary & Business Invariants, Entity Lifecycles & State Transitions, Product Scope & Actors, Regional & Regulatory Constraints, Ubiquitous Language (Domain Glossary)

### Community 31 - "QA — Integration, E2E & Regression Verification"
Cohesion: 0.29
Nodes (6): 1. Context & Specification Discovery, 2. Verification Protocol, 3. Deliverable (`qa-report.md`), 4. Handoff Routing (`<= 15 lines` hard cap), Mandatory Guardrails, QA — Integration, E2E & Regression Verification

### Community 32 - "Product Planner — Discovery, Scope & Sprint Breakdown"
Cohesion: 0.29
Nodes (6): 1. Context Check, 2. Discovery Interview (max 5 high-impact questions), 3. Crystallize `.agents/context/product.md`, 4. Break Down Sprints in `.agents/context/roadmap.md`, Guardrails, Product Planner — Discovery, Scope & Sprint Breakdown

### Community 33 - "System Architecture & Layer Boundaries"
Cohesion: 0.29
Nodes (6): Architectural Pattern, Architecture Decision Records (ADRs), Cross-Module & Boundary Rules, Layer Boundaries, Module / Bounded Context Map, System Architecture & Layer Boundaries

### Community 34 - "Code, API & Git Conventions"
Cohesion: 0.29
Nodes (6): API & Data Contracts, Code, API & Git Conventions, File & Identifier Naming, Git & Commit Standards, Testing Conventions, Validation & Error Handling

### Community 35 - "Design System & Visual State"
Cohesion: 0.29
Nodes (6): Design System & Visual State, Reusable UI Component Inventory, Semantic Color Tokens, State Transition Rules, Typography & Spatial Scale, Visual State

### Community 36 - "Domain Glossary & Business Invariants"
Cohesion: 0.29
Nodes (6): Business Invariants (Never Violate), Domain Glossary & Business Invariants, Entity Lifecycles & State Transitions, Product Scope & Actors, Regional & Regulatory Constraints, Ubiquitous Language (Domain Glossary)

### Community 37 - "Task: <Short Descriptive Title>"
Cohesion: 0.29
Nodes (6): Active Artifacts, Execution Checklist, Handoff: `<from-agent>` -> `<to-agent>`, Handoff Log, Objective & Scope, Task: <Short Descriptive Title>

### Community 38 - "Product Planner — Discovery, Scope & Sprint Breakdown"
Cohesion: 0.29
Nodes (6): 1. Context Check, 2. Discovery Interview (max 5 high-impact questions), 3. Crystallize `.agents/context/product.md`, 4. Break Down Sprints in `.agents/context/roadmap.md`, Guardrails, Product Planner — Discovery, Scope & Sprint Breakdown

### Community 39 - "Tech Stack & Path Map"
Cohesion: 0.33
Nodes (5): Core Technologies, Dynamic Project Paths, Key Installed Libraries, Path Aliases, Tech Stack & Path Map

### Community 40 - "UX Principles & Quality Bar"
Cohesion: 0.33
Nodes (5): 1. Forbidden Anti-Patterns (Never Do), 2. Visual & Spatial Laws, 3. Interaction & State Completeness, 4. Binary Audit Gate (`Pass / Fail`), UX Principles & Quality Bar

### Community 41 - "Unslop — Diff Hygiene & Slop Removal"
Cohesion: 0.33
Nodes (5): 1. Scope & Diff Discovery, 2. 5-Point Diff Audit, 3. Verification Gate, 4. Handoff Note, Unslop — Diff Hygiene & Slop Removal

### Community 42 - "Tech Stack & Path Map"
Cohesion: 0.33
Nodes (5): Core Technologies, Dynamic Project Paths, Key Installed Libraries, Path Aliases, Tech Stack & Path Map

### Community 43 - "UX Principles & Quality Bar"
Cohesion: 0.33
Nodes (5): 1. Forbidden Anti-Patterns (Never Do), 2. Visual & Spatial Laws, 3. Interaction & State Completeness, 4. Binary Audit Gate (`Pass / Fail`), UX Principles & Quality Bar

### Community 44 - "Unslop — Diff Hygiene & Slop Removal"
Cohesion: 0.33
Nodes (5): 1. Scope & Diff Discovery, 2. 5-Point Diff Audit, 3. Verification Gate, 4. Handoff Note, Unslop — Diff Hygiene & Slop Removal

### Community 45 - "Technical Changelog"
Cohesion: 0.40
Nodes (4): Format Rules (`reviewer`), Schema & Architecture, Technical Changelog, [Unreleased]

### Community 46 - "Database Schema & Persistence Rules"
Cohesion: 0.40
Nodes (4): Database Schema & Persistence Rules, Domain Schema Map, Engine & Migration Strategy, Schema & Query Conventions

### Community 47 - "Product Roadmap"
Cohesion: 0.40
Nodes (4): Active Sprint, Backlog (Next Sprints), Completed, Product Roadmap

### Community 48 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 49 - "sync-adapters.sh"
Cohesion: 0.70
Nodes (4): discard_antigravity_only_model(), prune_empty_adapter_dirs(), resolve_antigravity_model(), sync-adapters.sh script

### Community 50 - "Bootstrap Context"
Cohesion: 0.40
Nodes (4): Bootstrap Context, Completion Report, Discovery Protocol, Guardrails

### Community 51 - "Modular README Generator"
Cohesion: 0.40
Nodes (4): 1. Context Discovery (Read Only What Applies), 2. Dynamic Section Selection (What to Include vs. Omit), 3. Strict Writing Rules, Modular README Generator

### Community 52 - "Technical Changelog"
Cohesion: 0.40
Nodes (4): Format Rules (`reviewer`), Schema & Architecture, Technical Changelog, [Unreleased]

### Community 53 - "Database Schema & Persistence Rules"
Cohesion: 0.40
Nodes (4): Database Schema & Persistence Rules, Domain Schema Map, Engine & Migration Strategy, Schema & Query Conventions

### Community 54 - "Product Roadmap"
Cohesion: 0.40
Nodes (4): Active Sprint, Backlog (Next Sprints), Completed, Product Roadmap

### Community 55 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 56 - "Bootstrap Context"
Cohesion: 0.40
Nodes (4): Bootstrap Context, Completion Report, Discovery Protocol, Guardrails

### Community 57 - "Modular README Generator"
Cohesion: 0.40
Nodes (4): 1. Context Discovery (Read Only What Applies), 2. Dynamic Section Selection (What to Include vs. Omit), 3. Strict Writing Rules, Modular README Generator

### Community 58 - "Portfolio Profesional - Jeisi Rosales"
Cohesion: 0.50
Nodes (3): Estructura del Proyecto, Portfolio Profesional - Jeisi Rosales, Tecnologías Utilizadas

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `package.json`, `sprite-engine.tsx`, `TrustSection.tsx`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.06025039123630673 - nodes in this community are weakly interconnected._
- **Why does `next` connect `react` to `package.json`, `projects.data.ts`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05176470588235294 - nodes in this community are weakly interconnected._
- **Should `sprite-engine.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08712121212121213 - nodes in this community are weakly interconnected._
- **Should `projects.data.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09333333333333334 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._