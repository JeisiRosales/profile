# Database Schema & Persistence Rules

> Lazy-loaded context for schema design, queries, and migrations. Physical schema and migration paths are resolved from `.agents/context/stack.md`.

## Engine & Migration Strategy
- **Database Engine:** `<TODO: PostgreSQL 16 | SQLite | MySQL 8>`
- **ORM / Query Builder:** `<TODO: Drizzle ORM | Prisma | SQLAlchemy | raw SQL>`
- **Migration Command:** `<TODO: pnpm db:generate && pnpm db:migrate | supabase db diff | alembic revision | flyway migrate>`
- **Migration Policy:** Every schema change must ship with a tested migration file. Never edit already-applied production migrations; create a new forward migration instead.

## Domain Schema Map
*(Update this index whenever `architect` or `backend` adds or alters tables. Read the actual schema files in the DB path before writing queries.)*

| Domain / Module | Tables | Key Relationships & Constraints |
| :--- | :--- | :--- |
| `<TODO: auth>` | `users`, `sessions` | `users.email` unique; `sessions.user_id` -> `users.id` (`ON DELETE CASCADE`) |
| `<TODO: core>` | `<TODO: table_a, table_b>` | `<TODO: foreign keys, unique composite indexes>` |

## Schema & Query Conventions
- **Primary Keys:** `<TODO: UUIDv7 | CUID2 | BigInt identity>`
- **Timestamps:** Include `created_at` and `updated_at` (UTC timestamp) on all mutable tables.
- **Deletion Strategy:** `<TODO: Hard delete with explicit cascade rules | Soft delete via deleted_at>`
- **Naming:** `snake_case` plural for table names (`order_items`), `snake_case` singular for columns (`created_at`, `user_id`).
- **Indexing:** Index every foreign key and any column used in frequent `WHERE`, `JOIN`, or `ORDER BY` clauses.
- **Module Isolation:** Modules must query only their own owned tables; cross-module data access goes through exported application query ports.
- **Row-Level Security (Supabase/Postgres):** Define explicit RLS policies whenever tables are exposed to client SDKs.