# DATA SCHEMA GUIDE — v0.002

**Entity schema version:** 1  
**Project milestone:** v0.002 — Entity Schema & Validation  
**Primary implementation:** `schema.js` and `validate.js`

This document explains the current data contracts. It does not override the GDD, World Building, Weapon & Loot Design, or Design Review.

## 1. Responsibility boundaries

- **Definition/catalog data** describes what content exists: a weapon, enemy, region, dialog, quest, loot table, or recipe.
- **Playthrough state** describes what has happened in one save: player vitals, owned instances, active sin, recruited companions, opened chests, defeated bosses, and story flags.
- **Systems** execute game rules and update state. They interpret declarative condition/effect descriptors.

Definitions and owned instances are separate. For example, `WeaponDefinition` is the catalog record; `WeaponInstance` is one copy owned by a player with its own instance ID and optional upgrade level.

## 2. Implemented entity contracts

### Character and progression
- `SinDefinition` — ID, name, aura color, skill name, and gameplay identity.
- `PlayerState` — level, experience, HP/MP current and maximum, optional hunger, currency balances, seven separate Sin Alignment values, active Sin ID, Honor (design target: integer 0–100, starts at 50), location, and inventory. Current schema code still uses the legacy Moral Compass field and must be migrated before implementing ending logic.
- `CompanionDefinition` — identity, race/role, home location, recruitment quest, and ability/dialog references.
- `CompanionState` — recruitment, active flag, disposition, and personal quest status.
- `NPCDefinition` and `NPCState` — static placement/dialog/quest links versus mutable disposition/flags.

### Items and rewards
- `WeaponDefinition` — six weapon categories, ranks E through L, base damage, optional combat fields, passives, active skills, transforms, curses, unique properties, and loot-table links.
- `WeaponInstance` — owned copy referencing a weapon definition; upgrade level is optional.
- `ItemDefinition` — consumable, currency, lore, key item, and material categories.
- `EquipmentDefinition` — armor/accessory category, slot ID, optional rank/stat modifiers/effects.
- `ItemStackInstance` and `EquipmentInstance` — owned inventory records.
- `LootTableDefinition` and reward entries — source type, weapon rank pool, guaranteed/signature rewards, bonus rewards, and optional no-drop chance.

Weapon rank and chest rarity are separate fields. The schema does not combine them into a second random roll. When a loot table declares `noDropChance`, the validator checks that the rank-pool chances plus the no-drop chance total 1. This represents the approved 0.5% fallback no-drop remainder without forcing a no-drop probability on every source.

### Enemies and world
- `EnemyDefinition` — fixed enemy level, base stats, AI state labels, spawn sub-areas, and loot reference.
- `BossDefinition` — encounter tier, stats, phases, location, discovery hints, loot table, and reward conditions.
- `KingdomDefinition`, `RegionDefinition`, `SubAreaDefinition`, and `ChunkDefinition` — distinguish political kingdom, map region, local sub-area, and streamable chunk.
- `WaypointDefinition`, `ChestDefinition`, and `TerrainTileDefinition` — definitions only; activation/opened/broken/placed state is stored separately.
- `WorldState` — region progress, terrain changes, NPC/companion/quest states, story flags, dropped-gold recovery, death counts, boss learning assists, and unlocked lore.
- `CraftingRecipeDefinition` — ingredients, workstation reference, outputs, and conditions.

A region's `dangerRating` is optional until all region danger assignments are mapped. Region access requirements are intentionally not represented in the schema.

### Narrative
- `ConditionDescriptor` and `EffectDescriptor` — serializable `type` plus optional JSON `params`; they contain no executable functions.
- `DialogDefinition` — nodes, speakers, lines, optional conditions/effects, and choices.
- `QuestDefinition` and `QuestState` — static quest/objective/reward definitions versus player progress.
- `EndingDefinition` — Good/Evil/True type and an all/any requirement group. No ending priority is encoded while C-01 remains unresolved.

### Persistence metadata
- `SaveDocument` describes a versioned save envelope. It is a data contract only; save/load and migration logic are not implemented in v0.002.

## 3. Validation API

`validateEntity(entityType, value)` validates one entity and returns:

```js
{
  valid: true,
  errors: []
}
```

`validateDataset(dataset)` validates supplied catalog/state collections, duplicate identities, and cross-references. It returns `valid`, actionable `errors`, and a collection/entity summary.

Cross-reference validation is performed when all target collections for a rule are supplied. This permits validating an individual catalog while authoring; provide a complete dataset package for full reference checks.

The validator currently checks:
- Required fields, supported types, enums, string lengths, numeric ranges, and array sizes.
- Unknown fields on closed entity objects.
- JSON serializability of dynamic flag/parameter maps.
- Duplicate IDs and state identities.
- Broken references between supplied collections.
- HP/MP current values against their maximums.
- Duplicate dialog node IDs and missing node destinations.
- Duplicate quest objective IDs and region-progress IDs.
- Inventory equipment assignments against owned instances.
- Active companions must be recruited.
- Duplicate weapon ranks inside one loot rank pool.
- Declared weapon rank-pool plus no-drop probabilities total one.
- Boss learning-assist stacks (0–5).

## 4. Deliberately unresolved / not hard-coded

The following remain open in GDD.md or DESIGN_REVIEW.md and are not converted into fixed gameplay rules by this schema:

- Maximum player level.
- Exact numeric scale/range for each Sin Alignment value and Moral Compass.
- Hunger maximum and its final survival effects.
- Skill costs, cooldown balance, duration balance, and many weapon stat values.
- Active companion party slot count. There is no maximum active-party array length.
- Whether Sin Meter is a separate tracker from Sin Alignment/Dominance.
- Ending precedence when multiple ending conditions overlap.
- Meaning of "seven new guardians".
- The Devourer’s duplicate source/encounter ambiguity.
- Draven no-hit interpretation and early-boss reward handling.
- World scale, tile/chunk dimensions, and precise chunk streaming parameters.

The schema does not create geographic region-access requirements. Boss reward conditions are encounter/reward metadata, not region locks.

## 5. Running tests

Requires a Node.js version that supports the built-in test runner.

```bash
npm test
```

No third-party package is required for the current schema validator tests. The suite passed all 17 tests in GitHub Actions run #21 using Node.js 22. [View test run](https://github.com/buluyk567-spec/seven-sins-game/actions/runs/47245726861).

## 6. Design sources

Contracts were derived from:
- `GDD.md` v0.6
- `WORLD_BUILDING.md` v1.0
- `WEAPON_LOOT_DESIGN.md` v3.1
- `DESIGN_REVIEW.md` v0.4

When a field or behavior is not supported by these sources, it remains optional, generic, or explicitly unresolved rather than being guessed.


## 7. Pending Honor schema alignment — 2026-12-07

Arahan desain mengganti Moral Compass sebagai penentu ending dengan Honor integer 0–100 yang dimulai pada 50. Ending: 0–40 Bad, 41–60 Neutral, 61–100 Good. Schema dan validator saat ini masih memakai field Moral Compass; belum diubah. Sebelum ending runtime dibuat, perbarui PlayerState, ending requirements, validator, save migration/versioning, dan referensi konten. Sin Alignment tetap terpisah. Jumlah companion bukan syarat ending.

