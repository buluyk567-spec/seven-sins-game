# Weapon Catalog — v0.003

## Roster

| Rank | Count | Data file | Primary acquisition pattern |
|---|---:|---|---|
| SS | 15 | `weapons-ss.json` | Signature drops from named optional/super bosses |
| SSS | 10 | `weapons-sss.json` | Quest chains, named bosses, and a craft route |
| L | 5 | `weapons-l.json` | Five L-Tier Bosses with the approved first-L exception and final Paradox gate |

All entries come from `WEAPON_LOOT_DESIGN.md` v3.1. The catalog keeps each weapon in its existing category: blade, blunt, polearm, ranged, magic, or exotic.

## How to read a weapon record

- `baseDamage`: exact listed damage from the source specification.
- `description`: combat identity, a separate **Visual concept (art-direction interpretation)**, acquisition/source, and a balance caveat.
- `passives`: passive traits and triggered effects.
- `activeSkills`: named skills with source cooldowns where provided.
- `transforms`: temporary weapon forms, durations, and listed multipliers.
- `curses`: weapon-specific penalties.
- `uniqueProperties`: one-off behavior and applicable universal L rules.
- `lootTableIds`: currently empty because signature reward and loot-table records are not yet populated in this batch.

## Canon versus visual interpretation

**Source-derived:** names, categories, weapon types, ranks, base damage, listed effect values, skill names, cooldowns/durations, acquisition source, and stated prerequisites are transcribed from Weapon & Loot Design v3.1.

**Visual interpretation:** the visual-concept paragraphs add a proposed silhouette, material treatment, surface details, and visual readability so the weapon can be imagined or later handed to a pixel-art artist. They are not additional lore, hidden mechanics, or a claim that final sprites already exist. They can be revised during art direction without silently changing weapon mechanics.

## Declarative effects

Ability effects are stored as serializable descriptors (`type` and `params`), not executable JavaScript. They are data contracts for future gameplay systems; they do not mean weapon functionality has already been implemented.

The source's missing values remain missing: unspecified attack rates, numeric ranges, and undisclosed values are not guessed. All listed damage/cooldown/effect tuning remains subject to combat playtesting.

## Preserved unresolved items and guardrails

- The Devourer appears as the SSS Event Horizon source in Void Dimension and as the final L-Tier Boss/reward source in Vampire Underworld. DESIGN_REVIEW C-17 remains unresolved; the entries are not merged.
- The Draven no-hit event for Eden's End remains unresolved under DESIGN_REVIEW C-18.
- The Sin Meter interaction described by universal L rules remains unresolved under DESIGN_REVIEW C-07; the note is retained, not interpreted as a numeric Sin Alignment rule.
- The World Serpent's Ocean/Serpent Zone and The First Spell's Hidden Library still lack a mapped parent region.
- P5 guardrails are reflected in relevant descriptors: generic instant-kill does not one-shot bosses, armor piercing respects encounter immunity/phase rules, terrain destruction affects breakable terrain only, object creation uses allowed catalog entries, and Paradox rewind excludes world/quest/reward progression.
- L weapon progression keeps Warden of Eden as the sole first-L exception; The Paradox remains the guaranteed fifth reward after the other four L weapons.


## Automated verification

The catalog is covered by the Node.js test suite. [GitHub Actions run #58](../../../../actions/runs/47258604079) passed 24 tests with zero failures, including roster counts, rank assignment, base damage fidelity, L-weapon passive/curse count, and the selected P5 guardrail descriptors.
