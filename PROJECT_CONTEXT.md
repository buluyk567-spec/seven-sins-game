# PROJECT CONTEXT — SEVEN SINS: THE FRACTURED SOUL

**Project version:** v0.003  
**Repository:** https://github.com/buluyk567-spec/seven-sins-game

Read this first when continuing the project in a new conversation. It summarizes status and navigation; it does not override detailed design documents or implemented source.

## Overview
Single-player 2D pixel-art side-scrolling dark fantasy; hybrid sandbox and Action RPG. Aethermoor has 20 main regions and six kingdoms, all geographically accessible from the beginning. Recommended levels communicate danger and are not access requirements.

## Source-of-truth order
1. Current implemented source and data.
2. DECISIONS.md for approved project/technical decisions.
3. GDD.md, WORLD_BUILDING.md, WEAPON_LOOT_DESIGN.md, and ITEM_SYSTEM_DESIGN.md for their respective design areas. ITEM_SYSTEM_DESIGN.md is a revised item design draft and does not override established canon.
4. DEVELOPMENT_ROADMAP.md for milestone sequencing and acceptance criteria.
5. DESIGN_REVIEW.md for unresolved conflicts and questions; do not silently treat these as approved.
6. PROJECT_CONTEXT.md, TASK_BOARD.md, and CHANGELOG.md for status/navigation only.

Inspect the latest main branch commit and file tree before editing. Report conflicts between authoritative sources rather than silently changing an established rule.

## Current status

