import test from "node:test";
import assert from "node:assert/strict";
import { createPlayerState } from "../src/systems/prototype/player-movement.js";
import { drawPlayerClassic } from "../src/render/prototype/draw-player.js";

function createCanvasStub() {
  const calls = { fills: [], transforms: [] };
  const context = {
    fillStyle: "",
    fillRect(x, y, width, height) {
      calls.fills.push({ x, y, width, height, color: this.fillStyle });
    },
    save() {},
    restore() {},
    translate(x, y) {
      calls.transforms.push({ type: "translate", x, y });
    },
    scale(x, y) {
      calls.transforms.push({ type: "scale", x, y });
    }
  };
  return { context, calls };
}

test("Classic protagonist sprite draws detailed pixel blocks with the selected palette", () => {
  const { context, calls } = createCanvasStub();
  const player = createPlayerState({ x: 72, groundY: 216 });

  drawPlayerClassic(context, player, 0, 1000);

  assert.ok(calls.fills.length >= 55, "sprite should be composed from many pixel blocks");
  assert.ok(calls.fills.some((fill) => fill.color === "#76213f"), "crimson cape lining is present");
  assert.ok(calls.fills.some((fill) => fill.color === "#d8d7e9"), "silver hair is present");
  assert.ok(calls.fills.some((fill) => fill.color === "#292638"), "dark armor is present");
  assert.ok(calls.transforms.some((item) => item.type === "translate"));
});

test("Classic protagonist sprite mirrors when facing left", () => {
  const { context, calls } = createCanvasStub();
  const player = createPlayerState({ x: 72, groundY: 216 });
  player.facing = -1;

  drawPlayerClassic(context, player, 20, 1200);

  assert.ok(
    calls.transforms.some((item) => item.type === "scale" && item.x === -1 && item.y === 1),
    "sprite should be mirrored horizontally when facing left"
  );
});
