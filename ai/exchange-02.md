Exchange #2: Design & Architecture (Gemini Hydrogen, 2026-12-04)
Prompt:
Now I need to design the file structure and UML diagrams before generating the site. How should I organize index.html, styles.css, i18n.js, and app.js so it works cleanly on InfinityFree htdocs and stays responsive on both 360px phones and 1280px laptops? Also write PlantUML code for a component diagram and a sequence diagram showing what happens when a user clicks a language button.

Response:
## 1. File Organization & InfinityFree `htdocs` Rules

Keep repository documentation and UML sources at the repository root, and isolate the four deployable static files inside `site/`. Upload **only the contents of `site/**` directly into InfinityFree's `htdocs/` folder.

```text
tsis-portfolio/
├── AGENTS.md
├── README.md
├── uml/
│   ├── component-diagram.puml
│   └── sequence-language-switch.puml
└── site/                         # Upload contents directly to InfinityFree htdocs/
    ├── index.html
    ├── styles.css
    ├── i18n.js
    └── app.js

```

### InfinityFree Deployment Constraints

* **Strict Lowercase Filenames:** InfinityFree runs on Linux Apache servers where filenames are case-sensitive (`app.js` and `App.js` are distinct). Keep every filename and path lowercase.
* **Relative Paths Only:** Reference assets with `./styles.css`, `./i18n.js`, and `./app.js`—never leading slashes like `/styles.css`—so paths resolve identically on `[http://yoursite.infinityfreeapp.com/](http://yoursite.infinityfreeapp.com/)`, subdirectories, and local `file://` previews.
* **Synchronous Script Order:** Load `i18n.js` before `app.js` at the bottom of `<body>` without `async` or `type="module"` so `window.TRANSLATIONS` is guaranteed to exist when `app.js` initializes:
```html
<script src="./i18n.js"></script>
<script src="./app.js"></script>

```


* **No `.json` Fetching:** Storing translations inside `i18n.js` as a JavaScript object avoids `fetch()` CORS blocks during local `file://` testing and eliminates extra HTTP round-trips on InfinityFree.

---

## 2. Internal Structure & Responsiveness (`360px` to `1280px`)

### `index.html` — Semantic Landmarks & Translation Hooks

* Include `<meta name="viewport" content="width=device-width, initial-scale=1.0">` in `<head>` so mobile browsers render at true `360px` CSS width instead of zooming out from a desktop viewport.
* Structure the page into four single-page anchor sections (`#about`, `#education`, `#projects`, `#contact`) inside a centered `.container`.
* Attach `data-lang="en" | "ru" | "kk"` and `aria-pressed` attributes to the three switcher buttons, and attach `data-i18n="section.key"` attributes with default English fallback text to every translatable node.

### `styles.css` — Mobile-First Fluid Layout

* **Global Box Model & Overflow Guard:** Apply `*, *::before, *::after { box-sizing: border-box; }` and `overflow-x: hidden` on `body`, plus `min-width: 0` and `overflow-wrap: break-word` on grid/flex children so long Cyrillic words in Kazakh and Russian never force horizontal scrolling on `360px` screens.
* **Fluid Typography (`clamp()`):** Scale headings smoothly between `360px` and `1280px` without abrupt jumps (e.g., `font-size: clamp(1.75rem, 4vw, 2.75rem)` for the hero title).
* **`360px` Phone Layout (Base Styles):**
* Stack header navigation and language switcher controls vertically or wrap cleanly with `flex-wrap: wrap` and `gap: 0.5rem`.
* Give language buttons (`EN`, `RU`, `KK`) a minimum tap target of `44px × 44px` (`min-height: 44px; min-width: 44px;`).
* Render coursework items and project cards in a single full-width column (`grid-template-columns: 1fr`) with `16px` horizontal page padding.


* **`1280px` Laptop Layout (`@media (min-width: 768px)` and `@media (min-width: 1024px)`):**
* Constrain `.container` to `max-width: 1120px` with `margin: 0 auto` and `32px` side padding so text line lengths stay readable.
* Place the brand handle, section links, and language switcher on a single horizontal header bar.
* Expand the 4 completed subjects into a `2 × 2` grid (`repeat(2, minmax(0, 1fr))`) and the 3 engineering projects into a 3-column grid (`repeat(3, minmax(0, 1fr))`) with equal card heights.



