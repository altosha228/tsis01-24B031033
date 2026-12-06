Exchange #5: Refactoring & Clenaup (Gemini Hydrogen, 2026-12-05)
Prompt:
Right now all files are sitting in the root folder together with package-lock.json, AGENTS.md, and uml. If I move index.html, styles.css, i18n.js, and app.js into a separate site/ folder, will anything break? Also, Bolt put some bolt.new image meta tags in index.html, and the aria-label attributes stay in English when I switch languages. How should I clean this up?

Response:
Moving the four website files together into site/ will not break anything because index.html links to styles.css, i18n.js, and app.js using relative paths in the same directory. Keep AGENTS.md, README.md, LICENSE, and uml/ in the repository root, and run your local preview with npx -y serve site. When uploading to InfinityFree, copy only the four files inside site/ into htdocs/.

To clean up the codebase:

Delete the unused package-lock.json file from the root since the project has no package.json or Node dependencies.

Remove the <meta property="og:image" content="[https://bolt.new/static/og_default.png](https://bolt.new/static/og_default.png)"> and twitter:image tags from index.html so the site makes zero third-party requests.

Add data-i18n-aria attributes to <nav>, .lang-switch, and .tags in index.html so applyLang() in app.js dynamically translates screen-reader labels alongside visible text.