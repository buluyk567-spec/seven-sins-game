# PROJECT CONTEXT — SEVEN SINS: THE FRACTURED SOUL

**Project version:** v0.002 — Entity Schema & Validation (verification pending)  
**Repository:** https://github.com/buluyk567-spec/seven-sins-game

Read this first when continuing the project in a new conversation. It summarizes status and navigation; it does not override detailed design documents or implemented source.

## Overview
Single-player 2D pixel-art side-scrolling dark fantasy; hybrid sandbox and Action RPG. Aethermoor has 20 main regions and six kingdoms, all geographically accessible from the beginning. Recommended levels communicate danger and are not access requirements.

## Source-of-truth order
1. Current implemented source and data.
2. DECISIONS.md for approved project/technical decisions.
3. GDD.md, WORLD_BUILDING.md, and WEAPON_LOOT_DESIGN.md for their respective design areas.
4. DESIGN_REVIEW.md for unresolved conflicts and questions; do not silently treat these as approved.
5. PROJECT_CONTEXT.md, TASK_BOARD.md, and CHANGELOG.md for status/navigation only.

Inspect the latest main branch commit and file tree before editing. Report conflicts between authoritative sources rather than silently changing an established rule.

## Current milestone: v0.002 — Entity Schema & Validation
**Status:** Schema and validator implementation committed; test execution/result verification remains pending.

Included:
- Modular repository/source layout and project continuity documents.
- index.html browser entry point and native JavaScript ES-module bootstrap.
- Entity schema version 1 in src/data/schema.js.
- Dependency-free entity, dataset, and reference validator in src/data/validate.js.
- SCHEMA_GUIDE.md documenting contract boundaries and deliberate unresolved values.
- Node built-in test suite in tests/data-validation.test.js and npm test script.
- GitHub Actions workflow configured to run npm test on pushes and pull requests.

Not implemented:
- Populated data catalogs for the full game.
- Gameplay systems, renderer, movement, combat, dialogue runtime, quest runtime, save/load, or region streaming.
- Asset production and build/bundle pipeline.

**Verification note:** The tests and workflow are committed, but a GitHub Actions result has not been surfaced in the current project check. Do not claim that the suite passed until npm test or a CI run confirms it.

## Architecture principles
- **Data:** static definitions of content (weapons, enemies, regions, dialog, quests).
- **State:** mutable playthrough facts (player stats, owned item instances, opened chests, defeated bosses, recruited companions, story flags).
- **Systems:** executable rules that read data/state and update state.
- **Core:** startup and shared runtime coordination.
- **Render:** drawing, camera, sprites, animation, visual effects.
- **UI:** HUD, menus, dialogs, inventory, loading screens.
- **Assets:** non-code media.

Source remains modular under src/ and uses native ES modules. index.html is the browser entry point. A future build may generate a single distributable HTML file, but generated output is not editable source. No engine, framework, bundler, or third-party dependency is locked yet.

Regions are independent content modules. Sub-areas and chunks are distinct concepts. Runtime region/chunk content may unload when no longer needed, but persistent world facts must survive and be restored on reload. Camera culling, chunk loading, asset lifecycle, and region unloading are separate responsibilities. Loading screens are acceptable between regions.

Keep project version, schema version, and save-format version separate. Current entity schema version is 1. Save-format migration must be designed before breaking old saves.

## Canonical constraints to preserve
- 2D pixel-art side-scrolling dark fantasy, hybrid sandbox + Action RPG, single-player.
- All 20 main regions and six kingdoms are accessible from the beginning; recommended levels are guidance, not gates.
- Story triggers affect story/world state, not geographic access.
- Six companions may all be recruited in one playthrough.
- Active companion party slot count is unresolved. Do not reintroduce the old maximum of three recruited companions.
- Current World Building direction requires at least three recruited companions for the True Ending; preserve other unresolved ending details.
- Preserve approved weapon/loot progression P1–P5 and L-tier reward requirements. Boss access and reward prerequisites are separate.
- Do not guess unresolved design details; consult GDD and DESIGN_REVIEW.md.

## Main references
- GDD.md
- WORLD_BUILDING.md
- WEAPON_LOOT_DESIGN.md
- DEVELOPMENT_ROADMAP.md
- DESIGN_REVIEW.md
- DECISIONS.md
- TASK_BOARD.md
- CHANGELOG.md
- src/data/SCHEMA_GUIDE.md

## Next work
1. Run `npm test` and resolve any test failures.
2. Confirm the schema test workflow or manual test output.
3. Complete v0.002 acceptance checks and document its verified checkpoint.
4. Proceed to v0.003 — Data Catalog, starting with the seven Sin definitions and core shared data.

Keep unresolved questions unresolved, especially active party slot count, Sin Meter versus Sin Alignment/Dominance, ending-condition conflicts, and incomplete boss reward/sequence-break behavior.

## New-conversation handoff
1. Inspect latest main commit and repository tree.
2. Read PROJECT_CONTEXT.md, CHANGELOG.md, DECISIONS.md, and TASK_BOARD.md.
3. Read src/data/SCHEMA_GUIDE.md and the design documents relevant to the next task.
4. Inspect current implementation before editing.
5. Continue from TASK_BOARD.md without repeating completed work.
6. Preserve approved rules and keep undecided items unresolved.
7. Update source/docs, changelog, task board, and context when status changes.
8. Commit and verify resulting files and commit.

**Last documented milestone:** v0.002 — Entity Schema & Validation (test verification pending).
