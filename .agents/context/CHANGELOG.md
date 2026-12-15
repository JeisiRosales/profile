# Technical Changelog

> Maintained automatically by `reviewer` upon approving Standard/Full tasks or significant PRs. Records architectural shifts, schema migrations, new modules, and breaking fixes.

## Format Rules (`reviewer`)
- Append new bullet entries under the existing `## [Unreleased]` heading (do not duplicate the heading).
- Reference the task folder (`.agents/work/<YYYY-MM-DD>/<slug>/`) or ADR ID when applicable.
- Group bullets strictly under: **Added**, **Changed**, **Fixed**, **Removed**, or **Schema & Architecture**.
- Keep each bullet to one line focused on system impact rather than file-by-file diffs.

## [Unreleased]

### Added
- Bilingual `es` / `en` internationalization via zero-dependency `src/i18n/` dictionaries, Edge SSR `jr_locale` cookie / `Accept-Language` resolution, and unified `NavBar` `ES / EN` switcher (`.agents/work/2026-12-15/i18n-es-en/`, `ADR-001`).

### Changed
- Localized `RootLayout`, `not-found.tsx`, layout chrome, home/project sections, `.data.ts` selectors, and `ContactForm` / `submitContactAction` using typed dictionaries and locale-agnostic validation/error codes (`.agents/work/2026-12-15/i18n-es-en/`).

### Schema & Architecture
- Initialized `.agents/context/` baseline and installed `agents-kit`.
