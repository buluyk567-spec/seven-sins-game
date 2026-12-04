const PALETTE = Object.freeze({
  outline: "#100f1b",
  shadow: "#191827",
  armor: "#292638",
  armorLight: "#464155",
  steel: "#8b849d",
  steelBright: "#c3b7c9",
  cloth: "#211a2d",
  capeRed: "#76213f",
  capeBright: "#ad3658",
  capeShadow: "#431b36",
  skin: "#e0b9ae",
  skinShadow: "#a97980",
  hair: "#d8d7e9",
  hairMid: "#a5a5c4",
  hairShadow: "#666783",
  eye: "#c64c70",
  gold: "#bba17a"
});

function pixel(ctx, x, y, width, height, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), width, height);
}

function drawCape(ctx, time, moving, dashing) {
  const sway = Math.round(Math.sin(time / (moving ? 145 : 260)) * (moving ? 1 : 2));
  const dashPull = dashing ? -2 : 0;

  // Dark stepped silhouette and torn lower edge.
  pixel(ctx, -7, -35, 11, 4, PALETTE.outline);
  pixel(ctx, -11, -32, 16, 5, PALETTE.outline);
  pixel(ctx, -15, -28, 20, 5, PALETTE.outline);
  pixel(ctx, -18, -23, 21, 5, PALETTE.outline);
  pixel(ctx, -19, -18, 20, 5, PALETTE.outline);
  pixel(ctx, -17 + sway, -13, 18, 5, PALETTE.outline);
  pixel(ctx, -15 + sway + dashPull, -8, 16, 4, PALETTE.outline);
  pixel(ctx, -12 + sway + dashPull, -4, 13, 3, PALETTE.outline);
  pixel(ctx, -10 + sway + dashPull, -2, 9, 2, PALETTE.outline);

  // Black fabric, crimson lining, and small highlights.
  pixel(ctx, -7, -34, 8, 3, PALETTE.cloth);
  pixel(ctx, -11, -31, 12, 4, PALETTE.capeShadow);
  pixel(ctx, -14, -27, 15, 4, PALETTE.capeRed);
  pixel(ctx, -17, -22, 15, 4, PALETTE.capeRed);
  pixel(ctx, -16, -17, 13, 4, PALETTE.capeShadow);
  pixel(ctx, -14 + sway, -12, 11, 4, PALETTE.capeRed);
  pixel(ctx, -12 + sway + dashPull, -7, 10, 3, PALETTE.capeRed);
  pixel(ctx, -10 + sway + dashPull, -3, 7, 2, PALETTE.capeShadow);
  pixel(ctx, -19, -19, 3, 3, PALETTE.capeBright);
  pixel(ctx, -17 + sway, -11, 3, 2, PALETTE.capeBright);
  pixel(ctx, -15 + sway + dashPull, -6, 3, 2, PALETTE.capeBright);
  pixel(ctx, -11 + sway + dashPull, -2, 2, 1, PALETTE.capeBright);
  pixel(ctx, -8, -31, 2, 2, PALETTE.steel);
}

function drawLegs(ctx, step, airborne) {
  const rearY = airborne ? -1 : 0;
  const frontY = airborne ? -2 : 0;
  const rearX = -2 - step;
  const frontX = 4 + step;

  pixel(ctx, -2, -19, 10, 5, PALETTE.outline);
  pixel(ctx, -1, -18, 8, 3, PALETTE.armor);

  pixel(ctx, rearX, -15 + rearY, 4, 8, PALETTE.outline);
  pixel(ctx, rearX + 1, -14 + rearY, 2, 6, PALETTE.armorLight);
  pixel(ctx, rearX - 1, -7 + rearY, 6, 4, PALETTE.outline);
  pixel(ctx, rearX, -6 + rearY, 5, 2, PALETTE.steel);
  pixel(ctx, rearX - 1, -3 + rearY, 6, 2, PALETTE.outline);
  pixel(ctx, rearX, -3 + rearY, 4, 1, PALETTE.gold);

  pixel(ctx, frontX, -15 + frontY, 4, 8, PALETTE.outline);
  pixel(ctx, frontX + 1, -14 + frontY, 2, 6, PALETTE.armorLight);
  pixel(ctx, frontX, -12 + frontY, 4, 2, PALETTE.steel);
  pixel(ctx, frontX - 1, -7 + frontY, 7, 4, PALETTE.outline);
  pixel(ctx, frontX, -6 + frontY, 5, 2, PALETTE.armorLight);
  pixel(ctx, frontX - 1, -3 + frontY, 7, 2, PALETTE.outline);
  pixel(ctx, frontX, -3 + frontY, 5, 1, PALETTE.steelBright);
}

