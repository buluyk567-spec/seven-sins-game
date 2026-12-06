# ITEM SYSTEM DESIGN

**Version:** 1.1 — Revised Draft  
**Project:** Seven Sins: The Fractured Soul  
**Status:** Design draft; not yet approved as final gameplay rules and not yet populated into catalog JSON  
**Source:** Player-provided Item System Overview v1.0, reviewed against current GDD, World Building, Weapon & Loot Design, Design Review, and entity schema.

---

## 1. Purpose and authority

This document consolidates the player's non-weapon item concepts and records consistency corrections. It does not replace or modify the existing GDD, World Building, Weapon & Loot Design, approved decisions, or open Design Review entries.

### Preservation rules

1. Existing item names, effects, values, rank labels, sources, and broad concepts from the player's v1.0 draft are retained unless a conflict is explicitly marked below.
2. An unresolved item interaction is recorded as **pending**. It is not silently converted into a new game rule.
3. This document does not create a new kingdom, region, race, character, NPC, boss, quest, ending, or gameplay feature.
4. No item key may override the approved open-world rule: the 20 main regions, six kingdoms, and boss locations remain geographically discoverable from the beginning. Any proposed key-based access restriction is held.
5. This document preserves the seven-Sin framework and Sin Alignment. Player direction replaces Moral Compass with Honor (0–100) for moral-action tracking and ending class. Legacy Moral Compass item conditions must be translated or retired when their referenced systems are implemented.
6. Existing approved weapon/loot progression P1–P5 and the five L-weapon rules remain authoritative.
7. No item or equipment JSON catalog records are created by this design-document revision. Catalog population is a later step after the item data and schema requirements are approved.

### Conflict handling

| Subject | Treatment in this draft |
|---|---|
| Seven Keys vs six kingdoms (C-05) | Keep the named key concepts as draft entries. Their count, relationship to the seven Sins, and any access function remain pending. No kingdom/region access gate is created. |
| Seven pages / lore distribution (C-06) | Keep Song of the Seven as its own source concept. Do not merge it with Diary of the First Fracture or decide the Diary's seven-page distribution. |
| Sin Meter / Alignment / Dominance (C-07) | Preserve item effect wording as authored, but do not implement or reinterpret Sin-related bonuses, drift, alignment changes, or Sin values. |
| Moral Compass | Preserve source references as pending. Do not equate Moral Compass with Sin Alignment or invent a numeric range. |
| Companion party / Grimbor conditions | Preserve source references. Do not assume a companion must be active, recruited, or present in a particular slot unless the source already settles it. |
| Hobbit source references | Retain the literal source wording where it appears in the item draft. This document adds no race lore, NPC, settlement, or quest content and does not change World Building. |
| Godslayer boss references | Keep as unresolved external references. No new boss definition or boss identity is created here. |
| Keys and Draven's Seal | The draft's unlock wording is not a permission to close off geography or prevent early boss discovery. Specific encounter or local-container behavior remains pending where it conflicts with World Building. |
| L-tier equipment enchant | The source table listed eight enchant slots for L. This conflicts with the approved L-tier rule that L equipment cannot be upgraded or enchanted; therefore L enchantment is not active. |

---

## 2. Item taxonomy and data responsibilities

The source draft uses eight conceptual groups:

1. Consumables — potions, food, elixirs.
2. Clothing — armor, robes, boots.
3. Scrolls — one-time spell use.
4. Accessories — rings, amulets, badges, marks.
5. Buffs — temporary effects.
6. Crafting Materials — ore, wood, herbs, essences, and special materials.
7. Key Items — quest and unlock-related items.
8. Lore Items — story and dialogue-related items.

For technical data organization, these concepts map to the existing schema as follows:

| Design group | Technical representation |
|---|---|
| Potions, food, scrolls | ItemDefinition with category consumable |
| Armor and clothing | EquipmentDefinition with equipmentType armor |
| Rings, amulets, badges/marks | EquipmentDefinition with equipmentType accessory |
| Buffs | Effects/status granted by consumables, equipment, or another approved source; not automatically a separate inventory object |
| Crafting materials | ItemDefinition with category material |
| Key items | ItemDefinition with category key_item |
| Lore items | ItemDefinition with category lore |
| Currency | ItemDefinition with category currency |

The conceptual category and the storage/filter group are different concerns. The draft's four inventory filter groups — Equipment, Consumable, Material, and Quest — are retained as UI groupings. The placement of currency in those filters is not specified and remains pending; no fifth filter is added by assumption.

---

## 3. Inventory proposal

| Rule | Source proposal | Status |
|---|---|---|
| Starting grid | 5 × 4 = 20 slots | Retained as draft |
| Expanded grid | 8 × 6 = 48 slots, associated with a Dwarf quest | Retained; exact quest and trigger are not defined here |
| Inventory filters | Equipment, Consumable, Material, Quest | Retained |
| Quick slots | 4 slots, keyboard keys 4–7 | Retained |
| Base carrying weight | 100, upgradeable via companion | Retained; unit, calculation, and exact upgrade source pending |
| Consumable stack | Up to 99 per slot | Retained |
| Equipment stack | 1 per slot | Retained |

Clarifications required before implementation:
- Whether the grid is a hard capacity limit for every item type.
- Whether key items, lore items, and currencies occupy grid slots.
- Weight units and how equipped items contribute to carried weight.
- Which companion condition grants capacity upgrades.
- Whether a full inventory blocks pickup, sends items to another location, or uses another rule.
- Whether quick-slot assignment persists through equipment/menu changes.

No new inventory overflow, storage, or banking feature is introduced by this draft.

---

## 4. Consumables — potions and elixirs

A consumable is an inventory item used once to apply its listed effect. Cooldowns below are retained exactly as source proposals. Whether cooldowns are per item, per consumable family, or shared is **pending**.

### 4.1 Health potions

| Name | Source effect | Cooldown | Source |
|---|---|---:|---|
| Minor Healing Potion | +30 HP | 5s | Common chest, merchant |
| Healing Potion | +60 HP | 5s | Common chest, merchant |
| Greater Healing Potion | +120 HP | 8s | Hidden chest, merchant |
| Superior Healing Potion | +250 HP | 10s | Locked chest |
| Ultimate Elixir | Full HP | 60s | Legendary chest |
| Rejuvenation Vial | +30 HP/s for 5s | 15s | Boss drop |
| Lifeblood Flask | +500 HP and cure poison | 30s | Crafted (Vampire) |
| Phoenix Tear | Automatically revive at 50% HP | 1x/day | SSS quest |

### 4.2 Mana potions

| Name | Source effect | Cooldown | Source |
|---|---|---:|---|
| Minor Mana Potion | +20 MP | 5s | Common chest |
| Mana Potion | +50 MP | 5s | Common chest |
| Greater Mana Potion | +100 MP | 8s | Hidden chest |
| Soul Fragment | +30 MP/s for 5s | 15s | Enemy drop (ghost) |
| Arcane Crystal | Full MP | 60s | Legendary chest |

### 4.3 Hybrid potions

| Name | Source effect | Cooldown | Source |
|---|---|---:|---|
| Twin Recovery | +80 HP and +60 MP | 10s | Crafted |
| Blood-Heart Elixir | +150 HP, +100 MP, and -1 sin alignment | 60s | Vampire quest |
| Void Tonic | +100 HP, +100 MP, and -10% DEF for 30s | 45s | Void zone |

