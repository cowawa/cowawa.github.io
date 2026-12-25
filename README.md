# Equations Finally Took Shape

Equations finally took shape — Cowawa's 3D formula homepage.

It is a static page that opens straight in the browser. There is no build step: `index.html` alone runs it,
and every 3D scene is computed and drawn on the canvas itself. KaTeX is loaded from jsDelivr to typeset the
formulas, with the original plain-text equations kept as an automatic fallback.

- Site: <https://cowawa.github.io/>
- Instagram: [@cowawa_](https://www.instagram.com/cowawa_/)

## What is inside

| | Count |
| --- | --- |
| Formulas | 180 (`catalog.js` + `math-tex.js`) |
| Collections (subjects) | 24 |
| Interactive 3D models | 26 (`visuals.js`) |
| Hand-drawn signature scenes | 8 (`SCENES` in `index.html`) |

`catalog.js` and `visuals.js` were taken over from the formula library linked in the Instagram bio
(`equations-finally-took-shapes.y-00niverse.chatgpt.site`) so that the site runs it all on its own.
`math-tex.js` holds the LaTeX source for every catalog formula. To change formulas, collections or 3D models,
edit those files and the screen (counts, filters, models) follows automatically.

## How to use it

- **Hero stage**: the interactive signature scene sits above the fold on phones and desktops. **Drag** to
  rotate, **pinch or scroll** to zoom. (On touch screens, swiping vertically scrolls the page.)
- `⟲` at the lower right resets the viewpoint; `❙❙` above it stops and restarts the motion.
- **🎲 Random 3D** opens a random interactive 3D formula lab in the detail modal. It is reachable from both
  the hero and the library header.
- **Formula cards**: all 180 formulas are typeset with KaTeX. The 26 interactive 3D formulas carry a
  bespoke SVG mini thumbnail of their geometry so they stand out in the grid.
- **Formula modal**: press any card to open its detail modal with the typeset equation, meaning, conditions,
  example and sources. 3D models include drag-to-rotate, 3D / 2D view, sliders and live calculations.
- **Saved**: press `☆` on any card (or `☆ Save` inside the modal) to bookmark it in `localStorage`. The
  `Saved` filter chip shows the count and filters the library to bookmarked formulas.
- **Copy share link**: inside every formula modal, copies `https://cowawa.github.io/#f=<id>` and confirms
  with `Copied!`. Append `#f=08-3` (a formula) or `#s=dipole` (a signature scene) to the address to open
  straight there.
- **FORMULA LIBRARY**: narrow all 180 with subject chips, collection choice, search, `3D models only`,
  `Saved` and `Show more`.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | Layout, styles, the 8 signature-scene renderers, library UI, formula modal, bookmarks |
| `math-tex.js` | `window.FORMULA_TEX` — LaTeX for all 180 catalog formulas |
| `catalog.js` | `window.CATALOG` — 24 collections, 180 formulas, 8 reel descriptions |
| `visuals.js` | `window.LAB_CONFIG` · `window.VisualLab` — canvas renderers for the 26 models |

## GitHub Pages

Publish the root of the `main` branch as it is. Repository Settings → Pages → Source is set to
`Deploy from a branch` / `main` / `(root)`, and a push shows up a few tens of seconds later.
