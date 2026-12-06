/* Portfolio behavior: i18n application, theme toggle, copy-to-clipboard. */
"use strict";

const STORAGE_LANG = "lang";
const STORAGE_THEME = "theme";
const SUPPORTED_LANGS = ["kk", "ru", "en"];
const DEFAULT_LANG = "en";

function storedValue(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}

function storeValue(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
}

/* ---------- i18n ---------- */
function detectLang() {
  const stored = storedValue(STORAGE_LANG);
  if (stored && SUPPORTED_LANGS.includes(stored)) return stored;
  const nav = navigator.language || "";
  const code = nav.slice(0, 2).toLowerCase();
  return SUPPORTED_LANGS.includes(code) ? code : DEFAULT_LANG;
}

function applyLang(lang) {
  if (!window.I18N) return;
  const targetLang = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
  const dict = window.I18N[targetLang] || window.I18N[DEFAULT_LANG];
  if (!dict) return;
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
  const key = el.getAttribute("data-i18n-alt");
  if (dict[key]) el.setAttribute("alt", dict[key]);
});

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
  });

  document.documentElement.setAttribute("lang", targetLang);
  document.title = dict["page.title"];

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", btn.dataset.lang === targetLang ? "true" : "false");
  });

  storeValue(STORAGE_LANG, targetLang);
}

/* ---------- Theme ---------- */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const toggle = document.getElementById("theme-toggle");
  if (toggle) toggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
  storeValue(STORAGE_THEME, theme);
}

/* ---------- Copy to clipboard ---------- */
function setupCopyButton() {
  const btn = document.getElementById("copy-handle");
  if (!btn) return;

  const restore = () => {
    const label = btn.querySelector("[data-i18n]");
    const lang = document.documentElement.lang || DEFAULT_LANG;
    const dict = (window.I18N && window.I18N[lang]) || (window.I18N && window.I18N[DEFAULT_LANG]);
    if (label && dict) label.textContent = dict["contact.copy"];
  };

  btn.addEventListener("click", async () => {
    const text = btn.dataset.clipboard || "";
    const lang = document.documentElement.lang || DEFAULT_LANG;
    const dict = (window.I18N && window.I18N[lang]) || (window.I18N && window.I18N[DEFAULT_LANG]);
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "absolute";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      try { document.execCommand("copy"); } catch (err) { /* clipboard blocked */ }
      document.body.removeChild(area);
    }
    const label = btn.querySelector("[data-i18n]");
    if (label && dict) label.textContent = dict["contact.copied"];
    setTimeout(restore, 1600);
  });
}

/* ---------- Init ---------- */
(function init() {
  const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(currentTheme);

  const toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });

  applyLang(detectLang());
  setupCopyButton();
})();

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCap = document.getElementById("lightbox-cap");
if (lightbox && lightboxImg && lightboxCap) {
  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const cap = item.querySelector("figcaption");
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCap.textContent = cap ? cap.textContent : "";
      lightbox.showModal();
    });
  });
  document.getElementById("lightbox-close")?.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.close(); });
}