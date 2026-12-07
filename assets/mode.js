import { ui } from "./i18n.mjs";

(() => {
  const key = "cosmik.reading-mode.v1";
  const system = matchMedia("(prefers-color-scheme: dark)");
  let preferred;
  try { preferred = localStorage.getItem(key); } catch { /* Use the system mode. */ }
  const getMode = () => preferred === "light" || preferred === "dark" ? preferred : system.matches ? "dark" : "light";
  const update = () => { document.documentElement.dataset.mode = getMode(); };
  update();
  document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("reading-mode");
    const render = () => {
      update();
      if (button) button.textContent = getMode() === "dark" ? ui("Mode clair") : ui("Mode sombre");
    };
    if (button) {
      button.hidden = false;
      button.addEventListener("click", () => {
        preferred = getMode() === "dark" ? "light" : "dark";
        try { localStorage.setItem(key, preferred); } catch { /* Keep it for this page. */ }
        render();
      });
    }
    system.addEventListener("change", render);
    window.addEventListener("storage", event => {
      if (event.key === key || event.key === null) {
        preferred = event.newValue;
        render();
      }
    });
    window.addEventListener("pageshow", render);
    render();
  });
})();
