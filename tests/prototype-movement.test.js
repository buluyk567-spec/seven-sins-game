import test from "node:test";
import assert from "node:assert/strict";
import {
  createPlayerState,
  updatePlayer,
  PLAYER_MOTION
} from "../src/systems/prototype/player-movement.js";
import { getCameraX } from "../src/render/prototype/camera.js";

test("player moves right and updates facing", () => {
  const player = createPlayerState({ x: 20, groundY: 100 });
  updatePlayer(player, { right: true }, 1 / 10, { groundY: 100, worldMaxX: 500 });
  assert.ok(Math.abs(player.x - (20 + PLAYER_MOTION.moveSpeed / 10)) < 1e-9);
  assert.equal(player.facing, 1);
});

test("player can jump from the ground", () => {
  const player = createPlayerState({ x: 20, groundY: 100 });
  updatePlayer(player, { jumpPressed: true }, 1 / 60, { groundY: 100, worldMaxX: 500 });
  assert.equal(player.grounded, false);
  assert.ok(player.y < 72);
  assert.ok(player.vy < 0);
});

test("player cannot trigger a second jump while airborne", () => {
  const player = createPlayerState({ x: 20, groundY: 100 });
  updatePlayer(player, { jumpPressed: true }, 1 / 60, { groundY: 100, worldMaxX: 500 });
  const velocityAfterFirstJump = player.vy;
  updatePlayer(player, { jumpPressed: true }, 1 / 60, { groundY: 100, worldMaxX: 500 });
  assert.ok(player.vy > velocityAfterFirstJump);
});

test("gravity returns player to the flat ground", () => {
  const player = createPlayerState({ x: 20, groundY: 100 });
  player.y = 20;
  player.grounded = false;
  for (let i = 0; i < 180; i += 1) {
    updatePlayer(player, {}, 1 / 60, { groundY: 100, worldMaxX: 500 });
  }
  assert.equal(player.y, 64);
  assert.equal(player.grounded, true);
  assert.equal(player.vy, 0);
});

test("dash moves in facing direction and is temporary", () => {
  const player = createPlayerState({ x: 20, groundY: 100 });
  updatePlayer(player, { dashPressed: true }, 1 / 10, { groundY: 100, worldMaxX: 500 });
  assert.ok(player.x > 20 + PLAYER_MOTION.moveSpeed / 10);
  assert.ok(player.dashTimer > 0);
  for (let i = 0; i < 10; i += 1) {
    updatePlayer(player, {}, 1 / 60, { groundY: 100, worldMaxX: 500 });
  }
  assert.equal(player.dashTimer, 0);
});

test("world boundary prevents player leaving the prototype area", () => {
  const player = createPlayerState({ x: 485, groundY: 100, width: 12 });
  updatePlayer(player, { right: true }, 1 / 10, { groundY: 100, worldMaxX: 500 });
  assert.equal(player.x, 488);
});

test("camera stays within world bounds and follows player", () => {
  assert.equal(getCameraX(30, 480, 2300), 0);
  const camera = getCameraX(800, 480, 2300);
  assert.ok(camera > 0);
  assert.ok(camera <= 2300 - 480);
  assert.equal(getCameraX(9999, 480, 2300), 2300 - 480);
});
