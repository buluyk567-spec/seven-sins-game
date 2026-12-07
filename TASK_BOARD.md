# PROJECT TASK BOARD

**Current project version:** v0.003  
**Current milestone:** M1 — Core Prototype (first visual/movement experiment)  
**Milestone status:** First Canvas 2D opening-area experiment implemented and committed; browser playtest and renderer evaluation still required. The final engine remains undecided.

## Completed — v0.001 Project Foundation
- [x] Create modular source and asset directory structure.
- [x] Establish index.html as the browser entry point.
- [x] Add a minimal native ES-module bootstrap screen.
- [x] Separate data, state, systems, core, rendering, UI, and assets.
- [x] Add project context, changelog, decisions, and task board.
- [x] Document versioning and repository handoff rules.
- [x] Preserve existing design documents and unresolved review items.

## v0.002 — Entity Schema & Validation

### Completed implementation
- [x] Define schema version 1 and stable ID/reference structure.
- [x] Define data/state contracts for player, items, equipment, weapons, enemies, bosses, regions, companions, quests, and world state.
- [x] Implement entity and dataset validator.
- [x] Add Node built-in test suite and GitHub Actions workflow.
- [x] Verify schema validation in GitHub Actions run #21.

## v0.003 — Data Catalog

### Completed
- [x] Populate seven canonical Sin definitions.
- [x] Populate six canonical Kingdom definitions.
- [x] Populate 15 SS, 10 SSS, and 5 L weapon definitions.
- [x] Verify high-tier weapon catalog and guardrails in [GitHub Actions run #63](https://github.com/buluyk567-spec/seven-sins-game/actions/runs/47258703636).
- [x] Add ITEM_SYSTEM_DESIGN.md v1.1 revised draft only; item/equipment JSON catalog remains pending.

## M1 — Core Prototype: first playable visual experiment

### Implemented in this iteration
- [x] Replace the foundation card with a full-screen 16:9 opening-area prototype.
- [x] Add a native Canvas 2D rendering experiment without locking D-006.
- [x] Render the Whispering Glade / Mirror Lake opening atmosphere with two moons and layered forest silhouettes.
- [x] Add a temporary anonymous player silhouette, explicitly not the final MC design.
- [x] Add keyboard movement, jump, gravity, flat-ground collision, world bounds, and a temporary ground-dash test.
- [x] Add camera follow and a small fixed-step game loop.
- [x] Add location label, control hints, and F3 diagnostic overlay.
- [x] Add Node tests for movement and camera boundaries.

### Still required before M1 acceptance
- [ ] Open the latest main build in a browser and test movement/jump/dash with keyboard.
- [ ] Check pixel scaling and readability at common desktop resolutions.
- [ ] Evaluate camera smoothing, input on focus loss, and frame pacing through a real browser playtest.
- [ ] Compare Canvas 2D experiment against a 2D engine before deciding D-006.
- [ ] Decide whether dash remains a player ability; current dash is only a placeholder input test.
- [ ] Replace placeholder silhouette and scenery only after visual direction and character design are reviewed.

## Later roadmap
- M2: Tile world, collision, mining, placement, and chunk foundation.
- M3: Inventory, item pickup, gathering, and crafting loop.
- M4: Combat, hitboxes, damage, and enemy behavior.
- M5: Seven Sins switching and one representative skill.
- M6: Complete Forest of Whispers vertical slice.
- M7+: narrative, companion, world expansion, progression, endings, and polish.

## Open decisions to preserve
- Rendering engine/framework and build tooling (D-006).
- Final MC visual design and sprite sheet.
- Dash as a canonical player ability.
- Player physics tuning and terrain/platform collision.
- Active companion party slots.
- Sin Meter versus Sin Alignment/Dominance.
- Seven Keys, Diary page distribution, Moral Compass, and unresolved ending/boss conditions.
- Item-system questions listed in ITEM_SYSTEM_DESIGN.md.

## M1 — Classic protagonist sprite experiment — 2026-12-04

### Implemented
- [x] Replace the anonymous silhouette with a provisional Style A — Classic protagonist sprite drawn directly from pixel-sized Canvas 2D blocks.
- [x] Add silver hair, dark armor, and a long black/crimson cape based on the user-approved visual direction.
- [x] Add subtle idle breathing, cape sway, walk-step variation, airborne pose variation, and left/right mirroring.
- [x] Add automated tests for sprite drawing, selected palette colors, and facing direction.

### Still required
- [ ] Review the sprite at actual browser size and compare the silhouette/cape with the approved character concept.
- [ ] Tune proportions and colors from user feedback.
- [ ] Create dedicated frame-based Idle and Walk animations only after the base sprite is accepted.
- [ ] Test browser movement and rendering at desktop resolutions.

## Pixler API integration — first protagonist test
- [x] Add a secret-based GitHub Actions workflow for Pixler.
- [x] Add a Node.js request runner using the documented REST API (quota check, one generation, polling, PNG download, metadata).
- [x] Restrict the initial test to one 128×128 transparent sprite and one image credit.
- [x] Confirm the repository PIXLER_API_KEY secret is visible to the workflow (masked in logs).
- [x] Confirm one 128×128 transparent protagonist concept sprite generated and committed successfully after the output-directory validation fix.
- [ ] Review assets/characters/protagonist/tests/protagonist-style-a-test.png before approving artwork.
- [ ] Do not automatically use generated artwork in runtime until the project owner approves it.


## Agent Skills Library — 2026-12-05

- [x] Audit the user-provided 79-skill game-dev agent collection and its Apache-2.0 license/notice.
- [x] Add the router and 18 relevant engine-neutral discipline, RPG/platformer, and workflow skills under `.agents/skills/`.
- [x] Record upstream source snapshot and retain LICENSE/NOTICE.
- [x] Keep engine-specific skill bundles out until D-006 is decided.
- [ ] Consult the router and only the relevant skills on future game-development tasks; read deeper references on demand.


## M1 — Free animated hero placeholder — 2026-12-05

### Implemented
- [x] Vendor tbbk Hero Swordsman 64×64 sprite sheets under `assets/sprites/player/placeholder-tbbk/`.
- [x] Retain CC0 license, source URL, creator credit, pinned source mirror commit, and animation metadata.
- [x] Render idle, run, jump/fall, and attack frames in the existing Canvas 2D prototype.
- [x] Add temporary J-key attack animation test; keep the existing A/D, arrows, Space, Shift, and F3 controls.
- [x] Keep the imported swordsman explicitly marked as a temporary placeholder, not canonical protagonist art.
- [x] Add animation-frame and source-rectangle tests.
- [ ] Browser-test sprite scale, foot anchoring, facing, and animation timing in the actual running prototype.
- [ ] Source a visually coherent forest/tileset pack and replace the procedural environment after asset compatibility review.
- [ ] Add enemy animation sheets from a compatible free pack before implementing combat hitboxes.


## Current player direction — 2026-12-06

- [x] Sinkronkan GDD/World Building dengan Honor endings dan guardian-key room discovery.
- [ ] Pemain memilih asal-usul MC dari DESIGN_REVIEW.md sebelum dialog Act 1 ditulis.
- [ ] Kunci beat sheet, batas area playable, daftar quest, bobot Honor, dan budget aset (A0).
- [ ] Evaluasi engine/rendering sebelum scene produksi (D-006).
- [ ] Implementasikan Act 1 sesuai tahap A1–A8 setelah A0 terkunci.
- [ ] Selaraskan schema/validator yang masih memuat field Moral Compass menjadi Honor 0–100 sebelum ending logic dibuat.
- [x] Catat asal MC A, Honor awal 50, band ending, akses guardian/key, dan aturan tantangan boss tanpa rank gate.
- [x] Perbarui alur The Devourer: satu karakter, Nosferatum → The Scar, rematch tidak menunggu empat L weapon.
- [x] Tentukan usulan loading scene/area lokal untuk dunia side-view dan scope kompak Act 1.
- [ ] Tetapkan guardian dan kunci bagi boss Act 1; jangan membuat region gate.

Target 20 region/endgame tetap visi masa depan. Visual runtime sekarang adalah eksperimen dan bukan patokan desain final.

