# Stories — Image Asset Optimization (Level 1)

## US-01: Serve right-sized assets without changing the UI
As a portfolio visitor, I want images delivered at appropriate dimensions and formats so pages load faster, especially when opening a project.

### Acceptance Criteria
- **AC-01:** Project gallery images are WebP, max 1600px wide, quality ~78, and render in the same carousel order per project.
- **AC-02:** Nav/footer logos are 96px, client logos are max 360px wide, the hero background is re-encoded at its current 1344x768 size, and the About photo is a 768x768 square WebP.
- **AC-03:** Metadata uses dedicated `favicon-32.png`, `favicon-48.png`, `apple-touch-icon.png` (180px) and `og-image.jpg` (1200x630). Open Graph, Twitter and JSON-LD point to the new assets; no reference to the removed `pixel-icon.png` remains.
- **AC-04:** No Cloudflare/Next config or component behavior changes; all imports resolve; typecheck, lint and build pass.
- **AC-05:** Superseded originals are removed when unreferenced; total `public/assets` weight drops by more than 80%.

### Asset Decisions
- Project PNGs (`public/assets/projects/<project>/`) -> `kairos-01..06.webp`, `quinta-esencia-01..05.webp`; source GUID names are removed.
- `about.jpeg` -> `about.webp` (center-square crop, matching the existing `object-cover` square frame).
- `pixel-icon.png` -> `favicon-32.png`, `favicon-48.png`, `apple-touch-icon.png`, `og-image.jpg`; the 1024px PNG is removed.
- Same filenames are kept for `pixel-portail.webp`, `pixel-icon.webp`, `bg-hero.webp` and client logos, so only the About import and project imports change in code.

### Out of Scope
- Cloudflare `IMAGES` binding, `wrangler.jsonc`/`next.config.ts` changes, component `priority`/`sizes` tuning, and `<img>` -> `<Image>` migration.
