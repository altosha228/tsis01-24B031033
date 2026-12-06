AI workflow (prompts and exact responses) are documented in AI_Evidence.pdf file.

AI agent (Gemini hydrogen) review:
•	Accepted suggestions: 
1.	Explicit window.I18N binding: Bolt declared const I18N in i18n,js, making window.I18N undefined in app.js and breaking KZ/RU switching; Changed to window.I18N = {…}
2.	Dynamic ARIA localization: Bound data-i18n-aria attribute on <nav>, .lang-switch, and .tags so screen-reader labels translate alongside visible text.
3.	Clipboard fallback: Kept the textarea + execCommdand(“copy”) fallback in app.js for browsers restricting navigator.clipboard on non-localhost contexts.
•	Corrected suggestion:
Kazakh & Russian localization strings: AI-generated i18n.js contained typos(“диагностикамасы”, “менеп”, “интегрировцией”) and awkward phrasing(“курделы корганыс(fuse)”); manually corrected all strings to natural technical Kazakh and Russian.
•	Rejected suggestion:
Third-party OpenGraph image tags (bolt.new/static/og_default.png); Bolt injected external og:image and twitter:image tags pointing to its own CDN; rejected and removed to keep zero external dependencies and avoid third-party asset references.
