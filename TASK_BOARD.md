# PROJECT TASK BOARD

**Current project version:** v0.003  
**Current milestone:** Data Catalog — high-tier weapons verified; non-weapon item design draft reviewed  
**Milestone status:** In progress — Sin/Kingdom and SS/SSS/L weapon batches are verified. Item System Design v1.1 has been added as a revised design draft only; item/equipment JSON catalog population remains pending.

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

### Verification
- [x] GitHub Actions schema validation passed in run #21.
- [x] No failing tests in the verified run.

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
- [x] Record supported source-listed damage, passives, active skills, transforms, weapon-specific curses, unique properties, and acquisition requirements.
- [x] Add distinct visual-concept paragraphs for silhouette/material/form; label them as art-direction interpretation rather than canon mechanics.
- [x] Preserve P1–P5 constraints and unresolved Design Review items.
- [x] Add automated tests for the 30-entry roster, rank/damage fidelity, L passive/curse counts, and extreme-effect guardrails.
- [x] Verify 24/24 automated tests in [GitHub Actions run #63](https://github.com/buluyk567-spec/seven-sins-game/actions/runs/47258703636).

### Completed — Item system design review (documentation only)
- [x] Read the player-provided Item System Overview v1.0.
- [x] Compare its concepts against GDD, World Building, Weapon & Loot Design, Design Review, and schema version 1.
- [x] Create ITEM_SYSTEM_DESIGN.md v1.1 with source concepts preserved and conflicts/pending references documented.
- [x] Clarify the data-model boundary between inventory items, equipment, and temporary effects.
- [x] Preserve the approved open-world rule; hold proposed kingdom/region key gates.
- [x] Preserve C-05, C-06, C-07, Moral Compass, active-party, and boss-identity uncertainties.
- [x] Keep the catalog manifest unchanged because no item/equipment JSON records are populated.

### Remaining catalog batches
- [ ] Add item definitions only after the supported entries and schema fields are approved.
- [ ] Add equipment definitions only after supported armor/accessory entries and slot/rank details are approved.
- [ ] Resolve item names appearing only in regional drop pools before creating definitions.
- [ ] Add initial enemy and boss definitions from GDD / World Building.
- [ ] Add all six companion definitions without guessing unresolved recruitment, betrayal, or active-party rules.
- [ ] Add E–S weapon definitions only when named weapon records are provided.
- [ ] Continue catalog validation after every batch.
- [ ] Complete reference validation when dependent catalogs (regions, quests, dialogs, loot tables, and sub-areas) are available.

### v0.003 acceptance criteria
- [x] Canonical Sin and Kingdom records match their authoritative design documents.
- [x] Catalog data is JSON-serializable and separate from playthrough state and executable systems.
- [x] Stable IDs and manifest are documented.
- [x] GitHub Actions confirms catalog validation tests pass — run #36, 20/20 for foundation catalogs.
- [x] GitHub Actions confirms the 30 SS/SSS/L weapon records and their details — run #63, 24/24.
- [ ] Item/equipment catalog definitions, enemy/boss, and companion batches are completed and validated.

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
- Seven Keys vs six kingdoms (C-05).
- Diary page distribution (C-06).
- Moral Compass and related choice/effect semantics.
- The Devourer dual source, Draven no-hit condition, and boss reward/sequence-break behavior.
- Hunger/inventory/crafting and other item-system questions listed in ITEM_SYSTEM_DESIGN.md.
- Rendering engine/framework and build tooling.
