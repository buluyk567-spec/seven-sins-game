import { createGameShell } from "./core/game.js";

const root = document.querySelector("#app");

try {
  createGameShell(root);
} catch (error) {
  console.error("[Seven Sins] Failed to initialize the foundation shell:", error);

  if (root) {
    root.innerHTML =
      '<main class="foundation-card foundation-card--error" role="alert">' +
      '<p class="eyebrow">INITIALIZATION ERROR</p>' +
      '<h1>Seven Sins</h1>' +
      '<p class="status">The foundation shell could not start. Check the browser console for details.</p>' +
      '</main>';
  }
}
