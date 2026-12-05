import { drawPlayerClassic } from "./draw-player.js";

export const PLAYER_SPRITE_ANIMATIONS = Object.freeze({
  idle: Object.freeze({ frames: 2, columns: 1, rows: 2, fps: 6, loop: true }),
  run: Object.freeze({ frames: 9, columns: 3, rows: 3, fps: 12, loop: true }),
  attack: Object.freeze({ frames: 6, columns: 6, rows: 1, fps: 12, loop: false }),
  jump: Object.freeze({ frames: 4, columns: 2, rows: 2, fps: 10, loop: false })
});

const FRAME_WIDTH = 64;
const FRAME_HEIGHT = 64;
const ASSET_ROOT = "./assets/sprites/player/placeholder-tbbk/";

const SPRITE_FILES = Object.freeze({
  idle: "hero_swordsman_idle.png",
  run: "hero_swordsman_run.png",
  attack: "hero_swordsman_attack.png",
  jump: "hero_swordsman_jump_and_fall.png"
});

/** Load the placeholder sprite sheets without adding a runtime dependency. */
export function createPlayerSpriteAssets(ImageClass = globalThis.Image) {
  if (typeof ImageClass !== "function") return {};

  const assets = {};
  for (const [name, filename] of Object.entries(SPRITE_FILES)) {
    const image = new ImageClass();
    image.src = ASSET_ROOT + filename;
    assets[name] = image;
  }
  return assets;
}

export function resolvePlayerAnimation(player, { attackTimer = 0 } = {}) {
  if (attackTimer > 0) return "attack";
  if (!player.grounded) return "jump";
  if (player.dashTimer > 0 || Math.abs(player.vx) > 5) return "run";
  return "idle";
}

export function getAnimationFrame(animationName, elapsedMs) {
  const animation = PLAYER_SPRITE_ANIMATIONS[animationName];
  if (!animation) throw new RangeError("Unknown player animation: " + animationName);

  const elapsed = Math.max(0, Number.isFinite(elapsedMs) ? elapsedMs : 0);
  const rawFrame = Math.floor((elapsed / 1000) * animation.fps);
  return animation.loop
    ? rawFrame % animation.frames
    : Math.min(animation.frames - 1, rawFrame);
}

export function getSpriteFrameRect(animationName, frameIndex) {
  const animation = PLAYER_SPRITE_ANIMATIONS[animationName];
  if (!animation) throw new RangeError("Unknown player animation: " + animationName);

  const safeFrame = Math.max(0, Math.min(animation.frames - 1, Math.floor(frameIndex)));
  return {
    sx: (safeFrame % animation.columns) * FRAME_WIDTH,
    sy: Math.floor(safeFrame / animation.columns) * FRAME_HEIGHT,
    sw: FRAME_WIDTH,
    sh: FRAME_HEIGHT
  };
}

/**
 * Draws the vendored side-view placeholder. Until its PNGs finish loading,
 * the previous code-drawn prototype sprite remains a safe fallback.
 */
export function drawPlayerSprite(
  context,
  player,
  cameraX,
  time,
  assets,
  { attackTimer = 0, attackElapsedMs = 0 } = {}
) {
  const animationName = resolvePlayerAnimation(player, { attackTimer });
  const image = assets?.[animationName];

  if (!image?.complete || image.naturalWidth <= 0 || typeof context.drawImage !== "function") {
    drawPlayerClassic(context, player, cameraX, time);
    return animationName;
  }

  const elapsedMs = animationName === "attack"
    ? attackElapsedMs
    : time;
  const frame = getAnimationFrame(animationName, elapsedMs);
  const source = getSpriteFrameRect(animationName, frame);
  const screenCenterX = Math.round(player.x + player.width / 2 - cameraX);
  const feetY = Math.round(player.y + player.height);

  context.save();
  context.translate(screenCenterX, feetY);
  if (player.facing < 0) context.scale(-1, 1);
  context.drawImage(
    image,
    source.sx,
    source.sy,
    source.sw,
    source.sh,
    -FRAME_WIDTH / 2,
    -FRAME_HEIGHT,
    FRAME_WIDTH,
    FRAME_HEIGHT
  );
  context.restore();

  return animationName;
}
