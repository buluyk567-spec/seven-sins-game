# APPROVED PROJECT DECISIONS

Unresolved design questions remain in DESIGN_REVIEW.md and must not be silently promoted to canon.

### D-001 — Milestone-based project versions
**Status:** Approved  
Use versions such as v0.001, v0.002, and v0.003 for meaningful milestones. A version is not required for every code edit; meaningful changes still receive descriptive commits and changelog entries.

### D-002 — Separate version domains
**Status:** Approved  
Project version, schema version, and save-format version are independent. Save-format changes require an explicit migration strategy when persistence is implemented.

### D-003 — GitHub as project continuity source
**Status:** Approved  
The repository records approved concepts, implementation, decisions, unresolved issues, and next tasks. New conversations must inspect the current repository rather than rely only on chat history.

### D-004 — Modular separation of responsibilities
**Status:** Approved  
data/ contains static definitions; state/ contains mutable playthrough state; systems/ contains gameplay rules; core/ coordinates startup/runtime; render/ draws the game; ui/ presents the interface; assets/ stores media; tests/ and tools/ support verification/development.

### D-005 — Modular source, optional single-file distribution
**Status:** Approved  
index.html is the entry point. Source stays modular and uses native JavaScript ES modules. A future single-file HTML may be generated through a build step; generated output is not editable source.

### D-006 — Engine and build tooling are not selected
**Status:** Pending evaluation  
Do not assume Phaser, native Canvas, Vite, or another framework/tool. Evaluate a prototype and low-spec performance first.

### D-007 — Data, state, and systems are distinct
**Status:** Approved  
Definitions describe what content exists; state describes what happened in a playthrough; systems apply rules and update state.

### D-008 — Definitions and owned instances are distinct
**Status:** Approved  
Where entities have per-instance mutable properties, keep the base definition separate from the player's owned instance. Examples include weapon definition/instance and item definition/stack instance.

### D-009 — Catalog data is declarative
**Status:** Approved  
Serializable content data must not embed raw executable functions. Conditions and effects/actions should be declarative descriptors interpreted by systems.

### D-010 — Region-based loading
**Status:** Approved  
World content is organized by region; sub-areas and chunks are separate concepts. Runtime region/chunk content should be loaded only when required and released when safe.

### D-011 — Persistent world state survives unloading
**Status:** Approved  
Opened chests, defeated bosses, activated waypoints, recruited companions, and story changes must survive region unloading and be restored on reload.

### D-012 — Performance is an architecture requirement
**Status:** Approved  
Use camera culling, chunk loading, region unloading, asset lifecycle management, and controlled active effects/AI. Hiding objects from rendering alone does not release memory. Measure on representative low-spec hardware.

### D-013 — Loading screens are acceptable
**Status:** Approved  
A loading screen may save the outgoing region, unload it, load the destination, and restore destination state.

### D-014 — Open-world access
**Status:** Approved in GDD/World Building  
All 20 main regions and six kingdoms are accessible from the beginning. Recommended levels are warnings, not access gates.

### D-015 — Companion recruitment versus active party
**Status:** Approved  
All six companions may be recruited in one playthrough. Active party slot count is unresolved. The former maximum of three recruited companions is superseded.

### D-016 — Preserve approved weapon/loot progression
**Status:** Approved  
Preserve P1–P5 and L-tier progression in WEAPON_LOOT_DESIGN.md. Boss access and reward prerequisites remain separate.

### D-017 — v0.001 is foundation only
**Status:** Approved  
This milestone creates structure, continuity documents, and a minimal bootstrap screen. It does not implement gameplay, schema, rendering, save/load, or region streaming. Entity contracts belong to v0.002.

### D-018 — Versioned entity schema contract
**Status:** Approved  
Entity structure is defined in src/data/schema.js and versioned separately from the game project and save format. Schema version 1 is the initial entity contract for v0.002.

