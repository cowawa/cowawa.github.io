# Equations Finally Took Shape

Equations finally took shape — Cowawa's 3D formula homepage.

It is a static page that opens straight in the browser. There is no build step: `index.html` alone runs it,
and every formula scene is computed and drawn on the canvas itself. No external libraries or CDNs.

- Site: <https://cowawa.github.io/>
- Instagram: [@cowawa_](https://www.instagram.com/cowawa_/)

## What is inside

| | Count |
| --- | --- |
| Formulas | 180 (`catalog.js`) |
| Collections (subjects) | 24 |
| Interactive 3D models | 26 (`visuals.js`) |
| Hand-drawn signature scenes | 8 (`SCENES` in `index.html`) |

`catalog.js` and `visuals.js` were taken over from the formula library linked in the Instagram bio
(`equations-finally-took-shapes.y-00niverse.chatgpt.site`) so that the site runs it all on its own.
To change formulas, collections or 3D models, edit those two files and the screen
(counts, filters, models) follows automatically.

## How to use it

- **Drag** the 3D view to rotate, **pinch or scroll** to zoom. (On touch screens, swiping vertically scrolls the page.)
- `⟲` at the lower right resets the viewpoint; `❙❙` above it stops and restarts the motion.
- Move a slider and the drawing and the `LIVE CALCULATION` numbers follow at once. 3D models switch viewpoint with `3D / 2D`.
- **SIGNATURE SCENES**: eight hand-drawn scenes (Gauss's law, electric dipole, cross product, Lorentz force, bivariate normal, standing wave, Lissajous curve, vector projection).
- **FORMULA LIBRARY**: all 180. Narrow it with subject chips, collection choice, search and `3D models only`, then press a card to open it in the stage above.
- Append `#f=08-3` (a formula) or `#s=dipole` (a signature scene) to the address to open straight there.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | Layout, styles, the 8 signature-scene renderers, library UI |
| `catalog.js` | `window.CATALOG` — 24 collections, 180 formulas, 8 reel descriptions |
| `visuals.js` | `window.LAB_CONFIG` · `window.VisualLab` — canvas renderers for the 26 models |

## GitHub Pages

Publish the root of the `main` branch as it is. Repository Settings → Pages → Source is set to
`Deploy from a branch` / `main` / `(root)`, and a push shows up a few tens of seconds later.