function drawBody(ctx, time, moving, airborne) {
  const breath = moving || airborne ? 0 : Math.round(Math.sin(time / 390));
  const y = breath + (airborne ? -1 : 0);

  pixel(ctx, -2, -31 + y, 12, 15, PALETTE.outline);
  pixel(ctx, -1, -30 + y, 10, 13, PALETTE.cloth);
  pixel(ctx, 0, -29 + y, 8, 10, PALETTE.armor);
  pixel(ctx, 1, -28 + y, 6, 3, PALETTE.armorLight);
  pixel(ctx, 0, -24 + y, 8, 2, PALETTE.steel);
  pixel(ctx, 2, -23 + y, 5, 4, PALETTE.shadow);
  pixel(ctx, 3, -22 + y, 3, 2, PALETTE.steelBright);
  pixel(ctx, -1, -20 + y, 10, 2, PALETTE.outline);
  pixel(ctx, 0, -19 + y, 8, 1, PALETTE.gold);
  pixel(ctx, 3, -19 + y, 2, 2, PALETTE.capeBright);

  // High collar and layered shoulder guard.
  pixel(ctx, -3, -35 + y, 11, 6, PALETTE.outline);
  pixel(ctx, -2, -34 + y, 9, 4, PALETTE.armor);
  pixel(ctx, -1, -33 + y, 7, 2, PALETTE.armorLight);
  pixel(ctx, 5, -32 + y, 5, 5, PALETTE.outline);
  pixel(ctx, 6, -31 + y, 3, 3, PALETTE.steel);
  pixel(ctx, 7, -30 + y, 2, 2, PALETTE.steelBright);

  // Arms and gauntlets.
  pixel(ctx, -3, -27 + y, 4, 9, PALETTE.outline);
  pixel(ctx, -2, -26 + y, 2, 7, PALETTE.armorLight);
  pixel(ctx, -3, -20 + y, 4, 3, PALETTE.steel);
  pixel(ctx, 6, -27 + y, 4, 8, PALETTE.outline);
  pixel(ctx, 7, -26 + y, 2, 6, PALETTE.armorLight);
  pixel(ctx, 6, -22 + y, 4, 3, PALETTE.steel);
  pixel(ctx, 7, -21 + y, 2, 1, PALETTE.steelBright);
  pixel(ctx, 8, -19 + y, 2, 2, PALETTE.skinShadow);
}

function drawHead(ctx, time) {
  const y = Math.round(Math.sin(time / 420));

  // Neck and side-facing face.
  pixel(ctx, 1, -36 + y, 7, 9, PALETTE.outline);
  pixel(ctx, 2, -35 + y, 6, 7, PALETTE.skin);
  pixel(ctx, 7, -33 + y, 3, 3, PALETTE.skin);
  pixel(ctx, 8, -32 + y, 2, 1, PALETTE.skinShadow);
  pixel(ctx, 2, -30 + y, 4, 2, PALETTE.skinShadow);
  pixel(ctx, 7, -33 + y, 2, 1, PALETTE.eye);
  pixel(ctx, 8, -33 + y, 1, 1, PALETTE.steelBright);

  // Silver hair silhouette, stepped locks, and fringe.
  pixel(ctx, -1, -39 + y, 8, 5, PALETTE.outline);
  pixel(ctx, 0, -42 + y, 7, 5, PALETTE.outline);
  pixel(ctx, 2, -44 + y, 5, 4, PALETTE.outline);
  pixel(ctx, -2, -38 + y, 4, 5, PALETTE.outline);
  pixel(ctx, -3, -35 + y, 4, 4, PALETTE.outline);
  pixel(ctx, 0, -41 + y, 6, 4, PALETTE.hair);
  pixel(ctx, 2, -43 + y, 4, 3, PALETTE.hair);
  pixel(ctx, -1, -38 + y, 7, 4, PALETTE.hairMid);
  pixel(ctx, -2, -36 + y, 4, 3, PALETTE.hairMid);
  pixel(ctx, 4, -39 + y, 5, 3, PALETTE.hair);
  pixel(ctx, 5, -37 + y, 4, 3, PALETTE.hairShadow);
  pixel(ctx, 3, -40 + y, 2, 2, PALETTE.hair);
  pixel(ctx, -2, -40 + y, 3, 2, PALETTE.hair);
  pixel(ctx, 1, -43 + y, 2, 1, PALETTE.steelBright);
  pixel(ctx, 5, -38 + y, 4, 3, PALETTE.hairMid);
  pixel(ctx, 7, -36 + y, 2, 3, PALETTE.hair);
  pixel(ctx, 8, -35 + y, 2, 2, PALETTE.hairShadow);
}

export function drawPlayerClassic(ctx, player, cameraX, time) {
  const screenCenterX = Math.round(player.x + player.width / 2 - cameraX);
  const feetY = Math.round(player.y + player.height);
  const moving = player.grounded && Math.abs(player.vx) > 5;
  const airborne = !player.grounded;
  const dashing = player.dashTimer > 0;
  const step = moving ? Math.round(Math.sin(time / (dashing ? 32 : 82)) * 2) : 0;

  ctx.save();
  ctx.translate(screenCenterX, feetY);
  if (player.facing < 0) ctx.scale(-1, 1);

  drawCape(ctx, time, moving, dashing);
  drawLegs(ctx, step, airborne);
  drawBody(ctx, time, moving, airborne);
  drawHead(ctx, time);

  ctx.restore();
}
