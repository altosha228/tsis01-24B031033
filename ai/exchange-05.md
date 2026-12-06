---
id: 5
date: 2026-12-06
tool: Google Gemini
model: Gemini 3 Pro
stage: testing
---

## Prompt summary
Create a zero-dependency automated test suite (`tests/site.test.js`) using Node's built-in `node:test` runner and generate structured CSV test cases (`docs/tests.csv`).

## Exact prompt
Write an automated test script in tests/site.test.js using only Node.js built-in modules (node:test, node:assert/strict, node:fs, vm) that verifies: (1) all required static files exist in src/ with zero external CDN links, (2) window.I18N has 100% key parity across kk, ru, and en, (3) every data-i18n, data-i18n-alt, and data-i18n-aria attribute in index.html exists in the dictionary, (4) simulated DOM language switching and localStorage persistence work properly, and (5) app.js contains zero innerHTML sinks and all target="_blank" links include rel="noopener noreferrer".

## Complete response
Generated `tests/site.test.js` with 5 automated unit/integration checks running via `node --test tests/site.test.js`, using a lightweight `vm` sandbox and regex/DOM mock to validate dictionary completeness, attribute mapping, security constraints, and locale switching without external npm packages.

## Output used
Saved the test runner to `tests/site.test.js`, executed all 5 automated tests, and documented results alongside 12 manual test cases in `docs/04_testing.md` and `docs/tests.csv`.

## Problems found
After renaming `site/` to `src/` during repository restructuring, the test script initially threw `ENOENT` because file paths pointed to `site/index.html`.

## Changes made
Updated the base directory path in `tests/site.test.js` from `site` to `src` and re-ran `node --test tests/site.test.js`, confirming 5/5 passing checks.

## Verification sources
- `tests/site.test.js` (`5 passing, 0 failing`)
- `docs/04_testing.md`
- `docs/tests.csv`