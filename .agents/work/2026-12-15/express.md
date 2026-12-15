# Express Daily Log — 2026-12-15

### 16:36 — Fix ProjectCard Strict-Mode Scroll-on-Reload Bug
- **Agents Used:** `orchestrator + unslop`
- **Ticket:** `ad-hoc`
- **Files:** `src/features/projects/components/ProjectCard.tsx`
- **Checks:** `unslop: PASS | typecheck: PASS | lint: PASS | test: N/A | security: N/A`
- **Summary:** Replaced `isFirstRender` ref with `prevExpandedRef` transition check (`false -> true`) so initial/Strict-Mode mounts with the first card expanded never trigger `scrollIntoView`.

### 17:30 — Hero CTA wraps to two lines in English
- **Agents Used:** `frontend (main chat) + unslop`
- **Ticket:** `ad-hoc`
- **Files:** `src/features/home/components/HeroSection.tsx`
- **Checks:** `unslop: PASS | typecheck: PASS | lint: PASS | test: N/A | security: N/A`
- **Summary:** Added `whitespace-nowrap` to the CTA `Button` and `shrink-0` to its wrapper so "LET´S TALK" stays on one line; not verified in a live browser.
