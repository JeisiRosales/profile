# Domain Glossary & Business Invariants

> Lazy-loaded business context for `product-ux`, `architect`, `backend`, `frontend`, and `reviewer`. Keep core domain terms and legal/commercial concepts in the project's domain language while mapping them to English code identifiers.

## Product Scope & Actors
- **Core Purpose:** `<TODO: 1–2 sentences explaining the problem solved and target market>`
- **Primary Locale / Currency:** `<TODO: e.g. es-VE / USD & VES | en-US / USD>`

| Actor / Role | Description | Primary Capabilities |
| :--- | :--- | :--- |
| `<TODO: Admin>` | `<TODO: Organization owner or system manager>` | `<TODO: Manages settings, billing, and team members>` |
| `<TODO: Operator / Member>` | `<TODO: Day-to-day operational user>` | `<TODO: Creates and processes core domain records>` |

## Ubiquitous Language (Domain Glossary)
*(Map real-world business terminology to exact code/schema identifiers so naming stays consistent across UI, API, and DB)*

| Domain Term | Code Identifier | Definition & Boundaries |
| :--- | :--- | :--- |
| `<TODO: e.g. Comprobante / Invoice>` | `Invoice` | `<TODO: Official billing document issued once a payment is confirmed; immutable after issuance>` |
| `<TODO: e.g. Suscripción / Plan>` | `Subscription` | `<TODO: Recurring billing cycle tied to an organization workspace>` |

## Business Invariants (Never Violate)
*(Hard domain rules that must be enforced in Domain/Application layers regardless of UI or API caller)*

- **Ownership & Tenant Isolation:** `<TODO: e.g. Every record belongs to a single workspace/organization; cross-tenant reads or writes are strictly forbidden>`
- **Financial / Numeric Precision:** `<TODO: e.g. Store monetary amounts as integer minor units (cents) or fixed-precision decimals; never use floating-point math>`
- **Immutability Rules:** `<TODO: e.g. Finalized/paid records cannot be edited in place; adjustments require a credit note or reversal entry>`

## Entity Lifecycles & State Transitions
*(Document valid status flows to prevent illegal state jumps)*

- **`<TODO: Order / Request>`:** `draft` -> `pending` -> `approved` -> `completed` *(terminal)* | `cancelled` *(terminal from `draft` or `pending` only)*
- **`<TODO: Payment>`:** `unpaid` -> `processing` -> `settled` | `failed`

## Regional & Regulatory Constraints
- `<TODO: e.g. Tax ID validation rules, invoice numbering sequences, timezone handling (UTC storage, local display)>`