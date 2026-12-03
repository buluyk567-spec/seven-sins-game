# Data

This folder contains static, serializable content definitions and their validation contract.

- schema.js — reserved for v0.002 entity contracts.
- validate.js — reserved for v0.002 data validation.
- catalogs/ — content definitions organized by domain.

Definitions describe what content exists. They do not store mutable facts from an individual playthrough. Prefer JSON for content catalogs when practical. Do not place raw executable functions in catalog data; use declarative condition/effect descriptors interpreted by systems.

No entity schema or gameplay catalog is finalized in v0.001.
