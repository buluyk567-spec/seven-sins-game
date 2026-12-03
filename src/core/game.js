import { PROJECT_NAME, PROJECT_STAGE, PROJECT_VERSION } from "./config.js";

/**
 * Mounts the temporary project-foundation screen.
 * This is a bootstrap check, not a gameplay renderer or playable game scene.
 */
export function createGameShell(root) {
  if (!(root instanceof HTMLElement)) {
    throw new TypeError('Expected the application root element "#app".');
  }

  const main = document.createElement("main");
  main.className = "foundation-card";
  main.setAttribute("aria-labelledby", "game-title");

  const eyebrow = document.createElement("p");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = PROJECT_STAGE.toUpperCase();

  const title = document.createElement("h1");
  title.id = "game-title";
  title.textContent = "Seven Sins";

  const subtitle = document.createElement("p");
  subtitle.className = "subtitle";
  subtitle.textContent = "The Fractured Soul";

  const description = document.createElement("p");
  description.className = "status";
  description.textContent = "Modular runtime bootstrap is ready. Gameplay systems have not been implemented yet.";

  const version = document.createElement("p");
  version.className = "version";
  version.textContent = PROJECT_VERSION + " · " + PROJECT_NAME;

  main.append(eyebrow, title, subtitle, description, version);
  root.replaceChildren(main);

  return {
    version: PROJECT_VERSION,
    stage: PROJECT_STAGE,
    destroy() {
      root.replaceChildren();
    }
  };
}