The Blood-Heart Elixir's Sin Alignment effect is retained as source text but is not active until C-07 is resolved.

### 4.4 Antidotes and cures

| Name | Source effect | Cooldown | Source |
|---|---|---:|---|
| Antidote | Cure poison | 5s | Common chest |
| Panacea | Cure all debuffs | 15s | Hidden chest |
| Vampire's Cure | Cure vampire curse | 30s | Vampire quest |
| Void Cleanse | Cure corruption | 30s | Dwarf quest |

### 4.5 Consumable rules still pending

- HP/MP recovery cannot be assumed to exceed the character's maximum values.
- Healing-over-time behavior at full HP is not specified.
- Revive priority and simultaneous revive effects are not specified.
- Exact poison, curse, corruption, and debuff definitions are not supplied by this item document.
- The scale of Max HP/MP has not been finalized here; therefore fixed recovery values are not yet balanced or validated.
- The phrase 1x/day needs a defined in-game day and reset behavior.

---

## 5. Food and hunger proposal

### 5.1 Hunger rules from the source

| Rule | Source value | Status |
|---|---:|---|
| Hunger drain | 1 every 30 seconds | Retained; whether this means real-time or in-game time is pending |
| Gluttony active | 2x hunger drain and 2x buff potency | Retained as source proposal; Sin interaction pending C-07 |
| Sloth active | 0.5x hunger drain and 0.5x buff potency | Retained as source proposal; Sin interaction pending C-07 |
| Hunger reaches 0 | HP drains 1%/s and movement -30% | Retained as source proposal |
| Hunger above 80 | HP regeneration 2%/s | Retained as source proposal |

Before implementation, define whether the timer runs during gameplay only, during menus/inventory, while paused, and during loading. The item draft does not resolve those choices.

### 5.2 Tier 1 — common food

| Name | Hunger | Source buff/risk | Source |
|---|---:|---|---|
| Apple | +15 | — | Harvest tree, merchant |
| Bread | +20 | +5% DEF for 60s | Merchant, Hobbit (source wording retained; no new race/NPC content added) |
| Cheese | +15 | +10% HP regeneration for 60s | Merchant |
| Berries | +8 | +3 HP/s for 10s | Harvest |
| Raw Meat | +25 | -5% HP; risk of poison | Hunt animal |

### 5.3 Tier 2 — cooked food

| Name | Hunger | Source buff | Source |
|---|---:|---|---|
| Cooked Meat | +40 | +10% attack for 120s | Cook raw meat |
| Herb Soup | +35 | +15% HP regeneration for 120s | Cooking |
| Grilled Fish | +30 | +5% mana regeneration for 120s | Fishing + cook |
| Bread Loaf | +50 | +10% DEF for 120s | Cooking |
| Dwarven Ale | +25 | +10% attack, -10% accuracy for 90s | Dwarf merchant |

### 5.4 Tier 3 — rare food

| Name | Hunger | Source buff/risk | Source |
|---|---:|---|---|
| Elf Bread (Lembas) | +80 | +20% all stats for 300s; no spoilage | Elf quest |
| Dwarven Feast | +70 | +30% DEF, +20% Max HP for 180s | Dwarf merchant |
| Vampire Wine | +60 | +30% lifesteal for 120s; +5 sin drift | Vampire castle |
| Dragon Steak | +90 | +25% damage for 180s; +5% HP regeneration | Boss drop (drake) |
| Goblin Stew | +50 | +20% random stat for 120s, or poison | Goblin merchant |
| Void Pudding | +40 | +30% critical for 60s; -10 HP/s | Void chest |

The +5 sin drift reference is pending C-07. The exact random-stat pool and poison chance for Goblin Stew are not specified.

### 5.5 Tier 4 — legendary food

| Name | Hunger | Source effect | Source |
|---|---:|---|---|
| Ambrosia | +150 | Full restore and 2x stats for 300s | Side quest (Hobbit; source wording retained only) |
| Fruit of Eden | +100 | Permanent +5 Max HP, stacking | SSS quest |
| Blood of God | +200 | Revive once and full restore | L-Tier boss drop |
| Sinful Delight | +80 | All seven Sin bonuses +50% for 240s | Void Forge craft |

Sinful Delight depends on the unresolved Sin bonus system and is not implemented by this draft.

### 5.6 Spoilage proposal

| Food/item group | Source spoilage |
|---|---|
| Raw food | 3 in-game days |
| Cooked food | 7 in-game days |
| Preserved (potion) | 30 in-game days |
| Legendary | Does not spoil |

The source phrase "Preserved (potion)" is retained but its exact scope is unclear. No rule is inferred for spoilage while stored, equipped, offline, or in paused menus. Elf Bread's explicit no-spoilage note is retained separately.

### 5.7 Food stacking and status interactions pending

- Whether multiple food buffs coexist.
- Whether a repeated buff refreshes, replaces, or stacks duration/potency.
- Raw Meat poison probability and poison definition.
- Random-stat pool and poison probability for Goblin Stew.
- Whether hunger recovery can exceed the hunger maximum.
- How food buff potency interacts with Sin effects.

---

## 6. Clothing and armor

### 6.1 Equipment slots

The source describes four armor positions and one accessory grouping that contains four separate accessory slots. To remove the wording ambiguity:

- Armor positions: Head, Chest, Legs, Feet.
- Accessory positions: Ring 1, Ring 2, Amulet, Badge/Mark.
- Total simultaneously equipped positions under this draft: four armor positions plus four accessory positions.

Badge and Mark remain one shared position in this draft; they are not two additional slots.

### 6.2 Defense formula

The source formula is retained:

\[
DR = \frac{DEF}{DEF + 100} \times 100\%
\]

Examples from the source:
- 50 DEF gives about 33% damage reduction.
- 200 DEF gives about 66% damage reduction.
- 500 DEF gives about 83% damage reduction.

The formula describes the armor/defense proposal only. It does not override boss protections, scripted immunity, weapon P5 guardrails, or any separately approved damage rules.

### 6.3 Armor categories

1. Light Armor — high mobility, low defense.
2. Medium Armor — balanced.
3. Heavy Armor — high defense, low mobility.
4. Robe — magic bonus, very low defense.
5. Hybrid — mixed, medium stats.

The categories are retained as design labels. No movement formula or category multiplier is inferred.

### 6.4 Rank E — common

| Name | Slot | DEF | Bonus | Source |
|---|---|---:|---|---|
| Farmer's Cloth | Chest | 2 | — | Starting |
| Straw Hat | Head | 1 | — | Starting, harvest |
| Worn Boots | Feet | 1 | +5% speed | Starting |
| Leather Pants | Legs | 1 | — | Common chest |
| Apprentice Robe | Chest | 1 | +10 Max MP | Mage start |

### 6.5 Rank D — uncommon

| Name | Slot | DEF | Bonus | Source |
|---|---|---:|---|---|
| Leather Cap | Head | 3 | +5% damage reduction | Hidden chest |
| Leather Armor | Chest | 6 | — | Hidden chest |
| Leather Greaves | Legs | 4 | +10% speed | Hidden chest |
| Leather Boots | Feet | 3 | +5% speed, +5% jump | Hidden chest |

### 6.6 Rank C — rare

