# Render

Rendering responsibilities belong here: renderer adapter, canvas or engine integration, camera, sprite batching, animation playback, and visual effects.

## M1 Canvas 2D experiment

The current opening-area prototype uses a small native Canvas 2D renderer under prototype/. It is an evaluation experiment for:
- crisp low-resolution pixel rendering;
- layered parallax and a side-scrolling camera;
- a lightweight environment scene;
- renderer integration with the modular browser shell.

This does **not** lock the final engine or renderer choice. D-006 remains pending evaluation. Compare this experiment against Phaser or another 2D option after movement, browser compatibility, and low-spec performance have been checked.

Rendering code must not own quest, combat, inventory, or persistent world rules. Placeholder scenery and the anonymous player silhouette are not final game assets.

## Provisional Classic protagonist sprite

The M1 scene now draws a provisional Style A — Classic protagonist directly through pixel-sized Canvas 2D blocks: silver hair, dark armor, and a long black/crimson cape. Subtle idle/cape motion, walk-step variation, airborne pose variation, and left/right mirroring are included as an early test. It is not a final asset or production spritesheet; pixel density, sprite dimensions, frame animation, layer separation, and cape behavior remain subject to browser review and user feedback.
