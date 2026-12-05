# CHANGELOG

Meaningful project milestones are listed here. Git commits record file-level changes.

## [v0.003] — M1 Core Prototype: First Visual Experiment — 2026-12-04

### Added
- Replace the foundation card with a full-screen 16:9 opening-area Canvas 2D experiment.
- Add the Whispering Glade / Mirror Lake scene with layered forest silhouettes, mountains, two moons, lake reflections, shoreline, and subtle ambient movement.
- Add a temporary anonymous player silhouette, side movement, jump, gravity, flat-ground collision, world bounds, and a ground-dash test.
- Add camera follow, fixed-step timing, keyboard input lifecycle, location/control overlay, and F3 diagnostics.
- Add automated tests for movement, jump, gravity, dash, world bounds, and camera clamping.

### Preserved
- Canvas 2D is an experiment only; D-006 (renderer/framework selection) remains pending.
- Player silhouette and dash are temporary placeholders, not approved MC artwork or final gameplay abilities.
- The opening location and two-moon atmosphere follow existing World Building; no new region, character, item, enemy, or story event is introduced.
- No HP/MP, inventory, combat, Sin switching, item rules, or persistent world state are claimed as implemented.

### Verification
- Automated Node tests are added for the pure movement/camera modules. Browser visual/input/performance playtest remains required before M1 is accepted.

## [v0.003] — Non-Weapon Item System Design Draft — 2026-12-04

### Added
- ITEM_SYSTEM_DESIGN.md v1.1, a revised design draft based on the player-provided Item System Overview v1.0.
- Full non-weapon item groupings and source-listed values for consumables, food, armor, scrolls, accessories, temporary buffs, materials, key items, lore, currency, merchant, crafting, enchant, and drop pools.
- Explicit separation between inventory item definitions, equipment definitions, and temporary effects.
- An open-question register for unresolved inventory, hunger, stacking, spoilage, durability, crafting, merchant, and item-reference behavior.

### Preserved
- Existing GDD, World Building, Weapon & Loot Design, approved decisions, and P1–P5 rules were not changed.
- The approved open-world rule remains authoritative; proposed region/kingdom key gates are held and not implemented.
- C-05 Seven Keys, C-06 lore-page distribution, C-07 Sin semantics, Moral Compass, active-party uncertainty, and uncertain boss/item references remain unresolved.
- Source wording that mentions Hobbit, Godslayer, and other unmatched references was retained only as a pending source reference; no new game content was created.

### Not implemented
- No item/equipment JSON catalog records.
- No catalog-manifest item/equipment counts.
- No item gameplay runtime, hunger timer, inventory logic, merchant, crafting, enchant, or drop-table runtime.
- L-tier equipment enchantment remains excluded under the approved L-tier no-upgrade/no-enchant rule.

### Verification
- [x] GitHub Actions run #64 completed successfully after the documentation commit. [Run details](https://github.com/buluyk567-spec/seven-sins-game/actions/runs/47279876404).
- [x] GitHub Actions run #65 completed successfully after the naming clarification. [Run details](https://github.com/buluyk567-spec/seven-sins-game/actions/runs/47280031056).

## [v0.003] — Weapon Catalog Batch — Verified — 2026-12-04

### Added
- 15 SS, 10 SSS, and 5 L weapon definitions in separate JSON files.
- Detailed combat descriptions, base damage, passive abilities, active skills, transforms, curses, unique properties, and acquisition requirements.
- A proposed visual concept for every weapon, explicitly separated from source-derived mechanics.
- Declarative effect descriptors for future runtime interpretation.
- Weapon catalog guide explaining fields, canon versus visual interpretation, and unresolved source gaps.

### Preserved
- Approved P1–P5 rules, including Warden of Eden as the first-L exception and The Paradox as the guaranteed fifth L weapon.
- P5 protections for boss instant-kill, defense bypass, protected terrain, allowed object creation, and combat-only time rewind.
- Unresolved C-07 Sin Meter semantics, C-17 The Devourer dual source, and C-18 Draven no-hit interpretation.
- Unspecified attack-rate/range values and ambiguous effect metrics were not guessed.

