# PROJECT TASK BOARD

**Current project version:** v0.002  
**Current milestone:** Entity Schema & Validation  
**Milestone status:** Implementation committed; automated test verification pending.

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
- [ ] Run `npm test` on Node.js 22 or compatible Node.js.
- [ ] Run the Schema validation tests workflow from the GitHub Actions tab (workflow_dispatch) or record local test output.
- [ ] Resolve any failing tests before marking v0.002 complete.
- [ ] Review schema examples against future catalog data before starting large-scale content entry.

### Acceptance criteria
- [x] Schema does not impose an active companion party maximum.
- [x] Sin Alignment and Moral Compass do not receive guessed numeric min/max.
- [x] Ending requirements can express all/any without inventing ending priority.
- [x] Region access requirements are not part of RegionDefinition.
- [x] Conditions and effects are serializable descriptors, not raw functions.
- [ ] Valid and invalid sample tests execute successfully.
- [ ] Duplicate ID and broken cross-reference tests execute successfully.

## Next milestone — v0.003 Data Catalog

After v0.002 is verified:
- [ ] Populate the seven Sin definitions from GDD.
- [ ] Populate six Kingdom definitions and canonical IDs.
- [ ] Establish stable ID naming conventions and a catalog manifest.
- [ ] Add initial weapon/item/enemy/boss/companion definitions in manageable batches.
- [ ] Validate catalog data against schema after every batch.
- [ ] Preserve Weapon & Loot Design P1–P5 and all open items from Design Review.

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

Do not mark v0.002 complete until the test suite has actually passed.