### v0.001–v0.003 foundation and data
- Modular browser shell, native ES-module structure, entity schema version 1, validator, and automated Node tests exist.
- Seven Sin definitions, six Kingdom definitions, and the 30 defined SS/SSS/L weapons are catalogued.
- ITEM_SYSTEM_DESIGN.md v1.1 records the revised non-weapon item design. It is a design draft only; no item/equipment JSON has been populated.
- Last verified weapon catalog run: [GitHub Actions run #63](https://github.com/buluyk567-spec/seven-sins-game/actions/runs/47258703636), 24 tests passed.

### M1 — Core Prototype
- The former foundation card has been replaced by a full-screen opening-area Canvas 2D experiment.
- Scene: Whispering Glade at Mirror Lake in Whispering Woods, drawing on the existing World Building opening description and two-moon sky.
- Includes an anonymous placeholder player silhouette, horizontal movement, jump, gravity, flat-ground collision, world bounds, a temporary ground dash test, camera follow, and F3 diagnostics.
- Canvas 2D is an evaluation prototype only. D-006 remains pending; no final engine or framework is selected.
- Browser playtest and pixel-scaling/performance evaluation are still required before M1 can be accepted.
- The final MC sprite, final tileset, combat, HP/MP HUD, inventory, and Sin switching are not implemented.

## Architecture principles
- **Data:** static definitions of content (weapons, items, equipment, enemies, regions, dialog, quests).
- **State:** mutable playthrough facts (player stats, owned item instances, opened chests, defeated bosses, recruited companions, story flags).
- **Systems:** executable rules that read data/state and update state.
- **Core:** startup, timing, input, lifecycle coordination, and shared runtime infrastructure.
- **Render:** drawing, camera, sprites, animation, visual effects.
- **UI:** HUD, menus, dialogs, inventory, loading screens.
- **Assets:** non-code media.

Source remains modular under src/ and uses native ES modules. index.html is the browser entry point. A future build may generate a single distributable HTML file, but generated output is not editable source. No engine, framework, bundler, or third-party dependency is locked.

The M1 player movement module is a prototype-only system; it is not the canonical PlayerState or final physics rules. Renderer experiment code must remain separate from persistent world, quest, combat, and inventory rules.

## Canonical constraints to preserve
- 2D pixel-art side-scrolling dark fantasy, hybrid sandbox + Action RPG, single-player.
- All 20 main regions and six kingdoms are accessible from the beginning; recommended levels are guidance, not gates.
- Story triggers affect story/world state, not geographic access.
- Six companions may all be recruited in one playthrough; active companion party slot count is unresolved.
- Preserve approved weapon/loot progression P1–P5 and L-tier reward requirements. Boss access and reward prerequisites are separate.
- Do not guess unresolved design details; consult GDD and DESIGN_REVIEW.md.
- ITEM_SYSTEM_DESIGN.md is a revised draft and cannot overrule established canon.
- M1 visual elements are placeholders except for the canonical location and opening-scene concept.

## Main references
- GDD.md
- WORLD_BUILDING.md
- WEAPON_LOOT_DESIGN.md
- ITEM_SYSTEM_DESIGN.md
- DEVELOPMENT_ROADMAP.md
- DESIGN_REVIEW.md
- DECISIONS.md
- TASK_BOARD.md
- CHANGELOG.md
- src/data/SCHEMA_GUIDE.md

## Next work
1. Browser-playtest the M1 visual/movement experiment and collect concrete feedback.
2. Compare Canvas 2D with at least one 2D engine before settling D-006.
3. Iterate visual language, scene composition, camera, movement tuning, and placeholder sprite after review.
4. Implement tile/collision layers and world interaction only after M1 baseline is accepted.
5. Continue item/equipment catalog population when the player is ready to approve supported entries and schema needs.
6. Add enemy/boss and companion catalogs without inventing unresolved rules.

Keep unresolved decisions open: renderer/framework, final character art, dash, physics tuning, Sin semantics, active party slots, exact Act 1 quests/area boundaries/Honor values, and item-system questions. Origin A, ending bands, guardian/key discovery, and Devourer identity are resolved.

## New-conversation handoff
1. Inspect latest main commit and file tree.
2. Read PROJECT_CONTEXT.md, CHANGELOG.md, DECISIONS.md, TASK_BOARD.md, and DEVELOPMENT_ROADMAP.md.
3. Read relevant design documents and schema guide.
4. Inspect current source before editing.
5. Continue from TASK_BOARD.md without repeating completed work.
6. Preserve canon and keep undecided items unresolved.
7. Test through GitHub Actions and use a browser playtest before claiming visual runtime acceptance.
8. Update source/docs, changelog, task board, and context with meaningful changes.

**Current checkpoint:** M1 first Canvas 2D visual/movement experiment committed; browser validation remains.

## Update — Classic protagonist sprite experiment (2026-12-04)

The user approved Style A — Classic as the direction for the main character: silver hair, dark armor, and a long black/crimson cape. The current M1 Canvas 2D placeholder has been replaced with a provisional sprite drawn directly from pixel-sized rectangles in JavaScript. It includes subtle idle/cape movement, walking leg variation, an airborne pose variation, and horizontal facing mirroring. No generated image or external sprite asset is used. This is a gameplay-scale experiment, not final production art or a finished spritesheet. Browser visual review and tuning remain required before acceptance.

## Update — Pixler API test pipeline (2026-12-05)
- A controlled GitHub Actions workflow is being added to test one original protagonist sprite through the official Pixler REST API.
- The workflow expects the repository Actions secret PIXLER_API_KEY with Pixler Generate and Read permissions.
- The first test request is one 128×128 transparent PNG, capped at one image credit. It does not request animation.
- Completed output is stored under assets/characters/protagonist/tests/ with job and licensing metadata.
- Generated output is marked pending user review and is not automatically wired into the playable game. Style A remains the approved direction; the generated test image itself is not approved artwork until reviewed.
- Pixler API details: https://pixler.dev/api-docs. Terms: https://www.pixler.dev/terms.

## Update — First Pixler generation successful (2026-12-05)

- GitHub Actions now successfully reads the repository PIXLER_API_KEY secret (the value remains masked and is never stored in source).
- Fixed a path-validation issue in the Pixler request runner.
- Generated exactly one 128×128 transparent protagonist concept PNG with a 32-colour maximum. The generation job cost one image credit; no animation was requested.
- Stored the PNG and its metadata under assets/characters/protagonist/tests/.
- GitHub Actions Pixler Asset Test run #3 succeeded: https://github.com/buluyk567-spec/seven-sins-game/actions/runs/47479105047
- The generated image is pending user review and is not production-approved or connected to the runtime.
- The first two Pixler workflow failures occurred before the generation API was called; they did not consume image credits.


## Update — Curated Game Development Agent Skills (2026-12-05)

- Added a project-local Agent Skills library under `.agents/skills/`: the master router plus 18 curated cross-engine discipline, RPG/platformer genre, and workflow skills.
- The library includes an asset-production workflow with art-direction briefs, a provenance/asset-manifest template, and raster QA/contact-sheet scripts; the scripts have not been executed as part of import.
- Engine-specific bundles remain excluded while D-006 (engine/framework selection) is pending.
- The imported skills are technical guidance only. They do not add runtime dependencies, modify game canon, approve character/Sin designs, or replace project source-of-truth documents.
- Read `.agents/skills/README.md` and `.agents/skills/SOURCE.md` before using the library. Preserve upstream Apache-2.0 LICENSE and NOTICE.


## Update — Free animated hero placeholder integrated (2026-12-05)

- Vendored the side-view `Hero Swordsman by tbbk` sprite family from OpenGameArt. The pack is CC0 1.0; original source and license are retained beside the PNG sheets.
- The prototype now loads actual 64×64 sprite-sheet frames for idle, run, attack, and jump/fall. Shift dash uses the existing movement test; J triggers a temporary attack animation test.
- Additional source sheets (jump attack, hurt/death, slide) are included for later combat/animation work.
- This character is explicitly a temporary gameplay placeholder, not the approved/canonical Seven Sins protagonist.
- The former code-drawn Style A sprite remains available as a loading/fallback renderer only.
- No gameplay canon, Sin design, final character art, engine decision D-006, or save schema was changed.
- Browser visual inspection is still required; automated tests only verify frame selection, source rectangles, input, and module integration.


## Player direction update — 2026-12-06

- Honor 0–100 menggantikan Moral Compass sebagai penentu ending: 0–40 Bad, 41–60 Neutral, 61–100 Good. Tidak ada syarat companion untuk ending.
- Ending berfokus pada keadaan dunia: The Consumed World, The Scarred World, dan The Healed World. Istilah “tujuh penjaga baru” dihapus.
- Ruang boss tersembunyi ditemukan setelah mengalahkan guardian lokal dan mengambil key; region tetap terbuka.
- Seven Keys, Song of the Seven, dan Diary of the First Fracture memiliki fungsi berbeda, dirinci di DESIGN_REVIEW.md/ITEM_SYSTEM_DESIGN.md.
- The Devourer adalah satu karakter dengan encounter awal di Nosferatum dan rematch di The Scar; Event Horizon (SS) mendahului The Paradox (L).
- Target build pertama dipersempit ke Act 1 playable. Roadmap A0–A8 menjadi urutan kerja.
- Asal-usul MC A dipilih: manusia yang lahir dan hidup di Bumi, dengan fragmen kesadaran Aethermoor menempel saat Great Fracture.
- Honor mulai di 50; ending Bad 0–40, Neutral 41–60, Good 61–100. Tidak ada syarat companion minimum. Schema/validator masih memuat Moral Compass dan perlu diselaraskan sebelum implementasi ending.
- Guardian + key membuka ruang boss tersembunyi. Tidak ada rank gate untuk tantangan; weapon rank hanya boleh memberi soft damage scaling. Draven no-hit (konfrontasi awal) dan Honor 41–60 menjadi syarat reward Warden, bukan akses ruang.
- Devourer satu karakter: Nosferatum memberi Event Horizon; rematch di The Scar memberi The Paradox, bisa ditantang sebelum empat L lain terkumpul.
- Rekomendasi dunia: muat scene lokal saat pemain masuk, persist state saat transisi, unload area jauh. Rekomendasi scope Act 1: empat scene inti + satu cabang opsional, sekitar 30–60 menit.

