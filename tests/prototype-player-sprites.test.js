import test from "node:test";
import assert from "node:assert/strict";
import { createPlayerState } from "../src/systems/prototype/player-movement.js";
import {
  getAnimationFrame,
  getSpriteFrameRect,
  resolvePlayerAnimation,
  drawPlayerSprite
} from "../src/render/prototype/draw-player-sprite.js";

test("player sprite animation follows idle, run, jump, and attack states", () => {
  const player = createPlayerState({ x: 0, groundY: 100 });
  assert.equal(resolvePlayerAnimation(player), "idle");

  player.vx = 80;
  assert.equal(resolvePlayerAnimation(player), "run");

  player.vx = 0;
  player.grounded = false;
  assert.equal(resolvePlayerAnimation(player), "jump");

  player.grounded = true;
  assert.equal(resolvePlayerAnimation(player, { attackTimer: 0.3 }), "attack");
});

test("sprite frame timing loops movement and clamps one-shot attacks", () => {
  assert.equal(getAnimationFrame("idle", 0), 0);
  assert.equal(getAnimationFrame("idle", 170), 1);
  assert.equal(getAnimationFrame("run", 1000), 3);
  assert.equal(getAnimationFrame("attack", 900), 5);
});

test("sprite atlas frame rectangles use the declared 64x64 grid", () => {
  assert.deepEqual(getSpriteFrameRect("run", 4), {
    sx: 64,
    sy: 64,
    sw: 64,
    sh: 64
  });
  assert.deepEqual(getSpriteFrameRect("jump", 3), {
    sx: 64,
    sy: 64,
    sw: 64,
    sh: 64
  });
  assert.deepEqual(getSpriteFrameRect("attack", 5), {
    sx: 320,
    sy: 0,
    sw: 64,
    sh: 64
  });
});

test("loaded sprite sheet draws from the selected source frame and mirrors left", () => {
  const calls = [];
  const context = {
    save() {},
    restore() {},
    translate(x, y) { calls.push({ type: "translate", x, y }); },
    scale(x, y) { calls.push({ type: "scale", x, y }); },
    drawImage(...args) { calls.push({ type: "drawImage", args }); }
  };
  const player = createPlayerState({ x: 30, groundY: 100 });
  player.facing = -1;
  const assets = {
    attack: { complete: true, naturalWidth: 384, naturalHeight: 64 }
  };

  drawPlayerSprite(context, player, 0, 500, assets, {
    attackTimer: 0.5,
    attackElapsedMs: 450
  });

  const drawCall = calls.find((item) => item.type === "drawImage");
  assert.ok(drawCall);
  assert.equal(drawCall.args[1], 320);
  assert.ok(calls.some((item) => item.type === "scale" && item.x === -1 && item.y === 1));
});
