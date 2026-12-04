# Content Catalogs

Static, serializable definitions are organized by domain. Catalog JSON files contain definitions only; mutable playthrough facts belong in src/state/, while executable rules belong in src/systems/.

## Current manifest

Use [catalog-manifest.json](catalog-manifest.json) as the index of populated catalog files. It records the project version, entity schema version, entity type, source document, and expected record count. Multiple rank-specific weapon files are combined into the shared weapons dataset for validation.

## Populated — v0.003

- sins/sins.json — seven canonical Sin definitions from GDD v0.6.
- kingdoms/kingdoms.json — six canonical Kingdom definitions from World Building v1.0.
- weapons/weapons-ss.json — 15 SS weapons.
- weapons/weapons-sss.json — 10 SSS weapons.
- weapons/weapons-l.json — 5 L weapons.

The full high-tier weapon roster (SS/SSS/L) contains 30 records. See the [weapon catalog guide](weapons/README.md) for field meanings and the distinction between source-derived mechanics and added visual interpretation.

## Item system design source

[ITEM_SYSTEM_DESIGN.md](../../../ITEM_SYSTEM_DESIGN.md) contains the revised non-weapon item design draft (v1.1). It preserves the player's item concepts while recording consistency conflicts and unresolved mechanics.

Important: the item document is a design source only. The items/ directory has no populated item or equipment definitions yet, and catalog-manifest.json intentionally contains no item/equipment counts. Do not treat draft item values or pending references as implemented gameplay rules.

## ID convention

- IDs are stable, lowercase ASCII kebab-case (for example, sylvaen-thal, khazad-dum, and bahamuts-last-breath).
- Display names preserve canonical spelling, punctuation, and diacritics.
- Never derive a display name from an ID or silently rename an existing ID.
- References to not-yet-populated catalogs remain provisional until the target catalog is added and cross-reference validation runs.

## Validation

Catalog batches are checked with the entity schema and validateDataset(). Cross-catalog reference checks only run when the target collection is supplied. Kingdom regionIds are therefore validated against the World Data catalog when it is introduced; the current Sin/Kingdom/Weapon dataset does not pretend that the region catalog already exists.

## Planned catalog batches

- Item and equipment definitions — pending approval of supported entries and any necessary schema extension.
- Enemies and bosses.
- Companions.
- World data.

Do not invent missing balance values or promote unresolved Design Review items into canon.
