Exchange #1: Planning (Gemini Hydrogen, 2026-12-04)

Prompt:
I need to build a personal portfolio website for my Software Engineering TSIS #01 assignment. I want to host it on InfinityFree (htdocs folder), so it has to be pure static HTML, CSS, and Vanilla JS with no frameworks or npm build steps. Here is my info: handle Alturir, studying Computer Hardware & Software at KBTU, graduated from Lyceum #90. Completed subjects: Electrical Circuit Analysis, Computer Architecture, Ordinary Differential Equations, Software Engineering. Projects: 12V LiFePO4 backup power system, custom high-voltage transformer & pulse generator study, consumer electronics & SMPS repair. Contact: only Telegram @alturir_dev (no phone number, address, or tracking cookies for privacy). Also needs Kazakh, Russian, and English switching saved in localStorage. Can you write the functional/non-functional requirements (FR-01 to FR-08, NFR-01 to NFR-06), an AGENTS.md file for the repo, and explain how to split the files?

Response:
## 1. Software Requirements Specification

### Functional Requirements (`FR-01` – `FR-08`)

| ID | Requirement | Specification & Acceptance Criteria |
| --- | --- | --- |
| **FR-01** | **Developer Identity & Education** | Display the handle **Alturir**, current degree program (**Computer Hardware & Software** at **KBTU**), and secondary education (**Lyceum #90**) in the primary profile section. |
| **FR-02** | **Completed Coursework Display** | Render a dedicated academic section listing all four completed core subjects: *Electrical Circuit Analysis*, *Computer Architecture*, *Ordinary Differential Equations*, and *Software Engineering*. |
| **FR-03** | **Engineering Projects Showcase** | Present structured project cards for all three featured builds/studies—*12V LiFePO4 Backup Power System*, *Custom High-Voltage Transformer & Pulse Generator Study*, and *Consumer Electronics & SMPS Repair*—with concise technical descriptions. |
| **FR-04** | **Trilingual Language Switcher** | Provide visible controls for switching the interface between **Kazakh (`kk`)**, **Russian (`ru`)**, and **English (`en`)**, updating all headings, navigation items, coursework titles, project descriptions, and contact labels without reloading the page. |
| **FR-05** | **Persistent Language Storage** | Save the user's selected language code (`kk`, `ru`, or `en`) in `localStorage` on every change and automatically restore that language on subsequent visits, falling back to `en` when no valid key exists. |
| **FR-06** | **Document `lang` Attribute Sync** | Update the root `<html lang="...">` attribute dynamically whenever the active language changes to preserve accurate screen-reader pronunciation and browser text rendering. |
| **FR-07** | **Single-Page Section Navigation** | Provide anchor navigation links jumping smoothly between *Profile*, *Education & Coursework*, *Projects*, and *Contact* sections across both desktop and mobile layouts. |
| **FR-08** | **Privacy-Preserving Telegram Contact** | Expose **Telegram (`@alturir_dev` / `[https://t.me/alturir_dev](https://t.me/alturir_dev)`)** as the sole contact channel, omitting phone numbers, physical addresses, email forms, or user-input collection fields. |

---

### Non-Functional Requirements (`NFR-01` – `NFR-06`)

| ID | Requirement | Specification & Measurable Target |
| --- | --- | --- |
| **NFR-01** | **Zero-Build Static Stack** | Implement the site using only pure HTML5, CSS3, and Vanilla ES6+ JavaScript with zero frontend frameworks, CSS preprocessors, bundlers, or `npm` build steps. |
| **NFR-02** | **InfinityFree `htdocs` Compatibility** | Resolve all stylesheets, scripts, and assets via relative paths (`./styles.css`, `./app.js`) and avoid server-side routing or `.htaccess` rewrites so the site runs out of the box inside InfinityFree's `htdocs` directory. |
| **NFR-03** | **Strict Privacy & Zero Tracking** | Set zero HTTP cookies, include zero third-party analytics or tracking scripts, and limit browser storage strictly to a single non-identifying language preference key in `localStorage`. |
| **NFR-04** | **Lightweight Load Performance** | Keep total uncompressed code size under **100 KB** with zero render-blocking external font or library requests so the page renders interactively within **1.0 s** on standard connections. |
| **NFR-05** | **Responsive Multi-Script Layout** | Support viewport widths from `320px` to `1920px+` in modern Chromium, Firefox, and Safari browsers without horizontal overflow, accommodating 15–30% text expansion in Russian and Kazakh strings. |
| **NFR-06** | **Modular Maintainability** | Separate document structure (`index.html`), styling (`styles.css`), translation dictionaries (`i18n.js`), and DOM state logic (`app.js`) so adding new projects or editing translations requires no changes to application logic. |

---

## 2. Repository `AGENTS.md`

Save the following file at the root of your repository as `AGENTS.md`:

```markdown
# AGENTS.md

## Project Overview
Personal engineering portfolio website for **Alturir** (Software Engineering TSIS #01).
Target deployment environment: **InfinityFree** static hosting (`htdocs/` directory).

## Hard Technical Constraints
- **Pure Static Stack Only:** Use standard HTML5, CSS3, and Vanilla JavaScript (ES6+).
- **No Frameworks or Build Tools:** Do NOT introduce React, Vue, Svelte, Tailwind, Bootstrap, TypeScript, Vite, Webpack, or `npm` build steps.
- **Relative Paths Only:** Every local reference in HTML, CSS, and JS must use relative paths (`./styles.css`, `./i18n.js`, `./app.js`) so the site works both via local `file://` preview and inside InfinityFree `htdocs/`.
- **Single-Page Architecture:** Keep all sections in `index.html` using anchor navigation (`#about`, `#education`, `#projects`, `#contact`).

## Repository & File Structure
```text
├── AGENTS.md           # Repository rules and architecture instructions (do not upload to htdocs)
├── README.md           # Project overview and deployment notes (do not upload to htdocs)
└── site/               # Deployable static files -> copy contents directly into InfinityFree htdocs/
    ├── index.html      # Semantic markup and data-i18n hooks
    ├── styles.css      # Responsive layout, CSS variables, and typography
    ├── i18n.js         # Trilingual dictionary (en, ru, kk)
    └── app.js          # Language state management, localStorage persistence, and DOM updates

```

## Content & Domain Invariants

Preserve these exact factual details across all languages unless explicitly updated by the repository owner:

* **Handle:** `Alturir`
* **Education:** Computer Hardware & Software at KBTU (Kazakh-British Technical University); graduated from Lyceum #90.
* **Completed Subjects:**
1. Electrical Circuit Analysis
2. Computer Architecture
3. Ordinary Differential Equations
4. Software Engineering


* **Featured Projects:**
1. 12V LiFePO4 Backup Power System
2. Custom High-Voltage Transformer & Pulse Generator Study
3. Consumer Electronics & SMPS Repair


* **Contact:** Telegram `@alturir_dev` (`https://t.me/alturir_dev`) ONLY.

## Privacy & Security Rules

* **No PII Beyond Handle & Telegram:** Never add a phone number, physical street address, personal email, or contact form.
* **No Cookies or Trackers:** Never add `document.cookie`, Google Analytics, Yandex Metrika, tracking pixels, or external CDN scripts that set cookies.
* **Minimal Storage:** Only use `localStorage` under the single key `alturir_lang` to store `"en"`, `"ru"`, or `"kk"`. Wrap `localStorage` calls in `try / catch` blocks so strict browser privacy modes do not break execution.

## Localization (`i18n`) Conventions

* Supported language codes: `en` (default), `ru`, `kk`.
* Every translatable text element in `index.html` must carry a `data-i18n="section.key"` attribute and contain valid English fallback text inside the tag.
* All three language objects in `i18n.js` (`en`, `ru`, `kk`) must maintain **100% key parity**. Never leave missing keys or untranslated placeholders.
* Updating language must also update `document.documentElement.lang` and the `aria-pressed` / active state of the language switcher buttons.

## CSS & UI Guidelines

* Use CSS Grid / Flexbox with flexible container heights (`min-height` instead of fixed `height`) so longer Russian and Kazakh labels never clip or overflow buttons and cards.
* Maintain readable contrast ratios (WCAG AA minimum) and visible `:focus-visible` outlines for keyboard navigation.

## Pre-Deployment Verification

Before uploading `site/` contents to InfinityFree `htdocs/`:

1. Open `site/index.html` directly in a browser and verify all three languages (`EN`, `RU`, `KZ`) render every section with zero missing keys.
2. Reload the page and confirm the chosen language persists via `localStorage`.
3. Verify browser DevTools -> Application -> Cookies remains completely empty.
4. Confirm zero broken relative links or console errors.

```

---

## 3. How to Split and Organize the Files

Separating the deployable website files inside a `site/` folder keeps repository metadata (`AGENTS.md`, `README.md`) cleanly separated from the static files you upload into InfinityFree's `htdocs/` folder.

```text
tsis-portfolio/
├── AGENTS.md
├── README.md
└── site/                 <-- Upload ONLY the files inside this folder to InfinityFree htdocs/
    ├── index.html
    ├── styles.css
    ├── i18n.js
    └── app.js

```

### Responsibilities of Each File

1. **`site/index.html` — Structure & Semantic Hooks**
* Contains semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`).
* Marks every translatable element with a `data-i18n` attribute (e.g., `<h2 data-i18n="projects.heading">Projects</h2>`).
* Keeps English text inside the HTML tags by default so the page remains readable even before JavaScript executes.
* Loads `styles.css` in `<head>` and loads `i18n.js` **before** `app.js` at the end of `<body>`:
```html
<script src="./i18n.js"></script>
<script src="./app.js"></script>

```




