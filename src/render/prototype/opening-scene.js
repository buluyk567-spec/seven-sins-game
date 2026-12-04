import { createGameLoop } from "../../core/game-loop.js";
import { createInputManager } from "../../core/input.js";
import { createPlayerState, updatePlayer, PLAYER_MOTION } from "../../systems/prototype/player-movement.js";
import { getCameraX } from "./camera.js";
import { drawPlayerPlaceholder } from "./draw-player.js";
import { drawWorld, GROUND_Y, VIEW_HEIGHT, VIEW_WIDTH, WORLD_WIDTH } from "./draw-world.js";

export function createOpeningScene(canvas, debugElement) {
  const context = canvas.getContext("2d", { alpha: false });
  if (!context) {
    throw new Error("This browser does not provide a 2D canvas context.");
  }

  canvas.width = VIEW_WIDTH;
  canvas.height = VIEW_HEIGHT;
  context.imageSmoothingEnabled = false;

  const input = createInputManager(window);
  const player = createPlayerState({ x: 72, groundY: GROUND_Y });
  let cameraX = 0;
  let fps = 0;
  let lastDebugUpdate = 0;
  let destroyed = false;

  const loop = createGameLoop({
    update(deltaSeconds) {
      updatePlayer(player, input.read(), deltaSeconds, {
        groundY: GROUND_Y,
        worldMaxX: WORLD_WIDTH
      });
    },
    afterStep() {
      input.consumePressed();
    },
    render(_alpha, frameDelta) {
      const targetCamera = getCameraX(
        player.x + player.width / 2,
        VIEW_WIDTH,
        WORLD_WIDTH
      );
      cameraX += (targetCamera - cameraX) * 0.16;

      const now = performance.now();
      if (frameDelta > 0) {
        const currentFps = 1 / frameDelta;
        fps = fps === 0 ? currentFps : fps * 0.88 + currentFps * 0.12;
      }

      drawWorld(context, cameraX, now);
      drawPlayerPlaceholder(context, player, cameraX, now);

      if (debugElement && now - lastDebugUpdate > 100) {
        debugElement.textContent =
          "FPS " + Math.round(fps) +
          "  ·  WORLD X " + Math.round(player.x) +
          "  ·  CAMERA X " + Math.round(cameraX) +
          "  ·  GROUND " + Math.round(GROUND_Y) +
          "  ·  DASH " + PLAYER_MOTION.dashDuration.toFixed(2) + "s";
        lastDebugUpdate = now;
      }
    }
  });

  function handleVisibilityChange() {
    if (document.hidden) input.consumePressed();
  }

  document.addEventListener("visibilitychange", handleVisibilityChange);
  loop.start();

  return {
    destroy() {
      if (destroyed) return;
      destroyed = true;
      loop.stop();
      input.destroy();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    }
  };
}
