export function drawPlayerPlaceholder(ctx, player, cameraX, time) {
  const x = Math.round(player.x - cameraX);
  const y = Math.round(player.y);
  const idleOffset = player.grounded ? Math.floor(Math.sin(time / 180) * 1) : 0;
  const top = y + idleOffset;

  // Temporary anonymous silhouette. This is not the final MC character design.
  ctx.fillStyle = "#171821";
  ctx.fillRect(x + 3, top, 7, 7);
  ctx.fillRect(x + 1, top + 6, 11, 13);
  ctx.fillRect(x, top + 12, 13, 10);
  ctx.fillStyle = "#29283a";
  ctx.fillRect(x + 2, top + 8, 8, 11);
  ctx.fillRect(x - 1, top + 14, 4, 7);
  ctx.fillStyle = "#b9a7d4";
  ctx.fillRect(x + (player.facing > 0 ? 8 : 3), top + 3, 2, 1);
  ctx.fillStyle = "#171821";
  ctx.fillRect(x + 2, top + 21, 4, 6);
  ctx.fillRect(x + 8, top + 21, 4, 6);
  ctx.fillStyle = "#77718b";
  ctx.fillRect(x + 1, top + 27, 5, 1);
  ctx.fillRect(x + 8, top + 27, 5, 1);
}