2. **`site/styles.css` — Visual Layout & Multi-Language Resilience**
* Defines color tokens, spacing, and typography via `:root` CSS custom properties.
* Handles responsive grid layouts for the 4 coursework items and 3 project cards.
* Uses `flex-wrap: wrap` and `min-height` on navigation links, language buttons, and cards so Cyrillic strings in Russian and Kazakh (which are often wider than English equivalents) expand naturally without breaking layout alignment.


3. **`site/i18n.js` — Pure Translation Dictionary**
* Exposes a single global dictionary object (`window.TRANSLATIONS = { en: { ... }, ru: { ... }, kk: { ... } }`) with identical flat or nested keys across all three languages.
* **Why a `.js` file instead of `.json`?** Fetching `.json` files via `fetch('./en.json')` fails with CORS security errors when you double-click `index.html` locally over `file://`. Storing translations in `i18n.js` works identically both offline (`file://`) and on InfinityFree (`http://` / `https://`) without a local dev server.


4. **`site/app.js` — State, `localStorage`, and DOM Binding**
* Reads `localStorage.getItem('alturir_lang')` inside a `try / catch` block on page load (defaulting to `'en'` if missing or blocked by strict browser privacy settings).
* Implements `setLanguage(lang)` to iterate over `[data-i18n]` nodes, replace `textContent` safely (avoiding `innerHTML` where plain text suffices), update `<html lang="...">`, toggle active button states (`aria-pressed="true"`), and persist the choice to `localStorage`.