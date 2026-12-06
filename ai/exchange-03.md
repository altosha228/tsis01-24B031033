---
id: 3
date: 2026-12-06
tool: Google Gemini
model: Gemini 3 Pro
stage: debugging
---

## Prompt summary
Diagnose and fix the broken Kazakh/Russian language switcher in Bolt's generated code and resolve InfinityFree 403 Forbidden deployment and mobile CSS caching issues.

## Exact prompt
1) In my generated static site, clicking QAZ or RUS does nothing while ENG works. Why is i18n.js not connecting to app.js?
2) After uploading files to InfinityFree, View Website shows 403 Forbidden (files are inside htdocs/site/), and after moving them, gallery images stretch full-width on mobile due to cached CSS. How do I fix both cleanly?

## Complete response
1. Identified that `const I18N` in a classic `<script>` tag does not create a property on `window`, causing `window.I18N` checks in `app.js` to evaluate to `undefined` and fall back to English HTML defaults. Recommended `window.I18N = ...`.
2. Explained that Apache serves `htdocs/index.html` directly, so uploading a nested `site/` folder triggers `403 Forbidden` directory listing denial. Provided steps to move files to `htdocs/` root, add explicit `max-width: 100%; min-width: 0;` rules on `.gallery-grid` and `.gallery-item img`, and append `?v=3` cache-busting to `styles.css`.

## Output used
Applied the `window.I18N` scope fix in `src/i18n.js`, moved site assets to `htdocs/` root on InfinityFree, added mobile container width constraints in `src/styles.css`, and updated the stylesheet link to `styles.css?v=3` in `src/index.html`.

## Problems found
Mobile Safari/Chrome aggressively cached the pre-gallery `styles.css`, causing the first bench schematic photo to overflow horizontally on 360px viewports.

## Changes made
Added `min-width: 0; max-width: 100%;` to `.gallery-grid` and `.gallery-item` in `src/styles.css` and bumped the asset query string to `styles.css?v=3` in `src/index.html` before re-uploading to InfinityFree.

## Verification sources
- Live site verification at `https://alturir.great-site.net` (desktop 1280px and mobile 360px)
- `src/i18n.js`
- `src/styles.css`