| Name | Slot | DEF | Bonus | Source |
|---|---|---:|---|---|
| Iron Helm | Head | 6 | +10% physical resistance | Boss drop |
| Iron Plate | Chest | 15 | +5% Max HP | Boss drop |
| Iron Greaves | Legs | 10 | +5% stamina | Boss drop |
| Iron Boots | Feet | 5 | +10% jump | Boss drop |
| Ranger's Cloak | Chest | 8 | +20% stealth | Elf quest |
| Mage's Robe | Chest | 4 | +20 Max MP, +10% spell | Mage quest |

### 6.7 Rank B — epic

| Name | Slot | DEF | Bonus | Source |
|---|---|---:|---|---|
| Silver Helm | Head | 12 | +15% physical resistance, +10% magic resistance | Locked chest |
| Silver Plate | Chest | 25 | +10% Max HP, +10% CC resistance | Locked chest |
| Silver Greaves | Legs | 15 | +15% speed | Locked chest |
| Silver Boots | Feet | 10 | +15% jump, +10% dash | Locked chest |
| Enchanted Robe | Chest | 8 | +50 Max MP, +20% spell | Magic quest |
| Vampire Cloak | Chest | 12 | +15% lifesteal, -5% holy resistance | Vampire quest |

The abbreviation CC is retained from the source; its exact meaning and status-effect coverage are pending.

### 6.8 Rank A — legendary armor sets

| Set | Pieces/slots | DEF by listed piece order | Source set effects | Source |
|---|---|---|---|---|
| Knight's Regalia | Head/Chest/Legs/Feet | 20/45/30/15 | +10% HP / +15% DEF / +20% damage / +30% all | Kingdom quest |
| Archmage's Vestments | Head/Chest/Legs | 10/20/12 | +50% spell power / +20% MP regeneration / +30% cast speed | Magic quest |
| Shadow's Embrace | Head/Chest/Feet | 8/15/10 | +30% stealth / +50% backstab / +20% critical | Dark Elf quest |
| Dragonbone Armor | Head/Chest/Legs/Feet | 25/50/35/20 | +20% fire resistance / +30% DEF / +20% HP / +30% all | Drakemoor quest |
| Vampire Lord's Regalia | Head/Chest/Legs | 15/30/20 | +20% lifesteal / +30% CC resistance / +50% vampire power | Vampire boss |

The source table labels these set effects as 2/3/4-piece bonuses, but does not map each listed effect to an exact threshold for every set. Section 14 supplies a separate generic 1/2/3/4-piece example. These descriptions are retained without guessing a per-set mapping.

### 6.9 Rank S — mythic armor (source limit: 8 total in game)

| Name | Slot | DEF | Unique effect | Source |
|---|---|---:|---|---|
| Forgeheart Armor | Chest | 60 | Reflect 10% damage; +10% Max HP | Boss drop (Rune Golem) |
| Aegis of Nature | Chest | 45 | +20% HP regeneration; immune to poison | Elf legendary chest |
| Bahamut's Scale | Chest | 55 | +30% fire resistance; +15% all resistance | Dragon legendary chest |
| Nosferatu's Garb | Chest | 40 | +30% lifesteal; immune to charm | Vampire legendary chest |
| Runeplate | Chest | 50 | +30% DEF; immune to knockback | Dwarf legendary chest |
| Goblin Warplate | Chest | 42 | +20% damage; +10% speed | Goblin legendary chest |
| Shadowveil | Chest | 38 | +50% stealth; +30% backstab | Dark Elf legendary chest |
| Crown of Wisdom | Head | 25 | +30% all stats; +50% dialog bonus | SSS quest |

### 6.10 Rank SS — divine armor (source limit: 5 total in game)

| Name | Slot | DEF | Effect | Source |
|---|---|---:|---|---|
| The Pale King's Crown | Head | 40 | Intimidation aura; -30% NPC price | Boss drop |
| Heartwood Robe | Chest | 65 | +30% spell; +100 Max MP; auto-regeneration | Boss drop |
| Titan's Plate | Chest | 100 | +50% HP; immune to knockback | The Titan boss |
| Genie's Silk | Chest | 55 | +40% evasion; +20% magic resistance | Hidden SSS |
| Warden's Shell | Chest | 80 | +40% DEF; reflect 20% | Hidden SSS |

### 6.11 Rank SSS — primordial armor (source limit: 3 total in game)

| Name | Slot | DEF | Effect | Source |
|---|---|---:|---|---|
| Armor of Genesis | Chest | 150 | +100% HP; +50% all resistance; revive once | SSS quest chain |
| Robes of Paradox | Chest | 100 | +50% evasion; +50% spell; immune to CC | Side quest |
| Aegis of Eternity | Chest | 130 | +80% DEF; absorb 50% damage | SSS quest |

### 6.12 Rank L — transcendent armor (source limit: 2 total in game)

| Name | Slot | DEF | Six source passives / effects | Curse | Source |
|---|---|---:|---|---|---|
| Eden's Ward | Chest | 200 | +100% HP; +80% all resistance; reflect 20% damage; immune to CC; +50% all stats; revive once per day | -50% movement speed | Warden of Eden (L-Boss) |
| Void Shroud | Chest | 180 | +80% evasion; 50% HP drain on hit; immune to magic; +100% lifesteal; teleport dash; immune to death once | -20 Max HP/s | The Devourer (L-Boss) |

The six listed effects and curses are preserved as source proposals. Their exact interaction with the weapon L-tier reward sequence is not changed here.

### 6.13 Armor durability proposal

| Rank group | Source durability |
|---|---:|
| E–D | 200 hits |
| C–B | 400 hits |
| A–S | 600 hits |
| SS and above | Indestructible |

Repair cost is described as gold + material. The durability loss formula, the meaning of a hit, exact repair materials, and whether indestructible armor can be repaired are pending.

---

## 7. Scrolls

The source rule is retained: a scroll is a one-time-use item that casts its listed spell without MP cost and without class restriction.

### 7.1 Attack scrolls

| Name | Effect | Area/targets | Source |
|---|---|---|---|
| Fireball Scroll | 80 fire damage | 1 target | Common chest |
| Ice Spike Scroll | 60 ice damage + slow 2s | 1 target | Common chest |
| Lightning Bolt | 100 lightning damage | Line, 3 targets | Hidden chest |
| Poison Cloud | 30 damage/s for 5s | Circular AoE | Hidden chest |
| Meteor Strike | 200 fire damage | AoE 100px | Locked chest |
| Holy Smite | 150 holy damage + stun 2s | 1 target | Priest quest |
| Void Blast | 180 void damage, ignore armor | 1 target | Void chest |
| Dragon Breath | 250 fire damage | Line AoE | Dragon boss drop |
| Chain Lightning | 120 damage × 5 targets | Chain | Dwarf legendary |
| Blizzard | 100 ice damage, freeze 3s | AoE 150px | Elf legendary |

### 7.2 Utility scrolls

| Name | Effect | Source |
|---|---|---|
| Teleport Scroll | Teleport to nearest town | Merchant |
| Town Portal | Open portal to base | Merchant |
| Invisibility Scroll | Invisible for 10s | Hidden chest |
| Feather Fall | Slow fall for 30s | Hidden chest |
| Water Walk | Walk on water for 60s | Hidden chest |
| Detect Trap | Reveal traps for 30s | Locked chest |
| Identify Item | Reveal unknown item stats | Merchant |
| Lockpick Scroll | Open any lock | Hidden chest |
| Summon Horse | Summon mount for 60s | Merchant |
| Stoneskin Scroll | +200 DEF for 30s | Locked chest |