### D-019 — Dependency-free validation layer
**Status:** Approved  
src/data/validate.js validates entity shape and supplied catalog cross-references without a third-party runtime dependency. Data remains serializable; executable conditions/effects are implemented later by gameplay systems.


### D-020 — Honor determines ending class
**Status:** Approved by player (2026-12-06)  
Honor 0–100 menentukan Bad (0–40), Neutral (41–60), atau Good (61–100). Companion count bukan syarat ending. Nilai per aksi/misi, skor awal, dan aturan encounter berulang ditetapkan bersama konten. Honor menggantikan Moral Compass sebagai tracker moral tindakan dan penentu ending; Sin Alignment tetap berbeda.

### D-021 — Local guardian keys reveal hidden boss rooms
**Status:** Approved by player (2026-12-06)  
Region terbuka dari awal. Ruang boss tersembunyi ditemukan dengan mengalahkan guardian/minion lokal dan mengambil kunci ruang. Ini bukan level/Act gate atau kunci region. Guardian/kunci harus ditulis untuk tiap encounter terkait.

### D-022 — Act 1 is the first complete release target
**Status:** Approved by player (2026-12-06)  
Bangun dan validasi Act 1 yang lengkap sebelum memperluas ke 20 region dan target jangka panjang. Ikuti tahap A0–A8 di DEVELOPMENT_ROADMAP.md.

### D-023 — MC origin A
**Status:** Approved by player (2026-12-07)
MC lahir dan hidup sebagai manusia di Bumi. Saat Great Fracture, fragmen kesadaran asli Aethermoor menempel pada jiwa MC dan memunculkan Seven Sins. Pengalaman hidup dan kehendak bebas MC tetap nyata.

### D-024 — Honor baseline
**Status:** Approved by player (2026-12-07)
Honor dimulai pada 50; 0–40 Bad, 41–60 Neutral, dan 61–100 Good Ending. Tidak ada syarat companion minimum. Nilai per misi/aksi dan proteksi anti-farming ditentukan ketika konten disusun.

### D-025 — Boss room access and challenge
**Status:** Approved by player (2026-12-07)
Pemain dapat menemukan boss tanpa weapon-rank requirement. Guardian/anak buah membawa key untuk mengungkap akses fisik ke ruang boss tersembunyi. Rank dapat memengaruhi besar damage secara bertahap; rank rendah tidak membuat damage menjadi nol atau membatalkan tantangan.

### D-026 — Warden reward condition
**Status:** Approved by player (2026-12-07)
Warden no-hit trial mengacu pada konfrontasi awal Draven di Crossroads. Hasilnya dan Honor neutral (41–60, padanan moral ±10) memengaruhi reward Eden's End, bukan akses ruang. Daftar sumber lama juga menyebut companion survival, Song of the Seven 7/7, Troll Riddle Key, dan seluruh Elf treasure sebagai syarat reward; daftar itu perlu ditinjau untuk scope dan maksud persisnya. Reward tidak boleh hilang permanen bila Warden dikalahkan lebih awal. Tidak ada jumlah companion minimum untuk ending.

### D-027 — The Devourer rematch
**Status:** Approved by player (2026-12-07)
The Devourer adalah satu karakter dengan encounter awal di Nosferatum dan rematch di The Scar. Tiap ruang memakai guardian/key lokal. Rematch dapat dimulai sebelum empat L weapon lain terkumpul; syarat mengalahkannya berasal dari mekanik dan rencana pemain, bukan rank/daftar item.

### D-028 — Local scene streaming target
**Status:** Recommended production approach
Buat side-view world sebagai kumpulan scene/area authored yang dimuat lokal ketika dimasuki. Persist state area, unload area jauh, dan gunakan transisi/loading untuk lokasi terpisah. Rekomendasi Act 1 awal: empat scene inti (Glade, jalur hutan, desa, gua/ruang boss), satu jalur opsional, sekitar 30–60 menit; luas/lamanya dikalibrasi setelah prototype.

