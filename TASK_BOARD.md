# PROJECT TASK BOARD

**Current project version:** v0.003  
**Current milestone:** Data Catalog — SS / SSS / L weapon batch  
**Milestone status:** In progress — Sin/Kingdom and high-tier weapon batches verified; [GitHub Actions run #52](https://github.com/buluyk567-spec/seven-sins-game/actions/runs/47258483205) passed 24/24 tests.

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
- [x] Re-read GDD, World Building, Weapon & Loot Design, and Design Review.
- [x] Identify required entity groups and retain unresolved design rules.
- [x] Separate static definitions from mutable owned instances and playthrough state.
- [x] Define schema version 1 and stable ID/reference structure.
- [x] Define PlayerState and seven separate Sin Alignment values.
- [x] Define Weapon Definition / Weapon Instance.
- [x] Define Item, Equipment, Loot Table, and reward entry contracts.
- [x] Define Enemy and Boss contracts, including boss phases and separate reward conditions.
- [x] Define Kingdom, Region, Sub-area, Chunk, Waypoint, Chest, NPC, and Terrain Tile contracts.
- [x] Define Companion Definition / Companion State without an active-party cap.
- [x] Define Dialog, Choice, declarative Condition/Effect, Quest, and Ending contracts.
- [x] Define WorldState, region progress, death recovery, and save envelope contracts.
- [x] Implement entity and dataset validator.
- [x] Add duplicate ID, cross-reference, inventory assignment, dialog-node, and loot probability checks.
- [x] Add Node built-in test suite and GitHub Actions workflow.
- [x] Document entity behavior and deliberate unresolved values in src/data/SCHEMA_GUIDE.md.

### Verification still required
- [x] Run `npm test` on Node.js 22 through GitHub Actions.
- [x] Confirm successful Schema validation tests workflow run #21.
- [x] No failing tests in the verified run.
- [x] Review schema examples against the first populated catalog data.

### Acceptance criteria
- [x] Schema does not impose an active companion party maximum.
- [x] Sin Alignment and Moral Compass do not receive guessed numeric min/max.
- [x] Ending requirements can express all/any without inventing ending priority.
- [x] Region access requirements are not part of RegionDefinition.
- [x] Conditions and effects are serializable descriptors, not raw functions.
- [x] Valid and invalid sample tests execute successfully.
- [x] Duplicate ID and broken cross-reference tests execute successfully.

## v0.003 — Data Catalog (In Progress)

### Completed — Batch 1: canonical foundations
- [x] Populate the seven Sin definitions from GDD v0.6.
- [x] Populate six Kingdom definitions from World Building v1.0.
- [x] Preserve canonical display names and primary races.
- [x] Include Dragon Peaks in Drakemoor territory, not as a new Kingdom.
- [x] Establish stable lowercase ASCII kebab-case IDs.
- [x] Add catalog manifest with schema version, file paths, source documents, and expected record counts.
- [x] Add automated tests for manifest consistency, schema validation, canonical IDs, and source-order preservation.
- [x] Confirm the new catalog validation tests pass in GitHub Actions — run #36, 20/20.

### Completed — Batch 2: SS / SSS / L weapons
- [x] Add all 15 SS weapon definitions from Weapon & Loot Design v3.1.
- [x] Add all 10 SSS weapon definitions from Weapon & Loot Design v3.1.
- [x] Add all 5 L weapon definitions from Weapon & Loot Design v3.1.
- [x] Record source-listed damage, passives, active skills, transforms, weapon-specific curses, unique properties, and acquisition requirements.
- [x] Add distinct visual-concept paragraphs for silhouette/material/form; label them as art-direction interpretation rather than canon mechanics.
- [x] Preserve P1–P5 constraints, The Five progression, and unresolved C-07/C-17/C-18 details.
- [x] Keep undocumented attack rates/ranges and ambiguous numerical semantics unguessed.
- [x] Add tests for the 30-entry roster, rank/damage fidelity, L passive/curse counts, and extreme-effect guardrails.
- [x] Verify 24/24 automated tests in [GitHub Actions run #52](https://github.com/buluyk567-spec/seven-sins-game/actions/runs/47258483205).

### Remaining catalog batches
- [ ] Add initial item and equipment definitions from supported source material.
- [ ] Add initial item and equipment definitions.
- [ ] Add initial enemy and boss definitions from GDD / World Building.
- [ ] Add all six companion definitions without guessing unresolved recruitment, betrayal, or active-party rules.
- [ ] Add E–S weapon definitions only when the project provides named weapon records; v3.1 currently gives distributions/approximate counts, not a complete weapon roster.
- [ ] Continue catalog validation after every batch.
- [ ] Complete reference validation when dependent catalogs (regions, quests, dialogs, loot tables, and sub-areas) are available.

### v0.003 acceptance criteria
- [x] Canonical Sin and Kingdom records match their authoritative design documents.
- [x] Catalog data is JSON-serializable and separate from playthrough state and executable systems.
- [x] Stable IDs and manifest are documented.
- [x] GitHub Actions confirms catalog validation tests pass — run #36, 20/20 for foundation catalogs.
- [x] GitHub Actions confirms the 30 SS/SSS/L weapon records and their details — run #52, 24/24.
- [x] Defined high-tier weapons (15 SS, 10 SSS, 5 L) are catalogued and validated.
- [ ] Item/equipment, enemy/boss, and companion batches are completed and validated.

## Tentative future milestones

These are planning targets, not fixed schedules.

| Version | Milestone | Intended outcome |
|---|---|---|
| v0.004 | World Data | Region, sub-area, chunk, and connection definitions |
| v0.005 | Player & World State | Mutable player, companion, quest, and world progress |
| v0.006 | Save System | Local save/load, versioned save envelope, migration plan |
| v0.007 | Core Runtime | Game loop, input, events, runtime lifecycle |
| v0.008 | Rendering Prototype | Renderer/camera/sprite pipeline after engine evaluation |
| v0.009 | Gameplay Foundation | Player movement and first combat prototype |
| v0.010 | Region Streaming | Region transitions, chunk loading/unloading, world restoration |
| v0.011 | Whispering Woods Vertical Slice | Playable slice with movement, interaction, combat, persistence, region transition |

## Open decisions to preserve
- Active companion party slot count.
- Sin Meter versus Sin Alignment/Dominance semantics.
- Ending condition conflicts and meaning of "seven new guardians".
- Rendering engine/framework and build tooling.
- Weapon tuning, region danger mapping, world scale, and other items in Design Review.

