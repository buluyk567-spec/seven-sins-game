# PROJECT CONTEXT — SEVEN SINS: THE FRACTURED SOUL

**Project version:** v0.003 — Data Catalog (in progress)  
**Repository:** https://github.com/buluyk567-spec/seven-sins-game

Read this first when continuing the project in a new conversation. It summarizes status and navigation; it does not override detailed design documents or implemented source.

## Overview
Single-player 2D pixel-art side-scrolling dark fantasy; hybrid sandbox and Action RPG. Aethermoor has 20 main regions and six kingdoms, all geographically accessible from the beginning. Recommended levels communicate danger and are not access requirements.

## Source-of-truth order
1. Current implemented source and data.
2. DECISIONS.md for approved project/technical decisions.
3. GDD.md, WORLD_BUILDING.md, WEAPON_LOOT_DESIGN.md, and ITEM_SYSTEM_DESIGN.md for their respective design areas. ITEM_SYSTEM_DESIGN.md is currently a revised draft; it does not override established canon.
4. DESIGN_REVIEW.md for unresolved conflicts and questions; do not silently treat these as approved.
5. PROJECT_CONTEXT.md, TASK_BOARD.md, and CHANGELOG.md for status/navigation only.

Inspect the latest main branch commit and file tree before editing. Report conflicts between authoritative sources rather than silently changing an established rule.

## Current milestone: v0.003 — Data Catalog
**Status:** In progress. Seven Sins, six Kingdoms, and all 30 defined SS/SSS/L weapons are committed. Item System Design v1.1 has been added as a documentation-only revised draft; no item or equipment JSON records have been populated.

### Completed in Batch 1
- Seven Sin definitions from GDD v0.6, preserving names, aura labels, skill names, and gameplay identities.
- Six Kingdom definitions from World Building v1.0, preserving canonical names, primary races, and territorial descriptions.
- Stable lowercase ASCII kebab-case ID convention and catalog manifest.
- Catalog validation tests covering manifest counts, schema contracts, canonical order/names, and Dragon Peaks territory.

### Completed in Batch 2
- 15 SS, 10 SSS, and 5 L weapon definitions, with supported source details and separate visual-concept interpretation.
- Weapon catalog validation, including rank/damage fidelity, L passives/curses, and extreme-effect guardrails.
- Latest documented weapon test checkpoint: [GitHub Actions run #63](https://github.com/buluyk567-spec/seven-sins-game/actions/runs/47258703636), 24 tests passed.

### Completed — Item System Design draft review
- Player-provided Item System Overview v1.0 reviewed against the existing design canon and schema version 1.
- Revised non-weapon item design recorded in [ITEM_SYSTEM_DESIGN.md](ITEM_SYSTEM_DESIGN.md), version 1.1.
- Existing item names and source values are retained; unclear mechanics and conflicting references are marked pending.
- The open-world rules remain unchanged: item keys do not create kingdom/region access gates.
- Sin/Moral effects, C-05/C-06/C-07, active-party assumptions, and uncertain boss/item references remain unresolved.
- This is a design document only. The manifest and item catalog directory remain unpopulated.

### Still pending in v0.003
- Populate item definitions after the player approves supported item entries and schema needs.
- Populate equipment definitions after supported armor/accessory entries and slot/rank details are approved.
- Resolve names that appear only in area drop pools before creating their definitions.
- Initial enemy and boss definitions from GDD / World Building.
- Initial six companion definitions, without inventing unresolved recruitment or party rules.
- Further catalog batches and full cross-reference validation as dependent catalogs become available.

## Architecture principles
- **Data:** static definitions of content (weapons, items, equipment, enemies, regions, dialog, quests).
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
- ITEM_SYSTEM_DESIGN.md is a revised draft and cannot overrule existing canon or pending decisions.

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
1. Review ITEM_SYSTEM_DESIGN.md open questions with the player.
2. Add item/equipment JSON records only after supported entries and schema fields are approved.
3. Add enemy and boss entries from GDD and World Building without inventing unresolved reward or sequence-break behavior.
4. Add the six companion definitions while keeping active-party capacity unresolved.
5. Add E–S weapon definitions only after named definitions and supported stats are supplied; WEAPON_LOOT_DESIGN.md v3.1 currently gives only approximate counts and fallback probabilities for E–S.
6. Add the region catalog in v0.004, then validate Kingdom region references and other world cross-references.

Keep unresolved decisions open, especially Sin Meter versus Sin Alignment/Dominance, ending-condition conflicts, active party slots, Devourer dual source, Draven no-hit, early reward handling, world scale, and item-system questions.

## New-conversation handoff
1. Inspect latest main commit and repository tree.
2. Read PROJECT_CONTEXT.md, CHANGELOG.md, DECISIONS.md, and TASK_BOARD.md.
3. Read src/data/SCHEMA_GUIDE.md and the design documents relevant to the next task.
4. Inspect current implementation before editing.
5. Continue from TASK_BOARD.md without repeating completed work.
6. Preserve approved rules and keep undecided items unresolved.
7. Update source/docs, changelog, task board, and context when status changes.
8. Commit and verify resulting files and commit.

**Last documented milestone:** v0.003 — Data Catalog in progress; Sin, Kingdom, and defined SS/SSS/L weapon batches verified; non-weapon item design draft documented but not catalogued.
