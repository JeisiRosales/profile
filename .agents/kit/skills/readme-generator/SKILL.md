---
name: readme-generator
description: Generates or updates modular, accurate README.md files at the repository root or inside specific sub-packages (e.g., /backend, /frontend) based on real codebase artifacts.
---

# Modular README Generator

Generate or update a clean, factual `README.md` for the requested target directory (defaults to repository root `./README.md`, or a specific workspace like `backend/README.md` or `frontend/README.md`).

## 1. Context Discovery (Read Only What Applies)
Inspect the target directory and available project context:
- `graphify-out/GRAPH_REPORT.md` (if present) for module dependencies and entry points.
- `.agents/context/stack.md`, `architecture.md`, `domain.md`, `database.md`, and `conventions.md` (if present).
- Manifest and config files in the target scope (`package.json`, `pyproject.toml`, `requirements.txt`, `go.mod`, `.env.example`, `wrangler.toml`, `Dockerfile`, `docker-compose.yml`).

## 2. Dynamic Section Selection (What to Include vs. Omit)
Assemble the `README.md` using **only** the sections relevant to the target scope:

1. **Title & Overview (Always):** Project/module name and 2–3 direct sentences explaining what it does and its role in the system.
2. **Tech Stack (Always):** Concise bullet list of verified languages, frameworks, runtimes, and core libraries.
3. **Architecture & Directory Structure (Always):** Compact folder tree of the target scope and a brief explanation of data/module flow.
4. **Prerequisites & Environment Variables (Include if `.env*` or runtime constraints exist):** Required tool versions and a Markdown table of env vars (`Variable`, `Required`, `Description`) extracted from `.env.example` or config schemas. Never include real secrets.
5. **Local Setup & Scripts (Always):** Exact commands to install dependencies, run migrations/seeds (if DB exists), start dev server, build, lint, and run tests.
6. **API Endpoints / Core Flows (Include if Backend/Full-stack):** Summary table or list of main routes/webhooks/use cases; omit for pure UI libraries or static frontends.
7. **Deployment (Include if deploy configs/scripts exist):** Exact build/deploy commands and target platform (e.g., Cloudflare Workers, Vercel, Render, Docker).

## 3. Strict Writing Rules
- **Zero Hallucination:** Every command, script name, file path, and env var must exist in the codebase. Omit sections rather than guessing.
- **No Fluff:** Avoid marketing adjectives, badges spam, or generic boilerplate ("Welcome to...").
- **Language Match:** Write in the primary language of the existing project documentation (or the user's prompt language if creating from scratch).
- **Preserve Custom Notes:** If updating an existing `README.md`, preserve valid manual notes (such as licensing or specific team warnings) unless contradicted by the codebase.