export const VIEW_WIDTH = 480;
export const VIEW_HEIGHT = 270;
export const WORLD_WIDTH = 2300;
export const GROUND_Y = 216;

const STARS = [
  [24, 22], [58, 49], [91, 18], [126, 39], [154, 15], [187, 58],
  [218, 27], [248, 46], [278, 16], [310, 34], [350, 18], [390, 63],
  [430, 20], [461, 48], [16, 83], [76, 74], [139, 92], [205, 78],
  [269, 86], [332, 76], [416, 91], [454, 108], [110, 112], [300, 105]
];

function rect(ctx, x, y, width, height, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.round(width), Math.round(height));
}

function drawMoon(ctx, x, y, dark = false) {
  const color = dark ? "#39384e" : "#e8e5d4";
  const shadow = dark ? "#222337" : "#b9bfd0";
  rect(ctx, x + 4, y, 18, 4, color);
  rect(ctx, x, y + 4, 26, 16, color);
  rect(ctx, x + 4, y + 20, 18, 4, color);
  rect(ctx, x + 5, y + 7, 5, 4, shadow);
  rect(ctx, x + 16, y + 13, 4, 3, shadow);
  if (dark) {
    rect(ctx, x + 17, y + 3, 5, 4, "#5a5268");
  } else {
    rect(ctx, x + 11, y + 5, 5, 3, "#f4f0df");
  }
}

function drawSky(ctx, time, cameraX) {
  rect(ctx, 0, 0, VIEW_WIDTH, VIEW_HEIGHT, "#171b31");
  const bands = ["#1b2038", "#20243d", "#282741", "#342b48", "#44314d"];
  bands.forEach((color, index) => rect(ctx, 0, index * 18, VIEW_WIDTH, 18, color));

  const starOffset = (cameraX * 0.025) % VIEW_WIDTH;
  for (let index = 0; index < STARS.length; index += 1) {
    const [rawX, y] = STARS[index];
    const x = (rawX - starOffset + VIEW_WIDTH) % VIEW_WIDTH;
    const twinkle = Math.floor(time / 500 + index) % 4 === 0;
    rect(ctx, x, y, twinkle ? 2 : 1, twinkle ? 2 : 1, twinkle ? "#f4eacb" : "#aeb4d1");
  }

  const moonOffset = cameraX * 0.035;
  drawMoon(ctx, 326 - moonOffset, 39, false);
  drawMoon(ctx, 394 - moonOffset, 29, true);
}

function drawMountainLayer(ctx, cameraX) {
  const offset = (cameraX * 0.13) % 520;
  ctx.fillStyle = "#29283f";
  ctx.beginPath();
  ctx.moveTo(0, 144);
  for (let x = -80; x <= VIEW_WIDTH + 80; x += 80) {
    const peakY = 102 + ((Math.floor((x + 80) / 80) * 17) % 26);
    ctx.lineTo(x - offset, peakY);
    ctx.lineTo(x + 40 - offset, 144);
  }
  ctx.lineTo(VIEW_WIDTH, 154);
  ctx.lineTo(0, 154);
  ctx.closePath();
  ctx.fill();

  rect(ctx, 0, 137, VIEW_WIDTH, 13, "#30304a");
}

function drawTree(ctx, x, baseY, scale, color, trunkColor) {
  const s = scale;
  rect(ctx, x + 7 * s, baseY - 24 * s, 5 * s, 24 * s, trunkColor);
  rect(ctx, x + 2 * s, baseY - 37 * s, 15 * s, 12 * s, color);
  rect(ctx, x - 2 * s, baseY - 30 * s, 23 * s, 10 * s, color);
  rect(ctx, x + 5 * s, baseY - 44 * s, 10 * s, 9 * s, color);
  rect(ctx, x + 4 * s, baseY - 32 * s, 5 * s, 4 * s, "#60705e");
}

function drawForest(ctx, cameraX, time) {
  const farOffset = (cameraX * 0.22) % 92;
  for (let x = -100; x < VIEW_WIDTH + 100; x += 92) {
    drawTree(ctx, x - farOffset, 164, 1.1, "#202b38", "#302d3b");
  }

  const nearOffset = (cameraX * 0.48) % 118;
  for (let x = -110; x < VIEW_WIDTH + 120; x += 118) {
    drawTree(ctx, x - nearOffset, 193, 1.55, "#17272c", "#302b35");
  }

  for (let i = 0; i < 5; i += 1) {
    const x = (i * 107 + 34 - (cameraX * 0.6) % 107 + 107) % 587 - 50;
    const blink = Math.floor(time / 420 + i * 3) % 2 === 0;
    rect(ctx, x, 165 + (i % 3) * 7, 2, 2, blink ? "#e6cf8e" : "#748b85");
  }
}

const FOREST_TREE_CROPS = [
  { x: 0, y: 128, width: 128, height: 192 },
  { x: 128, y: 128, width: 128, height: 192 },
  { x: 256, y: 128, width: 160, height: 192 },
  { x: 416, y: 128, width: 128, height: 192 }
];

