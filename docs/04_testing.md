Automated checks: wrote a zero-dependency node.js suite (‘tests/site.test.js’ using ‘node:test’ and ‘node:assert’) verifying 64 keys parity across ‘EN/RU/KZ’, HTML ‘data-i18n’ integrity, privacy/security assertions, and runtime language-switching fallback (‘5/5 passed’). Also ran chorme devTools Lighthouse to verify accessibility and contrast.
Manual user testing: Asked a KBTU classmate to test the site on a laptop and smartphone across all three languages and verify readability and navigation.
Defects found & Fixed: 
1.	Broken KZ/RU switch: const I18N in i18n.js was not attached to window, causing window.i18n to be undefined. Fix: Changed declaration to window.I18N = { … }.
2.	Translation typos: Peer review caught Kazakh/Russian typos (“Диагностикамасы”, “Менеп”, “интегрировцией”). Fix: corrected all strings in i18n.js
3.	Third-party meta links: Bolt added external bolt.new OpenGraph image tags in index.html. Fix: Removed unused external tags.

Security and dependability review:
HTTPS: Deployed on a InfinityFree over HTTPS so all traffic is encrypted.
Input & State validation: detectLang() checks localStorage against an allowlist([‘kz’, ‘ru’, ‘en’]) before applying any state.
Secrets & Authentication: No login page is used; zero API keys, passwords or private identifiers exist in the repository.
Graceful Failure: Wrapped localStorage calls in try/catch blocks (for private browsing modes) and included a textarea fallback if navigator.clipboard is blocked.
Source Backup: Full code and documentation is backed up in Github repository and locally on my computer. 
