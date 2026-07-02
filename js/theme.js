// theme.js — controla o tema claro/escuro
import { getItem, setItem } from "./storage.js";

const THEME_KEY = "bp-theme";

function systemPrefersLight() {
  return window.matchMedia("(prefers-color-scheme: light)").matches;
}

export function getPreferredTheme() {
  const saved = getItem(THEME_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return systemPrefersLight() ? "light" : "dark";
}

export function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  setItem(THEME_KEY, theme);

  const btn = document.getElementById("themeToggle");
  if (btn) {
    const icon = btn.querySelector("i");
    if (icon) {
      icon.className = theme === "light" ? "fa-solid fa-moon" : "fa-solid fa-sun";
    }
    btn.setAttribute("aria-pressed", String(theme === "light"));
  }

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute(
      "content",
      theme === "light" ? "#eef0f4" : "#14141f"
    );
  }
}

export function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(current === "light" ? "dark" : "light");
}

export function initTheme() {
  applyTheme(getPreferredTheme());

  const btn = document.getElementById("themeToggle");
  if (btn) {
    btn.addEventListener("click", toggleTheme);
  }
}