### Verification
- [x] GitHub Actions run #52 completed successfully: 24 tests passed, 0 failed using Node.js 22. [Run details](https://github.com/buluyk567-spec/seven-sins-game/actions/runs/47258483205).
- [x] Documentation sync at latest weapon checkpoint re-ran the same 24-test suite successfully in [GitHub Actions run #63](https://github.com/buluyk567-spec/seven-sins-game/actions/runs/47258703636).

## [v0.003] — Data Catalog — In Progress — 2026-12-04

### Added
- Canonical Seven Sins JSON catalog from GDD v0.6.
- Canonical six Kingdom JSON catalog from World Building v1.0.
- Catalog manifest containing source references, record counts, and entity schema version.
- Stable lowercase ASCII kebab-case content ID convention.
- Automated tests for catalog manifest consistency, schema validation, and canonical Sin / Kingdom identities.

### Verification
- [x] GitHub Actions run #36 completed successfully: 20 tests passed, 0 failed using Node.js 22. [Run details](https://github.com/buluyk567-spec/seven-sins-game/actions/runs/47248447690).
- v0.002 remains verified: all 17 schema tests passed in [run #21](https://github.com/buluyk567-spec/seven-sins-game/actions/runs/47245726861).

## [v0.002] — Entity Schema & Validation — Verified — 2026-12-04

### Added
- Entity schema version 1 with contracts for Sin, Kingdom, Player, Weapon, Item, Equipment, Loot Table, Enemy, Boss, Region, Sub-area, Chunk, Waypoint, Chest, NPC, Companion, Dialog, Quest, Ending, Crafting Recipe, Terrain Tile, and relevant state/save records.
- Distinct definition/instance/state models for owned weapons, items, equipment, companion state, NPC state, quest state, and world progress.
- Dependency-free validator for entity structure, required fields, enums, numeric/string/array constraints, duplicate IDs, special invariants, and cross-catalog references.
- Declarative condition/effect descriptors to keep catalog data serializable.
- Loot no-drop probability field and validation of rank-pool probability totals when specified, preserving the approved P4 fallback remainder.
- SCHEMA_GUIDE.md and tests/data-validation.test.js.
- package.json test script and GitHub Actions workflow for schema tests.

### Verification status
- [x] GitHub Actions run #21 completed successfully. [Run details](https://github.com/buluyk567-spec/seven-sins-game/actions/runs/47245726861).

## [v0.001] — Project Foundation — 2026-12-03

### Added
- Modular repository/source layout for data, state, systems, core, rendering, UI, assets, tests, and tools.
- PROJECT_CONTEXT.md, CHANGELOG.md, DECISIONS.md, TASK_BOARD.md, and VERSION for project continuity.
- index.html entry point and native ES-module foundation bootstrap.
- Directory/module guidance for future development.

### Clarified
- Static content, mutable playthrough state, and executable systems are separate.
- Source remains modular; a future single-file HTML may be generated through a build step; generated output is not editable source.
- Renderer, framework, bundler, and build tooling remain undecided.
- Project, schema, and save-format versions are independent.

## [v0.003] — Code-Drawn Classic Protagonist Sprite Experiment — 2026-12-04

### Added
- Replaced the anonymous M1 silhouette with a provisional Style A — Classic protagonist sprite drawn from pixel-sized Canvas 2D blocks.
- Added silver hair, dark armor, a long black/crimson cape, subtle idle breathing, cape sway, walk-step variation, airborne pose variation, and left/right mirroring.
- Added automated sprite rendering tests for palette presence and facing direction.

### Preserved
- Style A — Classic is the approved visual direction, not a fully finalized production sprite.
- Concept-sheet imagery remains a reference only. The implementation uses code-drawn pixel blocks and adds no generated or external image assets.
- Canvas 2D and the M1 movement system remain experiments; D-006 and dash-as-a-gameplay-ability remain undecided.

### Not implemented
- No final frame-based spritesheet, combat animations, weapon visuals, character customization, or equipment layering runtime.
- Browser visual review is still required.

## [v0.003] — Pixler REST API Asset Test Pipeline — 2026-12-05

### Added
- A controlled GitHub Actions workflow that accepts one Pixler JSON request, checks quota, generates one sprite, polls the job, downloads the PNG, and commits the test output.
- A Node.js runner using the documented Pixler REST API and the repository secret PIXLER_API_KEY.
- A test-only request and output convention with JSON metadata recording prompt, dimensions, job id, and license reference.

### Guardrails
- First request is capped at one transparent Sprite image (one image credit); no animation is generated.
- Token stays in GitHub Actions secrets and is never written to the repository.
- Generated artwork remains pending user approval and is not automatically integrated into gameplay.

## [v0.003] — Pixler Integration Test Fix — 2026-12-05

### Fixed
- Correct the test output-directory validation to accept the configured `assets/characters/protagonist/tests` directory itself.
- Confirm GitHub Actions now receives the PIXLER_API_KEY secret (masked in workflow logs).

### Verification
- Earlier Pixler runs stopped before calling the generation API: first because the secret was unavailable to Actions, then because the output path validator rejected the configured directory. Neither failure submitted a generation job. A one-image retry is triggered with this fix.

## [v0.003] — First Pixler Protagonist Sprite Generated — 2026-12-05

### Added
- Successfully generated one 128×128 transparent Style A protagonist concept through the Pixler REST API.
- Committed assets/characters/protagonist/tests/protagonist-style-a-test.png and matching .meta.json metadata.
- Recorded generator, job ID, prompt, requested/actual dimensions, transparency request, colour limit, timestamp, and license reference.

### Preserved
- Generated artwork remains pending user review and is not yet approved for production or wired into the playable game.
- Exactly one image generation was submitted. No animation job was requested.
- The earlier missing-secret and output-path validation attempts failed before submitting a generation job.

### Verification
- [x] Pixler Asset Test workflow succeeded: https://github.com/buluyk567-spec/seven-sins-game/actions/runs/47479105047
- [x] Schema validation workflow succeeded on the triggering commit: https://github.com/buluyk567-spec/seven-sins-game/actions/runs/47479105053


## [v0.003] — Curated Game Development Agent Skills — 2026-12-05

### Added
- Project-local `.agents/skills/` library with the upstream game-development router and 18 selected cross-engine discipline, RPG/platformer genre, and workflow skills.
- Asset-production guidance, art-direction brief, asset manifest template, provenance references, and raster QA/contact-sheet helper scripts.
- Source record, original Apache-2.0 LICENSE, and NOTICE attribution.

### Scope and guardrails
- Engine-specific skill groups remain excluded while D-006 is unresolved.
- Imported skills are reference guidance only and do not change game canon, runtime dependencies, renderer selection, or asset approval status.
- Bundled helper scripts were inspected but not executed during import.


## [v0.003] — Free Animated Hero Placeholder — 2026-12-05

### Added
- Vendored the CC0 1.0 `Hero Swordsman by tbbk` side-view sprite sheets.
- Added source/license/metadata records and an asset-manifest entry.
- Added Canvas sprite-sheet loading and frame rendering for idle, run, jump/fall, and attack.
- Added temporary J-key attack animation input for prototype evaluation.

### Preserved
- The swordsman is a temporary gameplay placeholder, not the final protagonist or a change to approved Style A visual direction.
- Existing movement physics, world scene, Sin canon, and renderer decision D-006 remain unchanged.
- Additional slide, jump-attack, and hurt/death sheets are vendored but not yet wired to gameplay states.

### Verification
- Automated tests cover sprite state selection, 64×64 frame coordinates, attack frame progression, mirroring, and one-shot input.
- Browser visual acceptance remains pending.
