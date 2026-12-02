# komp.system

Private collection entry (`OFÖRMÖGET_KOMPLEX_08`) styled as a 90s PC-98 visual novel front-end for *oförmöget komplex*.

## Overview

* **PRIVATE COLLECTION:** [ockfeld.github.io/komp.system/](https://ockfeld.github.io/komp.system/)
* **Public Edition:** [ockfeld.github.io/komplex/](https://ockfeld.github.io/komplex/)
* **Typography:** Self-hosted `MS Gothic` (`site_assets/MS-Gothic.woff2` with `font-display: block` and preload support) across all dialogue boxes, navigation controls, and essay panes.

## Project Structure

```text
komp.system/
├── index.html                        # Main VN front-end, quote box, save slots, Essay 08 reader, and backlog modal
├── favicon.ico                       # Root browser tab icon
└── site_assets/
    ├── style.css                     # PC-98 frame, dialogue box, slot panel, @font-face, and typography styles
    ├── engine.js                     # Interactive quote cycling, anchor navigation, save-slot switching, and log modal logic
    ├── MS-Gothic.woff2               # Self-hosted MS Gothic web font
    ├── icon_disk.svg                 # Save-slot disk icon
    └── badge_private08.svg           # Footer badge for Entry 08
```

## Related Links

* [oförmöget komplex]([https://ockfeld.github.io/komplex/])
* [KOMPLEX REPO](https://github.com/ockfeld/komplex)
* [The Ockfeld Method](https://ockfeld.blogspot.com/)
* [ömma stjärna, min älskade](https://omma-stjarna.blogspot.com/)
* [The Ockfeld Report](https://ockfeld.github.io/THE-OCKFELD-REPORT/)
