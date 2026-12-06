# Agentic AI Code Review — TSIS #01

- **Student ID:** 24B031033
- **Handle:** Alturir
- **Repository:** https://github.com/altosha228/tsis01-24B031033
- **Review Date:** 2026-12-06

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| :--- | :--- | :--- | :--- | :--- |
| **R-01** | Add `rel="noopener noreferrer"` to external Telegram links (`target="_blank"`). | accepted | Prevents reverse tabnabbing attacks and satisfies security requirement `NFR-04`. | `src/index.html`, `tests/site.test.js` (`T-10`) |
| **R-02** | Add `loading="lazy"` attribute to all 9 hardware gallery images. | accepted | Defers off-screen image decoding, speeding up initial page load on mobile networks (`NFR-05`). | `src/index.html`, `docs/tests.csv` (`T-13`) |
| **R-03** | Support closing the lightbox `<dialog>` via `Escape` key and backdrop click in addition to the close button. | accepted | Improves keyboard accessibility (`NFR-03`) and matches native modal UX expectations. | `src/app.js`, `docs/tests.csv` (`T-06`, `T-08`) |
| **R-04** | Add hardcoded English `aria-label` attributes to language, theme, and lightbox buttons. | corrected | Hardcoded English strings break screen-reader localization when Kazakh (`kk`) or Russian (`ru`) is active; replaced with dynamic `data-i18n-aria` attributes synced via `i18n.js`. | `src/index.html`, `src/i18n.js`, `src/app.js`, `tests/site.test.js` (`T-08`, `T-12`) |
| **R-05** | Load `Inter` and `JetBrains Mono` fonts from Google Fonts CDN. | rejected | Violates `NFR-01` (zero external runtime dependencies) and `NFR-04` (zero third-party tracking/requests); retained system sans-serif and monospace font stacks. | `src/styles.css`, `tests/site.test.js` (`T-11`) |