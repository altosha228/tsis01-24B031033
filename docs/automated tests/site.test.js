const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const siteDir = path.join(__dirname, "..", "site");
const html = fs.readFileSync(path.join(siteDir, "index.html"), "utf8");
const i18nCode = fs.readFileSync(path.join(siteDir, "i18n.js"), "utf8");
const appCode = fs.readFileSync(path.join(siteDir, "app.js"), "utf8");

function loadI18n() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(i18nCode, ctx);
  return ctx.window.I18N;
}

test("TC-AUTO-01: EN, RU, and KK dictionaries have identical non-empty keys", () => {
  const I18N = loadI18n();
  assert.ok(I18N.en && I18N.ru && I18N.kk, "All three locales must exist");

  const enKeys = Object.keys(I18N.en).sort();
  const ruKeys = Object.keys(I18N.ru).sort();
  const kkKeys = Object.keys(I18N.kk).sort();

  assert.deepEqual(ruKeys, enKeys, "RU keys must match EN keys");
  assert.deepEqual(kkKeys, enKeys, "KK keys must match EN keys");

  for (const lang of ["en", "ru", "kk"]) {
    for (const key of enKeys) {
      assert.equal(typeof I18N[lang][key], "string");
      assert.ok(I18N[lang][key].trim().length > 0, `Empty value for ${lang}.${key}`);
    }
  }
});

test("TC-AUTO-02: Every data-i18n and data-i18n-aria attribute in HTML exists in i18n.js", () => {
  const I18N = loadI18n();
  const attrMatches = [...html.matchAll(/data-i18n(?:-aria)?="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(attrMatches.length > 0, "HTML must contain data-i18n attributes");

  for (const key of attrMatches) {
    for (const lang of ["en", "ru", "kk"]) {
      assert.ok(key in I18N[lang], `Missing key "${key}" in locale "${lang}"`);
    }
  }
});

test("TC-AUTO-03: Required academic entities (KBTU, Lyceum #90) exist in all locales", () => {
  const I18N = loadI18n();
  for (const lang of ["en", "ru", "kk"]) {
    const joined = Object.values(I18N[lang]).join(" ");
    assert.match(joined, /KBTU/, `KBTU missing in ${lang}`);
    assert.match(joined, /90/, `Lyceum #90 missing in ${lang}`);
    assert.match(joined, /LiFePO4/, `LiFePO4 project missing in ${lang}`);
  }
});

test("TC-AUTO-04: Security and privacy rules (no PII, no bolt.new links, safe target=_blank)", () => {
  const combined = `${html}\n${i18nCode}\n${appCode}`;
  assert.doesNotMatch(combined, /bolt\.new\/static/i, "No third-party bolt.new asset links");
  assert.doesNotMatch(combined, /\+7[\s-]?\(?\d{3}\)?[\s-]?\d{3}/, "No phone numbers exposed");

  const blankLinks = [...html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)].map((m) => m[0]);
  for (const tag of blankLinks) {
    assert.match(tag, /rel="noopener noreferrer"/, `External link missing rel="noopener noreferrer": ${tag}`);
  }
});

test("TC-AUTO-05: Runtime language switching, persistence, and invalid-locale fallback", () => {
  const storage = new Map();
  const docAttrs = { "data-theme": "light", lang: "en" };
  const langButtons = ["kk", "ru", "en"].map((code) => ({
    dataset: { lang: code },
    attrs: {},
    setAttribute(k, v) { this.attrs[k] = v; },
    addEventListener() {}
  }));

  const ctx = {
    window: {},
    navigator: { language: "kk-KZ" },
    localStorage: {
      getItem: (k) => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => storage.set(k, String(v))
    },
    document: {
      title: "",
      documentElement: {
        getAttribute: (k) => docAttrs[k] || null,
        setAttribute: (k, v) => { docAttrs[k] = v; }
      },
      querySelectorAll: (sel) => (sel === ".lang-btn" ? langButtons : []),
      getElementById: () => null
    },
    setTimeout
  };

  vm.createContext(ctx);
  vm.runInContext(i18nCode, ctx);
  vm.runInContext(appCode, ctx);

  // Auto-detected Kazakh from navigator.language
  assert.equal(docAttrs.lang, "kk");
  assert.equal(storage.get("lang"), "kk");

  // Switch to Russian
  ctx.applyLang("ru");
  assert.equal(docAttrs.lang, "ru");
  assert.equal(storage.get("lang"), "ru");

  // Invalid language code must fall back to English
  ctx.applyLang("xx");
  assert.equal(docAttrs.lang, "en");
  assert.equal(storage.get("lang"), "en");
});