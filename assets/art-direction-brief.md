# Act 1 pixel-art brief — draft visual target

**Status:** prototype direction for review; not final character or world canon.

## Frame and camera

- Side-view 2D exploration and combat.
- Prototype logical viewport: 480×270 px (16:9), Canvas 2D experiment; renderer is not locked.
- Keep nearest-neighbour/pixelated output and an integer destination scale where possible.
- Environment tiles use a 32×32 source grid. Temporary hero animation sheets use 64×64 frames.
- Horizontal camera follows the player. Layers may use modest parallax; collision remains aligned to world tiles, never baked into artwork.

## Visual mood

- Opening: quiet, uncanny night at Mirror Lake; two moons, cold indigo/blue distance, muted forest, pale warm highlights for points of interest.
- Prioritize silhouette and value separation: playable ground and character must read against the lake/forest even at the logical viewport.
- Pixel clusters stay deliberate and crisp; avoid smoothing, photographic texture, or highly blended gradients in world sprites.
- This first pass combines a hand-drawn code backdrop with a sourced forest atlas as a layout/mood experiment. Its colors are not a locked palette.

## Asset status and next decision

- `forest-pixel-thekingphoenix/` provides CC0 ground/trees for the temporary forest pass.
- `sprites/player/placeholder-tbbk/` provides a CC0 side-view animation placeholder (idle/run/attack/jump); this is not the canonical MC design.
- Review the scene at logical size first. Then approve or replace the environment style and the protagonist silhouette before producing more asset families.
- Record each replacement's source, license, dimensions, palette, frame layout, pivot, and runtime status in `asset-manifest.json`.

## Production target recommendation

Start with a compact Act 1 slice of four local scenes—Whispering Glade, forest route, village, cave/boss room—plus one optional branch. Load only the current scene and its immediate neighbor, persist the state before transitions, and unload distant scenes. Estimate 30–60 minutes for the first clear; tune area size and quest count after movement, combat, and dialogue are playable.