Lockpick Scroll's "any lock" wording is broader than local chest use. It must not become a way to bypass geographic access or story progression rules. Exact lock coverage is pending.

### 7.3 Summon scrolls

| Name | Effect | Source |
|---|---|---|
| Summon Wolf | Wolf ally for 60s | Wolf boss drop |
| Summon Skeleton | Skeleton ally for 60s | Necromancer quest |
| Summon Golem | Golem ally for 60s | Dwarf quest |
| Summon Fairy | Fairy heals ally for 60s | Elf quest |
| Summon Dragon Whelp | Baby dragon for 60s | Dragon quest |
| Summon Void Beast | Void beast for 30s | Void chest |

Active summon limits, duplicate summon behavior, and interactions with the six recruitable companions and unresolved active-party slots are pending. No party-cap rule is created here.

### 7.4 Special scrolls

| Name | Effect | Source |
|---|---|---|
| Revive Scroll | Revive dead companion | Boss drop |
| Resurrect Scroll | Self-revive at 50% HP | Legendary chest |
| Time Stop Scroll | Freeze time for 5s | SSS quest |
| Reality Tear Scroll | Teleport to hidden area | Void chest |
| Wish Scroll | Random rare effect | L-Boss drop |

Wish Scroll's possible outcomes are not defined. Time Stop and Reality Tear must respect world progression and encounter guardrails; their exact behavior is pending.

### 7.5 Scroll crafting proposal

- Recipe base: parchment + ink + magical essence.
- Rank C: 1 essence.
- Rank B: 3 essence + 1 rune.
- Rank A and above: 5 essence + 3 rune + 1 Void Crystal.

The exact material IDs and quantities per recipe are not defined beyond these source rules. Rank mapping and station tier are pending.

---

## 8. Accessories

### 8.1 Accessory positions

1. Ring Slot 1.
2. Ring Slot 2.
3. Amulet Slot.
4. Badge/Mark Slot.

Two rings are separate positions. Whether duplicate rings and their effects can stack is pending.

### 8.2 Rings

#### Rank E–D

| Name | Effect | Source |
|---|---|---|
| Copper Ring | +5 Max HP | Common chest |
| Wooden Ring | +5 Max MP | Common chest |
| Iron Ring | +3 DEF | Common chest |
| Silver Ring | +5 HP, +5 MP | Hidden chest |
| Gold Ring | +10% gold drop | Merchant |

#### Rank C–B

| Name | Effect | Source |
|---|---|---|
| Ring of Vigor | +20 Max HP | Hidden chest |
| Ring of Focus | +20 Max MP | Hidden chest |
| Ring of Protection | +10 DEF | Locked chest |
| Ring of Strength | +10% melee damage | Locked chest |
| Ring of Arcana | +10% spell damage | Locked chest |
| Ring of Swiftness | +15% speed | Locked chest |
| Ring of Regeneration | +2 HP/s | Boss drop |

#### Rank A

| Name | Effect | Source |
|---|---|---|
| Ring of the Titan | +30% HP, +20 DEF | Boss drop |
| Ring of Archmage | +30% spell, +50 MP | Boss drop |
| Ring of Assassin | +30% critical, +20% critical damage | Boss drop |
| Ring of Vampire | +15% lifesteal | Vampire boss |
| Ring of Dragon | +20% fire resistance, +10% all resistance | Dragon boss |
| Ring of Forest | +30% poison resistance, +20 HP regeneration | Elf boss |

#### Rank S

| Name | Effect | Source |
|---|---|---|
| Ring of Seven Sins | +10% all Sin bonuses | SSS quest |
| Ring of Fate | +20% luck, +20% drop rate | Legendary chest |
| Ring of Eternity | +50 HP, +50 MP, +20 DEF | Legendary chest |
| Ring of the Void | +30% damage, -10% Max HP | Void chest |
| Ring of Balance | +20% all Sin bonuses | Balance quest |

Sin bonus effects remain pending C-07.

#### Rank SS

| Name | Effect | Source |
|---|---|---|
| Ring of the Pale King | +40% vampiric power | Boss drop |
| Ring of Genesis | +50% all stats | Side quest |
| Ring of the First Smith | +30% crafting success | Dwarf quest |

#### Rank SSS

| Name | Effect | Source |
|---|---|---|
| Ring of Creation | +30% all stats, +20% craft | SSS quest |
| Ring of Paradox | +50% critical, +50% critical damage, +30% evasion | SSS quest |

#### Rank L

| Name | Effect | Source |
|---|---|---|
| Ring of Godslayer | +100% damage, but +100% damage taken | The Godslayer boss |

The Godslayer boss reference is not a new boss definition. It remains an unresolved external reference until matched to an already approved boss or separately approved.

### 8.3 Amulets

#### Rank E–C

| Name | Effect | Source |
|---|---|---|
| Bone Amulet | +5 HP | Common chest |
| Silver Amulet | +10 HP | Hidden chest |
| Moon Amulet | +10 MP regeneration | Night quest |
| Fang Amulet | +5% poison resistance | Hunt quest |
| Rabbit Foot | +5% luck | Hunter quest |

#### Rank B–A

| Name | Effect | Source |
|---|---|---|
| Amulet of Health | +50 HP | Locked chest |
| Amulet of Mana | +50 MP | Locked chest |
| Amulet of Protection | +20 DEF | Locked chest |
| Amulet of Power | +15% damage | Boss drop |
| Amulet of Speed | +20% speed | Boss drop |

#### Rank S

| Name | Effect | Source |
|---|---|---|
| Amulet of the Seven | +10% all Sin bonuses | SSS quest |
| Amulet of the Sun | +30% fire damage, +20% holy damage | Sun temple quest |
| Amulet of the Moon | +30% ice damage, +20% void damage | Moon temple quest |

#### Rank SS / SSS / L — source rank not assigned per item

| Name | Effect | Source wording |
|---|---|---|
| Amulet of Eden | +50% all stats, revive once | Warden boss |
| Amulet of Void | +60% void damage, immune to corruption | Void quest |
| Amulet of Godslayer | +100% damage, +100% HP, immune to CC | L-boss drop |

The source groups these entries under SS–SSS–L without specifying the rank of each item. Their individual ranks remain pending and are not guessed.

### 8.4 Badges / Marks

A Badge is described as a unique item that marks a player achievement or choice. The source gives one shared Badge/Mark position.

| Name | Effect | Source |
|---|---|---|
| Badge of the Brave | +5% damage | First boss quest |
| Badge of the Wise | +5% spell damage | Lore hunter quest |
| Badge of the Merciful | +10% healing, +5 moral | Save 10 NPCs |
| Badge of the Ruthless | +10% damage, -5 moral | Kill 10 NPCs |
| Badge of the Merchant | +20% gold drop | Sell 50 items |
| Badge of the Explorer | +10% speed, +10% jump | Find 30 chests |
| Badge of the Survivor | +50 Max HP | Complete Act 1 |
| Badge of the Fractured | +5 all Sin, -5 moral | Embrace all seven Sins |
| Badge of Balance | +10% all stats | All seven Sins equal |
| Badge of the Void | +20% void resistance, immune to corruption | Void quest |
| Badge of the First | +10% all stats | Finish first SSS quest |
| Badge of the Godslayer | +30% all stats | Defeat all five L-bosses |

