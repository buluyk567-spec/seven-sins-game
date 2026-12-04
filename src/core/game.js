import { PROJECT_NAME, PROJECT_VERSION } from "./config.js";
import { createOpeningScene } from "../render/prototype/opening-scene.js";
import { createPrototypeOverlay } from "../ui/prototype-overlay.js";

/**
 * Mounts the M1 opening-area movement prototype.
 * Canvas 2D is an evaluation experiment, not a final engine decision.
 */
export function createGameShell(root) {
  if (!(root instanceof HTMLElement)) {
    throw new TypeError('Expected the application root element "#app".');
  }

  const shell = document.createElement("main");
  shell.className = "game-shell";
  shell.setAttribute("aria-label", PROJECT_NAME);

  const stage = document.createElement("section");
  stage.className = "game-stage";
  stage.setAttribute("aria-label", "Whispering Glade prototype scene");

  const canvas = document.createElement("canvas");
  canvas.className = "game-canvas";
  canvas.setAttribute(
    "aria-label",
    "Pixel-art prototype scene at Mirror Lake. Use A and D or arrow keys to move, Space to jump, and Shift to test dash."
  );
  canvas.setAttribute("role", "img");

  stage.append(canvas);
  shell.append(stage);
  root.replaceChildren(shell);

  let overlay;
  let scene;

  try {
    overlay = createPrototypeOverlay(stage);
    scene = createOpeningScene(canvas, overlay.debugElement);
  } catch (error) {
    overlay?.destroy();
    root.replaceChildren();
    throw error;
  }

  return {
    version: PROJECT_VERSION,
    stage: "M1 Core Prototype",
    rendererExperiment: "Canvas 2D",
    destroy() {
      scene.destroy();
      overlay.destroy();
      root.replaceChildren();
    }
  };
}
