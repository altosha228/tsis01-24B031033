Exchange #6: Agentic code review & Testing (Gemini Hydrogen, 2026-12-06)
Prompt:
Can you write automated tests in code without installing any external packages or creating node_modules? I want to test that all 64 translation keys match across English, Russian, and Kazakh, all HTML data-i18n attributes exist in i18n.js, no personal info or bolt.new links remain, and language switching with invalid locale fallback works properly. Also do a final code review of the site folder for security, accessibility, requirements, and maintainability.

Response:
You can use Node.js's built-in node:test, node:assert, and node:vm modules in a new tests/site.test.js file with zero external dependencies. The test suite runs via node --test tests/site.test.js and executes five automated checks:

TC-AUTO-01 verifies that en, ru, and kk contain the exact same 64 non-empty keys.

TC-AUTO-02 scans index.html and confirms every data-i18n and data-i18n-aria attribute exists in all three dictionaries.

TC-AUTO-03 checks that required academic and project terms (KBTU, Lyceum #90, LiFePO4) appear in all languages.

TC-AUTO-04 checks that no bolt.new links or phone numbers appear in source files and every target="_blank" link includes rel="noopener noreferrer".

TC-AUTO-05 executes i18n.js and app.js in a sandboxed context to verify language detection, localStorage persistence, switching to Russian, and fallback to "en" when given an invalid code like "xx".