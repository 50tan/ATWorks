# design-sync notes: @atworks/ui

- **Shape:** package. Library source is in `ui/`; build it with `cd ui && npm run build` (tsup, then a copy of `src/styles.css` to `dist/styles.css`). The converter entry is `./ui/dist/index.js`, and node_modules is `./ui/node_modules`.
- **Not a git repo** (as of the first sync, 2026-12-02), so `git ls-files` checks print nothing.
- **Previews:** all 19 are hand-authored in `.design-sync/previews/`, with ATWorks content only. Icons are inline Lucide SVG paths; no emoji (user rule).
- **Column cards:** `TextArea`, `TextField` and `Timeline` use `cardMode: "column"` because validate flagged GRID_OVERFLOW for them.
- **Font fix (first sync):** text components rendered in a serif font outside `AtworksRoot`, because only `.atw-root` set Barlow. `styles.css` now gives `.atw-field, .atw-choice, .atw-tag, .atw-win, .atw-timeline, .atw-section, .atw-avatar` the body font directly.
- **Known validate warnings:** `[FONT_REMOTE]` for Google Fonts (Bebas Neue, Yellowtail, Barlow), loaded through an `@import` in styles.css. This is expected.
- **Grading was lean:** at the user's request (Playwright token cost), grades came from the 2 contact sheets only, not from per-cell PNGs.
- **Driver:** `node .ds-sync/resync.mjs --config .design-sync/config.json --node-modules ./ui/node_modules --entry ./ui/dist/index.js --out ./ds-bundle [--remote .design-sync/.cache/remote-sync.json]`

## Re-sync risks
- Any new text-bearing component class needs the body font, or it renders in serif outside `AtworksRoot`.
- The site (`index.html`) does not use `@atworks/ui`; the library mirrors its look. Keep both in step by hand.