Moral and Sin values/effects remain pending their existing design decisions. "Badge of the Godslayer" does not create or confirm a boss named Godslayer.

---

## 9. Buffs and elixirs as temporary effects

The source lists Buffs as an item category. For technical clarity, this revision distinguishes the source that grants an effect from the temporary effect itself. A tonic/elixir can be a consumable item; the resulting active buff is a status/effect. A separate buff item is not created unless a later design explicitly requires one.

The source duration range is 30–300 seconds.

### 9.1 Stat buffs

| Name | Effect | Duration | Source |
|---|---|---:|---|
| Strength Tonic | +30% melee damage | 120s | Crafted |
| Arcane Elixir | +30% spell damage | 120s | Crafted |
| Iron Skin | +30% DEF | 120s | Crafted |
| Speed Rush | +30% speed | 60s | Crafted |
| Jump Boost | +50% jump | 120s | Crafted |
| Regen Aura | +5 HP/s | 180s | Crafted |
| Mana Flow | +5 MP/s | 180s | Crafted |

### 9.2 Elemental buffs

| Name | Effect | Duration | Source |
|---|---|---:|---|
| Fire Resistance | +50% fire resistance | 180s | Crafted |
| Ice Resistance | +50% ice resistance | 180s | Crafted |
| Lightning Resistance | +50% lightning resistance | 180s | Crafted |
| Poison Immunity | Immune to poison | 120s | Crafted |
| Void Resistance | +50% void resistance | 180s | Crafted |
| Holy Resistance | +50% holy resistance | 180s | Crafted |

### 9.3 Sin elixirs

| Name | Effect | Duration | Source |
|---|---|---:|---|
| Pride Elixir | 2x Pride skill power | 30s | SSS quest |
| Greed Elixir | 2x Greed skill power | 30s | SSS quest |
| Lust Elixir | 2x Lust skill power | 30s | SSS quest |
| Sloth Elixir | 2x Sloth skill power | 30s | SSS quest |
| Wrath Elixir | 2x Wrath skill power | 30s | SSS quest |
| Envy Elixir | 2x Envy skill power | 30s | SSS quest |
| Gluttony Elixir | 2x Gluttony skill power | 30s | SSS quest |

Sin skill power behavior is pending C-07. The seven names are retained and do not redefine Sin mechanics.

### 9.4 Rare buffs

| Name | Effect | Duration | Source |
|---|---|---:|---|
| Berserker's Fury | +50% damage, -30% DEF | 60s | Boss drop |
| Phantom Step | +50% evasion | 30s | Dark Elf quest |
| Divine Blessing | +30% all stats | 180s | Priest blessing |
| Vampire's Kiss | +30% lifesteal | 60s | Vampire quest |
| Dragon's Roar | +20% damage, immune to fear | 120s | Dragon quest |
| Void Touch | +50% void damage, immune to corruption | 180s | Void quest |

### 9.5 Buff interaction questions

- Whether effects in the same group stack, replace, or refresh.
- Whether opposing effects cancel one another.
- Whether a repeated consumable refreshes duration or adds potency.
- Whether the same effect from food, potion, equipment, and NPC sources shares one stacking rule.
- Exact definitions of fear, charm, CC, and other status names.

---

## 10. Crafting materials

### 10.1 Ores

| Name | Source use | Source |
|---|---|---|
| Copper Ore | Rank E–D crafting | Mining |
| Iron Ore | Rank C crafting | Mining |
| Silver Ore | Rank B crafting | Mining |
| Gold Ore | Rank A crafting | Mining |
| Mithril | Rank S crafting | Dwarf deep mine |
| Adamantite | Rank SS crafting | Dragon Peak |
| Void Ore | Rank SSS crafting | Void zone |
| Primordial Ore | Rank L crafting | The Five bosses |

### 10.2 Woods

| Name | Source use | Source |
|---|---|---|
| Oak Wood | Basic crafting | Harvest |
| Pine Wood | Basic crafting | Harvest |
| Ebony Wood | Rank B crafting | Dark forest |
| Crystal Wood | Rank A crafting | Elf sacred grove |
| Void Wood | Rank S crafting | Void zone |

### 10.3 Herbs

| Name | Source use | Source |
|---|---|---|
| Healing Herb | Potion base | Harvest |
| Mana Herb | Potion base | Harvest |
| Poison Herb | Poison crafting | Harvest |
| Fire Herb | Fire potion | Volcano |
| Ice Herb | Ice potion | Snow area |
| Moon Herb | Rare potion | Night harvest |
| Sun Herb | Holy potion | Day harvest |
| Void Herb | Void crafting | Void zone |

### 10.4 Essences

| Name | Source use | Source |
|---|---|---|
| Fire Essence | Fire enchant | Fire monster |
| Ice Essence | Ice enchant | Ice monster |
| Lightning Essence | Lightning enchant | Storm monster |
| Nature Essence | Nature enchant | Forest monster |
| Death Essence | Necromancy crafting | Undead monster |
| Holy Essence | Holy crafting | Angel monster |
| Void Essence | Void crafting | Void monster |
| Sin Essence | Sin crafting | Boss drop |

### 10.5 Special materials

| Name | Source use | Source |
|---|---|---|
| Soul Shard | Weapon upgrade | Enemy drop |
| Void Crystal | Rank S+ crafting | Void zone |
| Rune Fragment | Enchant | Dwarf drop |
| Fracture Shard | Rank SS crafting | Fracture zone |
| Memory Echo | Lore unlock | Boss drop |
| Dragon Scale | Dragon crafting | Dragon boss |
| Vampire Fang | Vampire crafting | Vampire boss |
| Elf Tear | Elf crafting | Elf quest |
| Goblin Tinker | Goblin crafting | Goblin quest |
| Troll Bone | Troll crafting | Troll boss |

Goblin Tinker is retained exactly as written. Whether it is a material name, component, or typo is pending; it is not silently renamed.

---

## 11. Key items

The following names and source descriptions are retained as draft entries:

| Name | Source-listed use | Source |
|---|---|---|
| Forest Key | Open forest gates | Forest quest |
| Dwarf Key | Open dwarf gates | Dwarf quest |
| Vampire Key | Open castle gates | Vampire quest |
| Dragon Key | Open dragon gates | Dragon quest |
| Goblin Key | Open goblin gates | Goblin quest |
| Dark Elf Key | Open shadow gates | Dark Elf quest |
| Void Key | Open void gates | Void quest |
| Lockpick | Open Locked chest | Merchant |
| Rune Key | Open Rune chest | Dwarf quest |
| Troll Riddle Key | True Ending requirement | Troll side quest |
| Fracture Seal | Stop corruption | Act 2 quest |
| Sin Essence Bag | Carry seven Sin Essence | Act 3 quest |
| Draven's Seal | Unlock Draven fight | Act 3 quest |

### Key access safeguard

The seven region/kingdom gate functions are **held**, not implemented. They cannot make a kingdom, main region, boss location, or main geographic route inaccessible. This follows the approved open-world rules and W-01/W-02.

Troll Riddle Key remains recorded because it is already referenced in the approved Warden of Eden / Eden's End source requirements. This item document does not change that existing requirement.

