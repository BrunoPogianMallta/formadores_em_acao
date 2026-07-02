// navigation.js — sincroniza abas, explorador lateral e scrollspy
export function initNavigation() {
  const sections = document.querySelectorAll(".section");
  const tabs = document.querySelectorAll(".tab");
  const fileButtons = document.querySelectorAll(".file-item button");
  const titlebarFile = document.getElementById("titlebarFile");
  const statusFile = document.getElementById("statusFile");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");
  const menuToggle = document.getElementById("menuToggle");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setActive(id) {
    tabs.forEach((t) => t.classList.toggle("active", t.dataset.target === id));
    fileButtons.forEach((f) => f.classList.toggle("active", f.dataset.target === id));

    const activeFile = document.querySelector(`.file-item button[data-target="${id}"]`);
    const name = activeFile ? activeFile.dataset.file : id;
    if (titlebarFile) titlebarFile.textContent = name;
    if (statusFile) statusFile.textContent = name;
  }

  function closeDrawer() {
    sidebar?.classList.remove("open");
    overlay?.classList.remove("show");
  }

  function openDrawer() {
    sidebar?.classList.add("open");
    overlay?.classList.add("show");
  }

  function goTo(id) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
    closeDrawer();
  }

  tabs.forEach((t) => t.addEventListener("click", () => goTo(t.dataset.target)));
  fileButtons.forEach((f) => f.addEventListener("click", () => goTo(f.dataset.target)));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
  }

  menuToggle?.addEventListener("click", () => {
    sidebar?.classList.contains("open") ? closeDrawer() : openDrawer();
  });
  overlay?.addEventListener("click", closeDrawer);
}
