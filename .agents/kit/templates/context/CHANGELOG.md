# Technical Changelog

> Maintained automatically by `reviewer` upon approving Standard/Full tasks or significant PRs. Records architectural shifts, schema migrations, new modules, and breaking fixes.

## Format Rules (`reviewer`)
- Append new bullet entries under the existing `## [Unreleased]` heading (do not duplicate the heading).
- Reference the task folder (`.agents/work/<YYYY-MM-DD>/<slug>/`) or ADR ID when applicable.
- Group bullets strictly under: **Added**, **Changed**, **Fixed**, **Removed**, or **Schema & Architecture**.
- Keep each bullet to one line focused on system impact rather than file-by-file diffs.

## [Unreleased]

### Schema & Architecture
- Initialized `.agents/context/` baseline and installed `agents-kit`.
