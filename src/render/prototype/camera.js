export function getCameraX(playerCenterX, viewportWidth, worldWidth, followRatio = 0.42) {
  const maxCameraX = Math.max(0, worldWidth - viewportWidth);
  const targetX = playerCenterX - viewportWidth * followRatio;
  return Math.max(0, Math.min(maxCameraX, targetX));
}
