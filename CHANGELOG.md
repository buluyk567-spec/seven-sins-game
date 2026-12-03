# CHANGELOG

Meaningful project milestones are listed here. Git commits record file-level changes.

## [v0.001] — Project Foundation — 2026-12-03

### Added
- Modular repository/source layout for data, state, systems, core, rendering, UI, assets, tests, and tools.
- PROJECT_CONTEXT.md, CHANGELOG.md, DECISIONS.md, TASK_BOARD.md, and VERSION for project continuity.
- index.html entry point and native ES-module foundation bootstrap.
- Directory/module guidance for future implementation.

### Clarified
- Static content, mutable playthrough state, and executable systems are separate.
- Source remains modular; a future single-file HTML is generated output, not editable source.
- Renderer, framework, bundler, and build tooling remain undecided.
- Project, schema, and save-format versions are independent.

### Not implemented
Gameplay, entity schema, validator, data catalogs, renderer, region streaming, save/load, or game assets.

### Next
v0.002 — Entity Schema & Validation.
