# SEVEN SINS: The Fractured Soul

Proyek game **2D pixel-art dark fantasy** dengan gameplay **hybrid Sandbox + Action RPG**, cerita bercabang, dan tujuh kepribadian berdasarkan Seven Deadly Sins.

**Project version: v0.001 — Project Foundation**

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

## Struktur source
- **index.html** — browser entry point.
- **src/main.js** — application bootstrap.
- **src/core/** — startup dan runtime coordination.
- **src/data/** — schema dan static content definitions.
- **src/state/** — mutable player/world/playthrough state.
- **src/systems/** — gameplay rules and operations.
- **src/render/** — rendering, camera, sprites, animation.
- **src/ui/** — HUD, menus, dialogs, loading screen.
- **assets/** — sprites, tilesets, backgrounds, audio, fonts.
- **tests/** — automated and manual checks.
- **tools/** — development and validation utilities.

## Status implementasi
**v0.001 — Project Foundation:** struktur modular, dokumen continuity, dan bootstrap screen sudah disiapkan. Gameplay, entity schema, validator, renderer, save system, region streaming, dan aset game belum diimplementasikan.

## Prinsip pengembangan
1. Kerjakan bertahap melalui milestone dan commit yang jelas.
2. GitHub adalah sumber kebenaran proyek; baca status terbaru sebelum melanjutkan.
3. Pisahkan data, state, dan logic/systems.
4. Pertahankan arsitektur modular dan uji fitur sebelum integrasi.
5. Jangan mengubah aturan yang disetujui tanpa mencatat keputusan.
6. Jangan menebak hal yang masih terbuka di Design Review.
7. Source modular adalah sumber edit utama; single-file HTML, bila diperlukan, merupakan hasil build.
