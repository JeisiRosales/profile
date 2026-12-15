# Domain Glossary & Business Invariants

> Lazy-loaded business context. Domain terms stay in the project's language (Spanish); code identifiers in English.

## Product Scope & Actors
- **Core Purpose:** Personal portfolio of Jeisi Rosales, Full-Stack developer (Nueva Esparta, Venezuela), showcasing completed projects and capturing contact leads. (Inferred from `layout.tsx` metadata and `Footer.tsx`; confirm.)
- **Primary Locale / Currency:** Bilingual UI (`es` / `en`) with canonical Spanish (`es`) fallback (`jr_locale` cookie + `Accept-Language` auto-detection); owner-bound lead notifications remain in Spanish. Currency: `<TODO: needs human input>`

| Actor / Role | Description | Primary Capabilities |
| :--- | :--- | :--- |
| Visitor / prospective client | Anonymous site visitor | Browse sections and projects, submit the contact form |
| Owner | Site author | Receives leads by email (no admin UI) |

## Ubiquitous Language (Domain Glossary)

| Domain Term | Code Identifier | Definition & Boundaries |
| :--- | :--- | :--- |
| Proyecto | `Project` (`projects.data.ts`) | Portfolio entry: id, slug, title, category, stack, highlights, images, dates, URLs, optional `story` |
| Historia (Reto / Satisfacción / Aprendizajes) | `ProjectStory` | `challenge`, `satisfaction`, `lessonsLearned` |
| Contacto / Lead | `ContactFormValues` | `name`, `email`, `message` submitted from the contact form |

## Business Invariants (Never Violate)
- **Contact input:** `name` ≥ 2 chars, valid `email`, `message` ≥ 10 chars (`contact.schema.ts`, emitting locale-agnostic validation keys); validated on client and again in the Server Action.
- **Owner lead notification:** Inbound contact email notifications (`[NUEVO LEAD]`) remain in Spanish regardless of active UI locale.
- **Secrets:** `RESEND_API_KEY` is read from env on the server only.
- **Project live link:** `ProjectCard` hides the live URL for `id === "jeisi-rosales-portfolio"`.

## Entity Lifecycles & State Transitions
None observed.

## Regional & Regulatory Constraints
`<TODO: needs human input>`