function drawForestTiles(ctx, cameraX, atlas) {
  const spacing = 126;
  const offset = (cameraX * 0.24) % spacing;

  for (let index = -1; index < 7; index += 1) {
    const tree = FOREST_TREE_CROPS[(index + 8) % FOREST_TREE_CROPS.length];
    // Keep the temporary atlas on a consistent half-pixel scale while the art target is reviewed.
    const scale = 0.5;
    const width = tree.width * scale;
    const height = tree.height * scale;
    const x = index * spacing - offset - width * 0.4;
    const baseY = 185 + (index % 2) * 6;

    ctx.drawImage(
      atlas,
      tree.x,
      tree.y,
      tree.width,
      tree.height,
      Math.round(x),
      Math.round(baseY - height),
      Math.round(width),
      Math.round(height)
    );
  }
}

function drawLake(ctx, cameraX, time) {
  rect(ctx, 0, 146, VIEW_WIDTH, 71, "#25394b");
  rect(ctx, 0, 153, VIEW_WIDTH, 5, "#32475a");
  rect(ctx, 0, 168, VIEW_WIDTH, 3, "#304b5a");
  rect(ctx, 0, 187, VIEW_WIDTH, 4, "#1f3447");
  rect(ctx, 0, 204, VIEW_WIDTH, 13, "#192b3b");

  const rippleOffset = Math.floor(time / 120) % 24;
  const reflectionCenter = 342 - cameraX * 0.035;
  for (let i = 0; i < 10; i += 1) {
    const y = 157 + i * 5;
    const width = Math.max(4, 30 - i * 2);
    const shift = (rippleOffset + i * 7) % 22;
    rect(ctx, reflectionCenter - width / 2 + shift - 11, y, width, 1, i % 2 ? "#7e8793" : "#a5a68f");
  }
  for (let i = 0; i < 6; i += 1) {
    const width = 20 + i * 6;
    rect(ctx, 407 - cameraX * 0.035 - width / 2 + (rippleOffset % 8), 161 + i * 7, width, 1, "#4a586a");
  }
}

function drawShore(ctx, cameraX, atlas) {
  rect(ctx, 0, GROUND_Y, VIEW_WIDTH, VIEW_HEIGHT - GROUND_Y, "#302a31");
  if (atlas?.complete && atlas.naturalWidth > 0) {
    const startX = Math.floor(cameraX / 32) * 32;
    for (let worldX = startX; worldX < cameraX + VIEW_WIDTH + 32; worldX += 32) {
      const screenX = Math.round(worldX - cameraX);
      const tileIndex = Math.abs(Math.floor(worldX / 32)) % 3;
      const sourceX = [32, 0, 64][tileIndex];
      ctx.drawImage(atlas, sourceX, 0, 32, 32, screenX, GROUND_Y, 32, 32);
      ctx.drawImage(atlas, 0, 0, 32, 32, screenX, GROUND_Y + 32, 32, 32);
    }
  } else {
    rect(ctx, 0, GROUND_Y, VIEW_WIDTH, 5, "#53624b");
    rect(ctx, 0, GROUND_Y + 5, VIEW_WIDTH, 5, "#3e4c40");
    rect(ctx, 0, GROUND_Y + 10, VIEW_WIDTH, 18, "#3a3035");
    rect(ctx, 0, GROUND_Y + 28, VIEW_WIDTH, 26, "#28252f");

    const offset = cameraX % 64;
    for (let x = -64; x < VIEW_WIDTH + 64; x += 64) {
      const worldX = x - offset;
      rect(ctx, worldX + 8, GROUND_Y + 8, 9, 2, "#655145");
      rect(ctx, worldX + 35, GROUND_Y + 22, 13, 2, "#51414a");
      rect(ctx, worldX + 25, GROUND_Y - 3, 3, 3, "#96a06a");
      rect(ctx, worldX + 28, GROUND_Y - 5, 2, 3, "#758c5e");
      rect(ctx, worldX + 49, GROUND_Y - 2, 2, 2, "#b3a06e");
    }
  }

  // Small shoreline stones repeat with the ground; they are scenery only.
  for (let x = 20; x < VIEW_WIDTH; x += 103) {
    const sx = (x - cameraX * 0.9 % 103 + 103) % VIEW_WIDTH;
    rect(ctx, sx, GROUND_Y - 2, 5, 2, "#7b7773");
    rect(ctx, sx + 2, GROUND_Y - 4, 3, 2, "#938a80");
  }
}

export function drawWorld(ctx, cameraX, time, assets = {}) {
  const forestAtlas = assets.forest?.complete && assets.forest.naturalWidth > 0
    ? assets.forest
    : null;

  drawSky(ctx, time, cameraX);
  drawMountainLayer(ctx, cameraX);
  if (forestAtlas) drawForestTiles(ctx, cameraX, forestAtlas);
  else drawForest(ctx, cameraX, time);
  drawLake(ctx, cameraX, time);
  drawShore(ctx, cameraX, forestAtlas);
}