### `i18n.js` — Trilingual Dictionary

* Define a single top-level constant `const TRANSLATIONS = { en: { ... }, ru: { ... }, kk: { ... } };` with identical keys across all three locales (`nav.*`, `hero.*`, `education.*`, `subjects.*`, `projects.*`, `contact.*`).

### `app.js` — State & DOM Controller

* Organize `app.js` into four small functions:
1. `getSavedLanguage()`: Reads `localStorage.getItem("alturir_lang")` inside a `try / catch` block and validates it against `Object.keys(TRANSLATIONS)`, falling back to `"en"`.
2. `applyTranslations(lang)`: Sets `document.documentElement.lang = lang` and updates `element.textContent` for every `[data-i18n]` node.
3. `updateSwitcherUI(lang)`: Updates `aria-pressed` and the `.is-active` class on `[data-lang]` buttons.
4. `setLanguage(lang)`: Coordinates `applyTranslations`, `updateSwitcherUI`, and `localStorage.setItem("alturir_lang", lang)` inside `try / catch`, bound to `DOMContentLoaded` and button click listeners.



---

## 3. PlantUML Component Diagram

Save as `uml/component-diagram.puml`:

```plantuml
@startuml
title Alturir Portfolio - Static Component Architecture

skinparam componentStyle rectangle
skinparam shadowing false
skinparam packageStyle rectangle

actor "Portfolio Visitor" as Visitor

node "Client Web Browser (360px - 1280px)" {
  component "Browser DOM\n(HTML5 Semantic Tree)" as DOM
  database "localStorage\n(key: alturir_lang)" as Storage

  package "InfinityFree Static Assets (htdocs/)" {
    component "index.html\n(Markup & data-i18n hooks)" as HTML
    component "styles.css\n(Mobile-first Grid & Flexbox)" as CSS
    component "i18n.js\n(en, ru, kk Dictionaries)" as I18N
    component "app.js\n(State & DOM Controller)" as JS
  }
}

cloud "External Service" {
  component "Telegram\n(@alturir_dev)" as Telegram
}

Visitor --> HTML : requests page / clicks UI
HTML --> CSS : loads ./styles.css
HTML --> I18N : loads ./i18n.js first
HTML --> JS : loads ./app.js second
HTML ..> DOM : parsed into

JS --> I18N : reads TRANSLATIONS[lang]
JS --> DOM : updates [data-i18n] & <html lang>
JS --> Storage : reads / writes language preference
DOM --> Telegram : opens https://t.me/alturir_dev

@enduml

```

---

## 4. PlantUML Sequence Diagram (Language Button Click)

Save as `uml/sequence-language-switch.puml`:

```plantuml
@startuml
title Sequence Diagram - Switching Language (KK / RU / EN)

skinparam shadowing false
skinparam sequenceMessageAlign center

actor "Visitor" as User
participant "Language Button\n(index.html DOM)" as Btn
participant "app.js\n(Event Controller)" as App
participant "i18n.js\n(TRANSLATIONS)" as I18n
participant "Document DOM\n([data-i18n] nodes)" as DOM
database "localStorage" as Storage

User -> Btn : click (e.g., data-lang="kk")
activate Btn
Btn -> App : dispatch click event
deactivate Btn

activate App
App -> App : lang = btn.dataset.lang
App -> I18n : check TRANSLATIONS[lang] exists
activate I18n
I18n --> App : dictionary object
deactivate I18n

alt valid language code ("en" | "ru" | "kk")
  App -> DOM : set document.documentElement.lang = lang
  activate DOM

  loop for each element matching [data-i18n]
    App -> I18n : get translation value for key
    I18n --> App : localized string
    App -> DOM : set element.textContent = localized string
  end

  loop for each button matching [data-lang]
    App -> DOM : set aria-pressed & .is-active state
  end
  deactivate DOM

  group try / catch (privacy-safe persistence)
    App -> Storage : setItem("alturir_lang", lang)
    activate Storage
    Storage --> App : saved
    deactivate Storage
  end
else invalid language code
  App -> App : abort without mutating DOM
end

App --> User : browser renders updated language
deactivate App

@enduml

```