Lockpick, Rune Key, Fracture Seal, Sin Essence Bag, and Draven's Seal retain their source wording, but their exact local interaction and encounter behavior require consistency review. Draven's Seal must not invalidate the approved early-discovery/sequence-break direction for bosses.

The Seven Keys relationship remains open under C-05. No seventh-kingdom, extra race, or new geography is inferred.

---

## 12. Lore items

Lore items are described as non-combat items that unlock dialogue, story, or ending-related content.

### 12.1 Song of the Seven — seven pages

| Page | Source location | Source effect |
|---|---|---|
| I — Pride | Elf library | +Pride dialogue |
| II — Greed | Dwarf vault | +Greed dialogue |
| III — Lust | Vampire boudoir | +Lust dialogue |
| IV — Sloth | Goblin swamp | +Sloth dialogue |
| V — Wrath | Dragon volcano | +Wrath dialogue |
| VI — Envy | Dark Elf altar | +Envy dialogue |
| VII — Gluttony | Void feast | +Gluttony dialogue |

The source says completing 7/7 unlocks the True Ending path. This remains a separate Song of the Seven concept. It is not declared to be the same object as Diary of the First Fracture, and it does not settle C-06.

### 12.2 Other lore entries

| Name | Source location | Source effect |
|---|---|---|
| Diary of First Fracture | Void zone | Lore about MC origin |
| Draven's Journal | Draven room | Special dialogue |
| Aria's Letter | Aria room | Romance route |
| Kaizo's Note | Shadow guild | Betrayal warning |
| Seraphina's Diary | Sun temple | Backstory about fanaticism |
| Ancient Runes | Dwarf mine | Craft recipe unlock |
| Elven Songs | Elf library | Nature weapon bonus |
| Vampire Codex | Vampire library | Lifesteal weapon bonus |

These are references to existing named characters, places, or systems from the source material. This item document does not create new character, romance, faction, area, recipe, or weapon systems. Exact references and unlock conditions must be cross-checked against their authoritative design documents before catalog creation.

---

## 13. Currency

### 13.1 Currency and currency-like material entries

| Name | Source use | Source |
|---|---|---|
| Gold Crown | Main currency | Enemy, chest, quest |
| Silver Coin | Small currency | Enemy |
| Copper Coin | Smallest currency | Enemy |
| Soul Shard | Upgrade currency | Enemy drop |
| Void Crystal | High-tier crafting | Void boss |
| Rune Fragment | Enchant | Dwarf drop |
| Memory Echo | Lore unlock | Boss drop |
| Sin Essence | Sin crafting | Boss drop |

Soul Shard, Void Crystal, Rune Fragment, Memory Echo, and Sin Essence are already listed under crafting materials. They are single conceptual items with multiple source-listed uses, not separate duplicate item definitions.

### 13.2 Currency exchange proposal

| Source exchange statement | Status |
|---|---|
| 100 Copper = 1 Silver | Draft conversion |
| 100 Silver = 1 Gold | Draft conversion |
| 100 Gold = 1 Soul Shard (equivalent) | Wording/meaning pending; not an enabled exchange |
| 10 Soul Shard = 1 Void Crystal | Draft conversion |

The word "equivalent" in the Gold/Soul Shard line is ambiguous. These values are documented but are not yet implemented as exchange recipes or automatic conversion rules. Pricing, currency caps, and fractional handling are not defined.

---

## 14. Item acquisition and drop design

### 14.1 Seven source groups

1. **Chest:** Common, Hidden, Locked, Boss, Legendary.
2. **Merchant / Shop:** each kingdom has a merchant specialty; source-listed stock refresh is seven in-game days except Goblin at three days.
3. **Crafting:** Blacksmith (weapon/armor), Alchemist (potion/scroll), Enchanter (rune/accessory), Cook (food).
4. **Enemy drop:** ordinary enemy, elite enemy, and boss reward sources.
5. **Harvest / Mine / Fish:** herbs, ore, fish, and wood; the source says tools are required.
6. **Quest reward:** main quest, side quest, and companion quest sources.
7. **NPC gift:** companion affection/loyalty and village-NPC dialogue rewards.

The source also lists Void Forge separately as a crafting station for SSS/L recipes. This is retained in the station section below. No additional merchant, NPC, or crafting station is created.

### 14.2 Drop allocation by item type

| Item type | Common chest | Hidden chest | Locked chest | Boss |
|---|---:|---:|---:|---:|
| Consumable | 50% | 30% | 20% | 40% |
| Material | 30% | 20% | 10% | 30% |
| Scroll | 10% | 25% | 20% | 10% |
| Ring | 5% | 15% | 25% | 10% |
| Amulet | 3% | 7% | 15% | 5% |
| Badge | 2% | 3% | 5% | 5% |
| Key | 0% | 0% | 5% | 0% |

Each column totals 100%. These are category-allocation weights from the source, not individual per-item probabilities. The method for choosing a specific item inside each category is not specified.

This non-weapon item allocation does not replace, duplicate, or alter the approved weapon loot pipeline P4. Weapon rank selection and guaranteed/signature weapon rewards remain governed by WEAPON_LOOT_DESIGN.md.

### 14.3 Area drop pools

The following names and pools are transcribed from the source draft. They are not proof that every named entry already has a catalog definition.

#### Forest of Whispers

This is the source label for the opening/vertical-slice drop-pool grouping. In World Building, the canonical world-map region remains **Whispering Woods**; Forest of Whispers is not introduced as a separate region.

| Chest | Source item pool |
|---|---|
| Common | Minor Healing Potion, Apple, Healing Herb, Oak Wood, Copper Ore, Farmer's Cloth |
| Hidden | Healing Potion, Bread, Mana Herb, Leather Cap, Leather Armor, Silver Ring |
| Locked | Greater Healing Potion, Cooked Meat, Ring of Vigor, Amulet of Health, Iron Helm |
| Boss | Greater Healing Potion, Iron Plate, Ring of Regeneration, Badge of the Brave |
| Legendary | Superior Healing Potion, Elf Bread, Ring of the Forest, Amulet of the Sun |

The source uses "Ring of the Forest" here, while the accessory list uses "Ring of Forest". Name matching remains pending; neither spelling is silently discarded.

#### Drakemoor — Volcano

| Chest | Source item pool |
|---|---|
| Common | Fire Resistance Potion, Fire Herb, Iron Ore, Silver Ore, Leather Boots |
| Hidden | Greater Fire Res, Strength Tonic, Iron Plate, Silver Plate, Ring of Strength |
| Locked | Fire Essence, Berserker's Fury, Dragon Scale, Ring of Dragon, Amulet of Power |
| Boss | Dragon Scale, Ring of the Titan, Amulet of the Sun, Badge of the Ruthless |
| Legendary | Dragon Steak, Amulet of Eden, Dragonbone Armor, Ring of Genesis |

Fire Resistance Potion and Greater Fire Res do not have complete corresponding entries in the potion list. Their names remain in the pool as unresolved item references.

#### Khazad-Dûm — Dwarf

| Chest | Source item pool |
|---|---|
| Common | Minor Mana Potion, Iron Ore, Copper Ore, Dwarven Ale, Iron Helm |
| Hidden | Mana Potion, Gold Ore, Silver Plate, Rune Fragment, Iron Greaves |
| Locked | Greater Mana Potion, Mithril, Amulet of Protection, Ring of Focus |
| Boss | Rune Fragment, Runeplate, Ring of the First Smith, Badge of the Wise |
| Legendary | Mithril, Forgeheart Armor, Ring of the Titan, Worldbreaker (SS weapon reference) |

