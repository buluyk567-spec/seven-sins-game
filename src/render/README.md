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
