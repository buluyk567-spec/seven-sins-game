# Render

Rendering responsibilities belong here: renderer adapter, canvas or engine integration, camera, sprite batching, animation playback, and visual effects.

The actual renderer is intentionally undecided. Evaluate a small prototype and low-spec performance before committing to native Canvas, Phaser, or another option. Rendering code must not own quest, combat, or persistent world rules.
