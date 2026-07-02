// language.js — troca de idioma sem recarregar a página
import { getItem, setItem } from "./storage.js";

const LANG_KEY = "bp-lang";
const SUPPORTED = ["pt", "en", "es"];
const DEFAULT_LANG = "pt";
const cache = {};

function getByPath(obj, path) {
  return path
    .split(".")
    .reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
}

async function loadLocale(lang) {
  if (cache[lang]) return cache[lang];
  const res = await fetch(`locales/${lang}.json`);
  if (!res.ok) throw new Error(`Não foi possível carregar locales/${lang}.json`);
  const data = await res.json();
  cache[lang] = data;
  return data;
}

function applyTranslations(dict) {
  document.documentElement.setAttribute("lang", dict.html_lang || "pt-BR");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = getByPath(dict, el.getAttribute("data-i18n"));
    if (value === undefined) return;
    if (el.hasAttribute("data-i18n-html")) {
      el.innerHTML = value;
    } else {
      el.textContent = value;
    }
  });

  document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    const spec = el.getAttribute("data-i18n-attr");
    spec.split(";").forEach((pair) => {
      const [attr, path] = pair.split(":").map((s) => s.trim());
      if (!attr || !path) return;
      const value = getByPath(dict, path);
      if (value !== undefined) el.setAttribute(attr, value);
    });
  });

  if (dict.meta_title) document.title = dict.meta_title;
}

export async function setLanguage(lang) {
  const target = SUPPORTED.includes(lang) ? lang : DEFAULT_LANG;

  let dict;
  try {
    dict = await loadLocale(target);
  } catch (err) {
    console.error(err);
    if (target !== DEFAULT_LANG) {
      return setLanguage(DEFAULT_LANG);
    }
    return;
  }

  applyTranslations(dict);
  setItem(LANG_KEY, target);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.dataset.lang === target;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

export function getPreferredLanguage() {
  const saved = getItem(LANG_KEY);
  if (saved && SUPPORTED.includes(saved)) return saved;
  const navLang = (navigator.language || DEFAULT_LANG).slice(0, 2).toLowerCase();
  return SUPPORTED.includes(navLang) ? navLang : DEFAULT_LANG;
}

export function initLanguage() {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });
  return setLanguage(getPreferredLanguage());
}
