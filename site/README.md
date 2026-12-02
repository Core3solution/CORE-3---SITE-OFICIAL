# CORE 3 — site (static)

Plain HTML/CSS/JS, no framework. Open `index.html` or serve the folder with any static server.

- `index.html` – shell, fonts, base CSS/keyframes
- `app.js` – Home template + logic (DC runtime)
- `dc-lite.js` – small runtime (sc-if / sc-for / {{ }} bindings / diffing)
- `assets/` – images, hero backgrounds (`assets/hero/`), icons and vendor libs (GSAP + ScrollTrigger in `assets/vendor/`)

**Source of truth:** since 2026-12-02 this folder is the current version of the site, copied from the published Claude artifact
"CORE 3 — Tecnologia que impulsiona seu negócio" (version `1796224494-48f7`).
Those changes were made directly here, not in `project/`.

> ⚠️ Do **not** run `node archive/tools/build.mjs` (moved from `tools/`) — it deletes `site/` and rebuilds it from the older Claude Design export in `project/`, which would discard the current version.

Contact channels (WhatsApp, e-mail, social links, legal docs) are still placeholders; see `CONTACT` and the toasts in the Home logic.
