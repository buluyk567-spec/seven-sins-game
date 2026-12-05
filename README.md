# SEVEN SINS: The Fractured Soul

Proyek game **2D pixel-art dark fantasy** dengan gameplay **hybrid Sandbox + Action RPG**, cerita bercabang, dan tujuh kepribadian berdasarkan Seven Deadly Sins.

**Project version: v0.003 — Data Catalog + M1 Core Prototype experiment**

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
- [Item System Design](ITEM_SYSTEM_DESIGN.md) — revised non-weapon item design draft v1.1.
- [M1 Task Board](TASK_BOARD.md) — current prototype progress and acceptance checklist.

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

## M1 — First in-game visual experiment

The current build opens directly into a first Canvas 2D experiment of **Whispering Glade / Mirror Lake**:
- Move left/right with `A`/`D` or arrow keys.
- Jump with `Space`.
- Test a temporary ground dash with `Shift`.
- Toggle diagnostics with `F3`.

The player silhouette and environment geometry are placeholders. Canvas 2D is being evaluated only; the final renderer/engine is still undecided. Combat, inventory, HP/MP HUD, Sin switching, tile interaction, and final character art are not implemented yet.

### Run locally on Windows

1. Open the repository page and choose **Code → Download ZIP**: https://github.com/buluyk567-spec/seven-sins-game
2. Extract the ZIP to a folder.
3. Open Command Prompt or PowerShell in that folder (the folder containing `index.html`).
4. Run:

```powershell
py -m http.server 8000
```

If `py` is unavailable, try `python -m http.server 8000`.

5. Open http://localhost:8000 in the browser.
6. To stop the local server, return to the terminal and press `Ctrl+C`.

Do not open `index.html` by double-clicking it; the project uses JavaScript modules and should be served over localhost.

### Automated tests

Run `npm test` from the repository root using Node.js 22 or a compatible version. The M1 movement and camera tests are included in the same suite.

## Status implementasi

**v0.001:** Project foundation and modular source layout.

**v0.002:** Entity schema version 1, validator, schema guide, and automated tests are committed.

**v0.003 — In progress:** Seven canonical Sin definitions, six Kingdom definitions, and 30 high-tier weapons (15 SS, 10 SSS, 5 L) are populated in JSON catalogs. ITEM_SYSTEM_DESIGN.md v1.1 has been added as a revised draft; item/equipment JSON population remains pending.

**M1 — Core Prototype:** The first opening-area Canvas 2D experiment is committed. GitHub Actions run [#67](https://github.com/buluyk567-spec/seven-sins-game/actions/runs/47281040694) passed all 31 automated tests. Browser visual/input/performance playtest is still required; the final engine is not selected.

## Prinsip pengembangan
1. Kerjakan bertahap melalui milestone dan commit yang jelas.
2. GitHub adalah sumber kebenaran proyek; baca status terbaru sebelum melanjutkan.
3. Pisahkan data, state, dan logic/systems.
4. Pertahankan arsitektur modular dan uji fitur sebelum integrasi.
5. Jangan mengubah aturan yang disetujui tanpa mencatat keputusan.
6. Jangan menebak hal yang masih terbuka di Design Review.
7. Source modular adalah sumber edit utama; single-file HTML, bila diperlukan, merupakan hasil build.

## Classic protagonist sprite experiment

The M1 player placeholder has been replaced by a provisional code-drawn Style A sprite: silver hair, dark armor, and a long black/crimson cape. It uses Canvas 2D pixel blocks and simple procedural pose variation, with no generated image or external sprite file. This is not yet a production spritesheet; browser review and further art tuning remain.

## Pixler sprite generation test

A controlled workflow is available under **Actions → Pixler Asset Test**. Add the PIXLER_API_KEY repository Actions secret with **Generate** and **Read** permissions. A single JSON request under tools/pixler/requests/ can trigger one sprite generation; generated PNGs and metadata are placed under assets/characters/protagonist/tests/. The initial test is limited to one image credit and does not request animation. Generated artwork remains pending approval. See tools/pixler/README.md.
