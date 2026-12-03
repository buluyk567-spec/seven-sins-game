# SEVEN SINS: The Fractured Soul

Proyek game **2D pixel-art dark fantasy** dengan gameplay **hybrid Sandbox + Action RPG**, cerita bercabang, dan sistem tujuh kepribadian berdasarkan Seven Deadly Sins.

## Arah proyek

- **Gameplay:** hybrid sandbox dan narrative Action RPG.
- **Cerita:** keseimbangan antara main story dan kebebasan eksplorasi.
- **Arsitektur:** modular; source code, data, UI, dan aset dipisah.
- **Target awal:** single-player browser game yang berjalan lokal.
- **Prioritas:** membangun vertical slice Forest of Whispers sebelum memperluas seluruh dunia.

## Dokumen utama

- [Game Design Document (GDD)](GDD.md) — visi, gameplay, cerita, karakter, sistem, dan keputusan desain.
- [World Building — Aethermoor Unbound](WORLD_BUILDING.md) — 20 region, enam kerajaan, peta/rute, open-world access, danger zones, death system, story triggers, boss discovery, waypoint, mount, dan NPC locations.
- [Development Roadmap](DEVELOPMENT_ROADMAP.md) — milestone, acceptance criteria, testing, dan urutan pengerjaan.
- [Weapon & Loot Design](WEAPON_LOOT_DESIGN.md) — spesifikasi weapon system v3.1 dengan progression dan loot rules yang disetujui: 15 SS, 10 SSS, 5 L, THE FIVE, curse, drop table, dan progression.
- [Prompt weapon & loot versi lama](prompts/03-weapon-and-loot.md) — arsip konsep terdahulu; bukan referensi utama jika berbeda dari v3.0.
- [Design Review](DESIGN_REVIEW.md) — daftar konflik/ketidakjelasan konsep yang menunggu persetujuan.

## Status saat ini

**Tahap: Tahap 1 — Integrasi World Building Aethermoor Unbound v1.0.**

Repository saat ini berisi dokumentasi konsep. Implementasi game belum dimulai. Engine/rendering (native Canvas atau Phaser) akan dipilih setelah prototype teknis kecil diuji.

## Prinsip pengembangan

1. Kerjakan bertahap melalui milestone.
2. Pertahankan arsitektur modular.
3. Uji fitur sebelum mengintegrasikannya.
4. Jangan menghapus ide dari dokumen sumber tanpa mencatat keputusan.
5. Gunakan `main` untuk versi stabil dan checkpoint Git untuk setiap milestone penting.
