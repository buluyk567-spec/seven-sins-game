import test from "node:test";
import assert from "node:assert/strict";
import { createGameLoop } from "../src/core/game-loop.js";
import { createInputManager } from "../src/core/input.js";

function createFakeEventTarget() {
  const listeners = new Map();
  return {
    addEventListener(type, callback) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(callback);
    },
    removeEventListener(type, callback) {
      listeners.get(type)?.delete(callback);
    },
    dispatch(type, event = {}) {
      for (const callback of listeners.get(type) ?? []) {
        callback({ code: "", repeat: false, preventDefault() {}, ...event });
      }
    }
  };
}

test("M1 browser modules can be imported as native ES modules", async () => {
  const [game, scene, overlay, world, playerSprite, spriteAnimations] = await Promise.all([
    import("../src/core/game.js"),
    import("../src/render/prototype/opening-scene.js"),
    import("../src/ui/prototype-overlay.js"),
    import("../src/render/prototype/draw-world.js"),
    import("../src/render/prototype/draw-player.js"),
    import("../src/render/prototype/draw-player-sprite.js")
  ]);

  assert.equal(typeof game.createGameShell, "function");
  assert.equal(typeof scene.createOpeningScene, "function");
  assert.equal(typeof overlay.createPrototypeOverlay, "function");
  assert.equal(typeof world.drawWorld, "function");
  assert.equal(typeof playerSprite.drawPlayerClassic, "function");
  assert.equal(typeof spriteAnimations.drawPlayerSprite, "function");
});

test("keyboard input maps movement and consumes one-shot actions", () => {
  const target = createFakeEventTarget();
  const input = createInputManager(target);

  target.dispatch("keydown", { code: "KeyD" });
  target.dispatch("keydown", { code: "Space" });
  target.dispatch("keydown", { code: "ShiftLeft" });
  target.dispatch("keydown", { code: "KeyJ" });

  assert.deepEqual(input.read(), {
    left: false,
    right: true,
    jumpPressed: true,
    dashPressed: true,
    attackPressed: true
  });

  input.consumePressed();
  assert.deepEqual(input.read(), {
    left: false,
    right: true,
    jumpPressed: false,
    dashPressed: false,
    attackPressed: false
  });

  target.dispatch("blur");
  assert.equal(input.read().right, false);
  input.destroy();
});

test("fixed-step game loop caps large frame gaps and can stop", () => {
  const scheduled = [];
  const cancelled = [];
  let nextId = 0;
  let updates = 0;
  let renders = 0;
  let afterSteps = 0;

  const loop = createGameLoop({
    update() { updates += 1; },
    afterStep() { afterSteps += 1; },
    render() { renders += 1; },
    requestFrame(callback) {
      const id = ++nextId;
      scheduled.push({ id, callback });
      return id;
    },
    cancelFrame(id) {
      cancelled.push(id);
    }
  });

  loop.start();
  scheduled.shift().callback(0);
  scheduled.shift().callback(1000);

  assert.equal(updates, 6);
  assert.equal(afterSteps, 6);
  assert.equal(renders, 2);
  assert.equal(loop.running, true);

  loop.stop();
  assert.equal(loop.running, false);
  assert.deepEqual(cancelled, [3]);
});
