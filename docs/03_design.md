Software design & UML
Architecture, Navigation, Language & Storage
•	Single data semantic layout with sticky anchor links (#about, #education, #coursework, #projects, #plans, #contact) styled by style.css.
•	App.js maps i18n.js attributes to (kz, ru, en), updates <html lang>, and persists the selected locale in localStorage.

•	Desgin decision 1 - Valinna HTML, CSS, JS vs React/Vite: Chose pure static files over a SPA framework. Tradeoff: Manual DOM Updates in app.js, in exchange for zero build step <50KB size, and reliable Apache hosting on InfinityFree.
•	Desgin decision 2 – Single-page Anchros vs Multi-page HTML: Chose one index.html over separate HTML pages. Tradeoff: slightly longer initial scroll, in exchange for instant KZ/RU/EN switching without using scroll position or duplicating markup.
•	Reuse & Licensing: Bulit with native browser APIs and system font stacks (zero external libraries) to avoid CDN failures; released under MIT licenses