#### Nosferatum — Vampire

| Chest | Source item pool |
|---|---|
| Common | Blood Vial, Vampire Wine, Cursed Coin, Silver Ring |
| Hidden | Lifeblood Flask, Vampire's Cure, Vampire Cloak, Ring of Vampire |
| Locked | Greater Healing Potion, Amulet of Power, Silver Plate, Nosferatu's Garb |
| Boss | Vampire Fang, The Pale King's Crown, Badge of the Merciful |
| Legendary | Blood of God, Nosferatu's Garb (S), Ring of the Pale King (SS) |

Blood Vial and Cursed Coin have no detailed item entries in the category lists. Their definitions remain pending. The source labels Nosferatu's Garb as S in the Legendary pool, consistent with the S armor list.

#### Grob'thak — Goblin

| Chest | Source item pool |
|---|---|
| Common | Goblin Stew, Scrap Metal, Bombs x3, Poison Herb, Copper Coin |
| Hidden | Goblin Stew (good), Fireball Scroll, Ring of Swiftness, Leather Boots |
| Locked | Greater Healing Potion, Amulet of Speed, Goblin Warplate, Ring of Assassin |
| Boss | Goblin Tinker, Amulet of Power, Badge of the Explorer |
| Legendary | Big Boom Cannon (S weapon reference), Ring of Fate (S), Amulet of the Seven (S) |

Scrap Metal and Bombs x3 do not have detailed entries in the category lists. "Goblin Stew (good)" is a pool label; the source does not define how it differs from Goblin Stew. Big Boom Cannon is a weapon reference and is not defined in this non-weapon document.

#### Umbra-Vale — Dark Elf

| Chest | Source item pool |
|---|---|
| Common | Smoke Bomb, Silent Boots, Poison Herb, Shadow Cloth |
| Hidden | Invisibility Scroll, Shadow's Embrace, Ring of Swiftness, Amulet of Speed |
| Locked | Detect Trap Scroll, Shadowveil, Amulet of the Moon, Ring of Assassin |
| Boss | Amulet of the Moon, Shadowveil, Badge of the Wise |
| Legendary | Ring of Balance (S), Amulet of the Void (SS), Mirror of Sins (SS reference) |

Smoke Bomb, Silent Boots, and Shadow Cloth have no detailed entries in the category lists. "Amulet of the Void" differs from the listed "Amulet of Void"; name matching is pending. Mirror of Sins is retained as an external SS item reference, not defined here.

#### Void Zone — Act 3

| Chest | Source item pool |
|---|---|
| Common | Void Cleanse, Void Herb, Memory Echo, Void Crystal |
| Hidden | Void Tonic, Resurrect Scroll, Amulet of Void, Ring of the Void |
| Locked | Time Stop Scroll, Reality Tear Scroll, Amulet of Eden, Void Shroud |
| Boss | Fracture Shard, Memory Echo, Ring of the Void, Badge of the Void |
| Legendary | Codex of Genesis (SS weapon/reference), Void Shroud (L), Ring of Godslayer (L) |

Codex of Genesis and other weapon references remain outside the item catalog. The source's Amulet of Eden and Void Shroud entries are retained without deciding additional rank or boss-source conflicts.

### 14.4 Unmatched item names requiring review

The following source pool names lack a complete matching entry in the preceding category lists or have a naming/rank mismatch:

- Fire Resistance Potion; Greater Fire Res.
- Blood Vial; Cursed Coin.
- Scrap Metal; Bombs x3.
- Smoke Bomb; Silent Boots; Shadow Cloth.
- Goblin Stew (good).
- Ring of the Forest vs Ring of Forest.
- Amulet of the Void vs Amulet of Void.
- Goblin Tinker meaning.
- External references such as Worldbreaker, Big Boom Cannon, Mirror of Sins, and Codex of Genesis.

These entries are intentionally not auto-created or renamed. They remain in the draft drop pools pending owner review.

---

## 15. Merchant system

### 15.1 Merchant specialties

| Kingdom/source label | Specialty | Inventory refresh |
|---|---|---|
| Elf | Nature items, potion, food | 7 days |
| Dwarf | Ore, weapon, armor | 7 days |
| Dragon | Fire items, weapon | 7 days |
| Vampire | Lifesteal, dark items | 7 days |
| Goblin | Random, cheap | 3 days |
| Dark Elf | Stealth, poison | 7 days |

"Dragon" is the source label for the Drakemoor specialty, not a seventh kingdom. The final merchant identity/placement is not expanded here.

### 15.2 Rank price factors

| Rank | Source base price |
|---|---:|
| E | 10 Gold |
| D | 50 Gold |
| C | 200 Gold |
| B | 500 Gold |
| A | 2,000 Gold |
| S | 10,000 Gold |
| SS | 50,000 Gold |
| SSS | 200,000 Gold, if a merchant sells it |
| L | Not sold; boss only |

The source does not define how a rank price maps to consumables/materials without a rank. No price is inferred for unranked goods.

### 15.3 Discount proposals

| Source condition | Discount |
|---|---:|
| Pride dialogue | -5% |
| Lust dialogue | -10% |
| Greed item | -15% |
| Badge of the Merchant | -20% |
| Companion Grimbor | -10% |
| Vampire Crown | -30% |

Sin-related discounts depend on C-07. "Greed item" and "Vampire Crown" are not uniquely identified by this document and remain unresolved references. Grimbor's discount condition (recruited, active, or another condition) is not guessed; see the existing companion/party decisions.

---

## 16. Crafting system

### 16.1 Five source-listed stations

1. Alchemist Bench — potion, elixir, scroll.
2. Blacksmith Forge — weapon, armor.
3. Enchanter Altar — accessory, enchant.
4. Cooking Fire — food, meal.
5. Void Forge — SSS and L-tier crafting.

### 16.2 Craft rank table

| Item rank | Source station label | Material count/cost | Time |
|---|---|---:|---:|
| E | Basic bench | 3 materials | 0s (instant) |
| D | Basic bench | 5 materials | 5s |
| C | Upgraded bench | 10 materials | 10s |
| B | Upgraded bench | 20 materials | 30s |
| A | Advanced bench | 50 materials | 60s |
| S | Advanced bench | 100 materials | 120s |
| SS | Master bench | 200 materials + 1 unique | 300s |
| SSS | Void Forge | 500 materials + 3 unique | 600s |
| L | Void Forge | 1,000 materials + 5 unique | 1,800s |

"Basic bench", "Upgraded bench", "Advanced bench", and "Master bench" are labels in the source rank table but are not additional entries in the five-station list. Their mapping to the five stations and the meaning of total material count versus recipe-specific quantities are pending.

L-tier crafting remains a source proposal and must not be confused with upgrading or enchanting an existing L item. The approved rule that L equipment cannot be upgraded or enchanted remains authoritative.

### 16.3 Craft success proposal

- Base success: 90%.
- +5% per companion with crafting skill.
- +10% if Grimbor is in the party.
- +5% when crafting during daytime.
- -10% if materials are insufficient (source says "risk").

