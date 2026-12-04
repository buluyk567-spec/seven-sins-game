# Content Catalogs

Static, serializable definitions are organized by domain. Catalog JSON files contain definitions only; mutable playthrough facts belong in `src/state/`, while executable rules belong in `src/systems/`.

## Current manifest

Use [catalog-manifest.json](catalog-manifest.json) as the index of populated catalog files. It records the project version, entity schema version, entity type, source document, and expected record count.

## Populated — v0.003, Batch 1

- `sins/sins.json` — the seven canonical Sin definitions from GDD v0.6.
- `kingdoms/kingdoms.json` — the six canonical Kingdom definitions from World Building v1.0.

## ID convention

- IDs are stable, lowercase ASCII kebab-case (for example, `sylvaen-thal` and `khazad-dum`).
- Display names preserve canonical spelling, punctuation, and diacritics.
- Never derive a display name from an ID or silently rename an existing ID.
- References to not-yet-populated catalogs remain provisional until the target catalog is added and cross-reference validation runs.

## Validation

Catalog batches are checked with the entity schema and `validateDataset()`. Cross-catalog reference checks only run when the target collection is supplied. Kingdom `regionIds` are therefore validated against the World Data catalog when it is introduced; the current Sin/Kingdom-only dataset does not pretend that the region catalog already exists.

## Planned catalog batches

Weapons, items/equipment, enemies/bosses, companions, and world data will be populated in separate batches from their authoritative design documents. Do not invent missing balance values or promote unresolved Design Review items into canon.
