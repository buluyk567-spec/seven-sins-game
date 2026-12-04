# Data

This folder contains static, serializable content definitions and their contracts.

- `schema.js` — entity contracts and schema constants (schema version 1).
- `validate.js` — dependency-free entity, dataset, and reference validator.
- `SCHEMA_GUIDE.md` — entity overview, validation API, deliberate boundaries, and unresolved design rules.
- `catalogs/` — content definitions organized by domain; catalog records are added in a later milestone.

Definitions describe what content exists. They do not store mutable facts from an individual playthrough. Mutable player/world data belongs in `src/state/`.

Catalog data must remain serializable. Conditions and effects use declarative descriptors instead of raw JavaScript functions.

See [SCHEMA_GUIDE.md](SCHEMA_GUIDE.md) for the complete current contract summary.
