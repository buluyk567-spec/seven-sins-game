export const PLAYER_MOTION = Object.freeze({
  moveSpeed: 82,
  jumpSpeed: 205,
  gravity: 560,
  dashSpeed: 225,
  dashDuration: 0.14,
  groundY: 216,
  worldMaxX: 2200
});

/**
 * Temporary movement state for the M1 browser prototype.
 * This is deliberately separate from the future canonical PlayerState.
 */
export function createPlayerState({
  x = 72,
  groundY = PLAYER_MOTION.groundY,
  width = 16,
  height = 36
} = {}) {
  return {
    x,
    y: groundY - height,
    vx: 0,
    vy: 0,
    width,
    height,
    facing: 1,
    grounded: true,
    dashTimer: 0,
    dashDirection: 1
  };
}

/**
 * Minimal M1 movement experiment: horizontal movement, jump, gravity,
 * flat-ground collision, world bounds, and a temporary ground-dash input.
 * Dash is a placeholder for testing responsiveness, not a locked ability.
 */
export function updatePlayer(player, input, deltaSeconds, options = {}) {
  if (!Number.isFinite(deltaSeconds) || deltaSeconds < 0) {
    throw new TypeError("deltaSeconds must be a finite non-negative number.");
  }

  const groundY = options.groundY ?? PLAYER_MOTION.groundY;
  const worldMinX = options.worldMinX ?? 0;
  const worldMaxX = options.worldMaxX ?? PLAYER_MOTION.worldMaxX;
  const direction = Number(Boolean(input.right)) - Number(Boolean(input.left));

  if (direction !== 0) {
    player.facing = direction;
  }

  if (input.dashPressed && player.grounded && player.dashTimer <= 0) {
    player.dashDirection = direction || player.facing || 1;
    player.dashTimer = PLAYER_MOTION.dashDuration;
    player.vy = 0;
  }

  if (player.dashTimer > 0) {
    player.vx = player.dashDirection * PLAYER_MOTION.dashSpeed;
    player.x += player.vx * deltaSeconds;
    player.dashTimer = Math.max(0, player.dashTimer - deltaSeconds);
    player.y = groundY - player.height;
    player.vy = 0;
    player.grounded = true;
  } else {
    player.vx = direction * PLAYER_MOTION.moveSpeed;

    if (input.jumpPressed && player.grounded) {
      player.vy = -PLAYER_MOTION.jumpSpeed;
      player.grounded = false;
    }

    if (!player.grounded) {
      player.vy += PLAYER_MOTION.gravity * deltaSeconds;
      player.y += player.vy * deltaSeconds;
    }
    player.x += player.vx * deltaSeconds;

    const floorY = groundY - player.height;
    if (player.y >= floorY) {
      player.y = floorY;
      player.vy = 0;
      player.grounded = true;
    }
  }

  player.x = Math.max(worldMinX, Math.min(worldMaxX - player.width, player.x));
  return player;
}
