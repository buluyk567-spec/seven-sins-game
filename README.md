# SEVEN SINS: The Fractured Soul

Proyek game **2D pixel-art dark fantasy** dengan gameplay **hybrid Sandbox + Action RPG**, cerita bercabang, dan tujuh kepribadian berdasarkan Seven Deadly Sins.

**Project version: v0.003 — Data Catalog (in progress)**

## Mulai dari sini
Baca [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) terlebih dahulu untuk mengetahui posisi proyek dan melanjutkan pekerjaan di percakapan baru.

## Arah proyek
- **Gameplay:** hybrid sandbox dan narrative Action RPG.
- **Dunia:** 20 region utama dan enam kerajaan; akses wilayah terbuka sejak awal.
- **Arsitektur:** modular; data, state, systems, render, UI, dan aset dipisah.
- **Runtime awal:** single-player browser game yang berjalan lokal.
- **Performa:** region-based loading, chunk management, asset lifecycle, dan loading transition.
- **Engine:** belum dipilih; perlu evaluasi prototype dan performa perangkat rendah.

## Dokumen proyek
- [Project Context](PROJECT_CONTEXT.md) — titik masuk utama untuk melanjutkan proyek.
- [Changelog](CHANGELOG.md) — riwayat milestone.
- [Approved Decisions](DECISIONS.md) — keputusan yang sudah disetujui.
- [Task Board](TASK_BOARD.md) — pekerjaan selesai dan berikutnya.
- [GDD](GDD.md) — visi, gameplay, cerita, karakter, dan sistem.
- [World Building](WORLD_BUILDING.md) — 20 region, enam kerajaan, rute, open-world rules, danger zones, death system, bosses, waypoints, mounts, NPCs, companions.
- [Weapon & Loot Design](WEAPON_LOOT_DESIGN.md) — weapon ranks, loot rules, dan progression P1–P5.
- [Development Roadmap](DEVELOPMENT_ROADMAP.md) — milestone dan acceptance criteria.
- [Design Review](DESIGN_REVIEW.md) — konflik dan pertanyaan desain yang belum diputuskan.
- [Data Schema Guide](src/data/SCHEMA_GUIDE.md) — entity contracts, validator behavior, and unresolved boundaries.

## Struktur source
- **index.html** — browser entry point.
- **src/main.js** — application bootstrap.
- **src/core/** — startup dan runtime coordination.
- **src/data/** — entity schema, validation, and static content catalogs.
- **src/state/** — mutable player/world/playthrough state.
- **src/systems/** — gameplay rules and operations.
- **src/render/** — rendering, camera, sprites, animation.
- **src/ui/** — HUD, menus, dialogs, loading screen.
- **assets/** — sprites, tilesets, backgrounds, audio, fonts.
- **tests/** — Node built-in schema validation tests.
- **tools/** — development and validation utilities.

## Status implementasi

**v0.001:** Project foundation and modular source layout.

**v0.002:** Entity schema version 1, validator, schema guide, and automated tests are committed. All 17 schema tests passed in [GitHub Actions run #21](https://github.com/buluyk567-spec/seven-sins-game/actions/runs/47245726861).

**v0.003 — In progress:** The seven canonical Sin definitions, six Kingdom definitions, and 30 high-tier weapons (15 SS, 10 SSS, 5 L) are populated in JSON catalogs. Every high-tier weapon includes combat details and a separately labeled visual concept. Item/equipment, enemy/boss, and companion catalog batches remain in progress. The weapon suite passed 24 tests with zero failures in [GitHub Actions run #52](https://github.com/buluyk567-spec/seven-sins-game/actions/runs/47258483205) using Node.js 22.

Gameplay systems, renderer, save system, region streaming, and final assets have not been implemented.

Run tests with `npm test` from the repository root using a compatible Node.js version.

## Prinsip pengembangan
1. Kerjakan bertahap melalui milestone dan commit yang jelas.
2. GitHub adalah sumber kebenaran proyek; baca status terbaru sebelum melanjutkan.
3. Pisahkan data, state, dan logic/systems.
4. Pertahankan arsitektur modular dan uji fitur sebelum integrasi.
5. Jangan mengubah aturan yang disetujui tanpa mencatat keputusan.
6. Jangan menebak hal yang masih terbuka di Design Review.
7. Source modular adalah sumber edit utama; single-file HTML, bila diperlukan, merupakan hasil build.
