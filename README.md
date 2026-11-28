# komp.system

Private collection entry (`OFÖRMÖGET_KOMPLEX_08`) styled as a 90s PC visual novel front-end for *oförmöget komplex*.

## Structure

- `index.html` — Main page containing the top bar, dialogue/quote box, navigation strip, save-slot sidebar, Essay 08 reader, cross-reference panel, footer, and backlog modal.
- `favicon.ico` — Root favicon linked via `<link rel="icon" href="/favicon.ico">`.
- `site_assets/style.css` — Visual novel frame, panel, button, and typography styles.
- `site_assets/engine.js` — Interactive quote cycling, anchor navigation, save-slot switching, and log modal logic.
- `site_assets/icon_disk.svg` — Save-slot disk icon.
- `site_assets/badge_private08.svg` — Footer badge for Entry 08.

## Usage

Serve the repository over HTTP or publish via GitHub Pages so relative paths (`site_assets/...`) and `/favicon.ico` resolve cleanly.
