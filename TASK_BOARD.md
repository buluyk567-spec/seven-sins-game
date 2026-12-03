# PROJECT TASK BOARD

**Current project version:** v0.001  
**Current milestone:** Project Foundation  
**Next milestone:** v0.002 — Entity Schema & Validation

## Completed — v0.001
- [x] Create modular source and asset directory structure.
- [x] Establish index.html as the browser entry point.
- [x] Add a minimal native ES-module bootstrap screen.
- [x] Separate data, state, systems, core, rendering, UI, and assets.
- [x] Add project context, changelog, decisions, and task board.
- [x] Document versioning and repository handoff rules.
- [x] Preserve existing design documents and unresolved review items.

## Next — v0.002 Entity Schema & Validation
### Review first
- [ ] Re-read GDD, World Building, Weapon & Loot Design, and Design Review.
- [ ] Identify required entities and unresolved fields/rules.
- [ ] Separate static definitions from mutable playthrough instances/state.
- [ ] Define stable IDs and cross-reference rules.

### Schema scope
- [ ] Player state and Seven Sins values.
- [ ] Weapon definition and owned weapon instance.
- [ ] Item definition and owned item/stack instance.
- [ ] Armor and accessory definitions/instances.
- [ ] Enemy and boss definitions, phases, drops, and location references.
- [ ] Companion definition, recruitment state, and active party state without inventing a slot cap.
- [ ] Region, sub-area, chunk, connection, waypoint, spawn, chest, and NPC definitions.
- [ ] Dialog, choice, declarative conditions/effects, quest definitions/states, and endings.
- [ ] Schema metadata and validation/report format.
- [ ] Validate duplicate IDs, missing references, invalid enum values, wrong types, and invalid ranges.
- [ ] Add tests for valid and invalid data.

### Acceptance criteria
- [ ] Valid sample entity passes validation.
- [ ] Missing field, invalid type/enum, duplicate ID, and broken reference produce actionable errors.
- [ ] Unresolved design questions remain marked instead of guessed.
- [ ] Schema definitions contain no runtime gameplay logic.
- [ ] Relevant docs, changelog, decisions, and task board are updated for v0.002.

## Tentative future milestones
These are planning targets, not fixed schedules.

| Version | Milestone | Intended outcome |
|---|---|---|
| v0.003 | Data Catalog | Validated definitions for sins, weapons, items, enemies, bosses, companions, dialogs, quests, endings |
| v0.004 | World Data | Region, sub-area, chunk, and connection definitions |
| v0.005 | Player & World State | Mutable player, companion, quest, and world progress |
| v0.006 | Save System | Local save/load, versioned save envelope, migration plan |
| v0.007 | Core Runtime | Game loop, input, events, runtime lifecycle |
| v0.008 | Rendering Prototype | Renderer/camera/sprite pipeline after engine evaluation |
| v0.009 | Gameplay Foundation | Player movement and first combat prototype |
| v0.010 | Region Streaming | Region transitions, chunk loading/unloading, world restoration |
| v0.011 | Whispering Woods Vertical Slice | Playable slice with movement, interaction, combat, persistence, region transition |

## Open decisions
- Active companion party slot count.
- Sin Meter versus Sin Alignment/Dominance semantics.
- Ending condition conflicts and meaning of "seven new guardians".
- Rendering engine/framework and build tooling.
- Weapon tuning and other unresolved items in Design Review.

Do not mark a task complete until implementation and acceptance criteria have been checked.