Pending:
- Whether success rate is capped at 100%.
- Whether Grimbor's bonus duplicates the per-companion crafting bonus.
- Whether insufficient materials should block crafting or trigger a separate risk rule.
- What materials are consumed on failure.
- Whether craft time uses real time or in-game time.
- How active-party uncertainty affects companion bonuses.

### 16.4 Enchant system proposal

The source lists these enchant-slot counts:

| Equipment rank | Source enchant slots | Status |
|---|---:|---|
| E | 0 | Draft |
| D | 1 | Draft |
| C | 2 | Draft |
| B | 3 | Draft |
| A | 4 | Draft |
| S | 5 | Draft |
| SS | 6 | Draft |
| SSS | 7 | Draft |
| L | 8 | Not active — conflicts with approved L no-enchant rule |

Source enchant types:
- Damage: fire, ice, lightning, void, holy.
- Defense: fire, ice, lightning, void, holy.
- Stats: HP, MP, speed, critical.
- Special: lifesteal, thorns, regeneration.

The source says every equipment has enchant slots, but no exact recipe, slot compatibility, replacement behavior, or stacking rules are defined. Rank L is explicitly excluded by the approved L-tier restriction.

---

## 17. Armor set bonus proposal

The source proposes that a complete armor set grants additional bonuses. It also states that set bonuses apply only to armor rank A and above; E, D, C, and B armor do not have sets.

Example — Knight's Regalia:
- 1 piece: +10% HP.
- 2 pieces: +15% DEF.
- 3 pieces: +20% damage.
- 4 pieces: +30% all stats + unique skill.

This generic example is retained. It does not resolve the per-set threshold ambiguity recorded in section 6.8. Exact unique skills are not described and are not invented here.

---

## 18. Count and checklist reconciliation

The original checklist contains several totals that exceed the number of entries explicitly listed in its tables. The following is a count of named entries currently visible in the source lists, not a cap or target:

| Group | Explicitly listed entries |
|---|---:|
| Health, mana, hybrid, and cure potions | 20 |
| Food entries | 20 |
| Scroll entries | 31 |
| Temporary buff/effect entries | 26 |
| Crafting material entries across ores, woods, herbs, essences, and special materials | 39 |
| Key item entries | 13 |
| Lore entries including the seven Song of the Seven pages | 15 |

These counts replace unsupported checklist claims of 50+ potions, 30+ food, 40+ scrolls, 30+ buffs, 40+ materials, and 15+ key items for the purpose of describing the current written draft. They do not prevent the player from adding more items later.

The armor and accessory limits are retained as source claims where stated (for example, eight S armor and five SS armor), but the count of all set pieces and the individual ranks of some high-tier amulets still need cross-checking. The original final checklist's SS/SSS/L totals are not used as validated totals because they do not line up cleanly with the per-rank tables.

---

## 19. Open questions before gameplay implementation

The following are deliberately left unresolved:

1. Inventory weight units, overflow behavior, currency placement, and companion upgrade condition.
2. Cooldown grouping and interactions across consumables.
3. Maximum HP/MP behavior for fixed and full-recovery effects.
4. Revive priority across Phoenix Tear, Blood of God, Revive Scroll, and Resurrect Scroll.
5. Hunger time basis, pause/menu behavior, and maximum hunger.
6. Food buff stacking, refresh, replacement, spoilage scope, and poison probabilities.
7. Armor durability loss per hit and repair recipe.
8. Per-set mapping for 2/3/4-piece bonuses and exact set unique skills.
9. Meaning of CC, vampiric power, all stats, all resistance, and other undefined stat terms.
10. Ring/accessory duplicate stacking and whether a Badge and Mark share the same slot.
11. Individual ranks of Amulet of Eden, Amulet of Void, and Amulet of Godslayer.
12. Exact outcomes for Wish Scroll and summon limits.
13. Material naming and missing drop-pool definitions listed in section 14.4.
14. Currency exchange semantics, especially Gold Crown to Soul Shard.
15. Merchant prices for unranked consumables/materials, stock selection, and discount conditions.
16. Crafting station tier mapping, recipe-specific materials, failure costs, and success-rate stacking.
17. Exact enchant recipes and compatibility for ranks E–SSS; L remains excluded.
18. Seven Keys role and broad distribution are defined in section 21; exact placements are finalized with regional quests.
19. Diary and Song are separate collections as defined in section 21; Diary micro-locations remain open.
20. Honor is the moral-action tracker and determines ending class; score values and repeatable-action rules are set when quests/encounters are authored.
21. Unresolved source references to Hobbit, Godslayer, and item names not defined in the main lists.
22. Whether any additional source-listed item needs a distinct identity or is only a drop-pool alias.

---

## 20. Catalog implementation boundary

The existing schema version 1 already contains:
- ItemDefinition categories: consumable, currency, lore, key_item, material.
- EquipmentDefinition types: armor and accessory.
- Serializable EffectDescriptor values with type and params.
- Stack instances separated from item definitions.
- Equipment instances separated from equipment definitions.

The schema does not yet represent every field in this design draft (for example, food spoilage, item weight, armor durability, set membership/thresholds, or enchant slots). Do not add ad-hoc JSON properties because the current schema rejects unknown fields. Any schema extension must be reviewed as its own change and must not encode unresolved gameplay rules.

Recommended catalog sequence:
1. Approve the item/equipment data fields and names that are supported by this document.
2. Decide whether the current schema is sufficient or needs a separately reviewed extension.
3. Create item definitions for supported consumables, materials, currencies, keys, and lore entries.
4. Create equipment definitions for supported armor and accessories.
5. Add reference validation only after loot tables, quests, regions, bosses, and other target catalogs exist.
6. Add automated tests for canonical IDs, counts, effects, rank fidelity, and deliberate unresolved references.

**Current result:** this document is a revised design draft only. The item catalog directory remains unpopulated; the manifest does not claim an item/equipment record count; no gameplay runtime or balance behavior is implemented.


---

## 21. Tabel kanonis lore dan kunci — arahan pemain 2026-12-06

| Koleksi | Bentuk dan distribusi | Fungsi kanonis |
|---|---|---|
| Seven Keys | Tujuh kunci bertema tujuh Sin. Pride–Sylvaen'thal; Greed–Khazad-Dûm; Lust–Nosferatum; Sloth–Grob'thak; Wrath–Drakemoor; Envy–Umbra-Vale; Gluttony–The Scar/Great Fracture. | Membuka ruang lore/treasure opsional. Tidak membuka region, boss room, atau ending. |
| Song of the Seven | Tujuh halaman. Pride–perpustakaan Elf; Greed–vault Dwarf; Lust–boudoir Vampire; Sloth–rawa Goblin; Wrath–volcano Dragon; Envy–altar Dark Elf; Gluttony–Void feast. | Lore/dialogue tentang tujuh sin. 7/7 tetap memenuhi salah satu syarat reward Warden, bukan syarat kelas ending. |
| Diary of the First Fracture | Tujuh halaman: satu di Whispering Woods dan satu di tiap enam kerajaan. Titik lokasi mikro belum ditetapkan. | Petunjuk asal-usul MC dan Great Fracture; tidak digabung dengan Song dan tidak menentukan kelas ending. |

Seven Keys adalah koleksi simbolik/lore. Kunci fisik yang dijatuhkan guardian untuk pintu boss adalah objek akses encounter yang berbeda. Tidak ada kerajaan ketujuh.
