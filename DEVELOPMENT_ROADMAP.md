# SEVEN SINS: The Fractured Soul
## Development Roadmap

**Versi:** 0.6 — Aethermoor Unbound World Integration  
**Status:** Draft kerja  
**Acuan desain:** `GDD.md`  
**Metode:** Modular development, milestone-based, vertical slice first

---

## 1. Arah Pengembangan

Roadmap ini menggunakan keputusan dasar berikut:

- **Gameplay:** Hybrid Sandbox + Action RPG.
- **Cerita:** Seimbang antara main story dan kebebasan pemain.
- **Arsitektur:** Modular; kode, data, UI, dan aset dipisah.
- **Target awal:** Single-player browser game yang berjalan lokal.
- **Strategi:** Bangun satu vertical slice yang lengkap sebelum memperluas dunia.

Urutan prioritas adalah: **fondasi teknis → world interaction → gameplay loop → vertical slice → perluasan sistem → konten cerita → polishing.**

Tidak ada estimasi tanggal yang dikunci. Setiap tahap dinyatakan selesai berdasarkan hasil yang bisa diuji.

---

## 2. Milestone Overview

| ID | Milestone | Hasil utama |
|---|---|---|
| M0 | Project Setup & Design Lock | Struktur repo, aturan coding, keputusan teknis awal |
| M1 | Core Prototype | Game loop, input, player movement, camera, rendering |
| M2 | World & Sandbox Foundation | Tile world, collision, mining, placement, chunk |
| M3 | Player & Gameplay Loop | Inventory, item, gathering, tools, crafting dasar |
| M4 | Combat Foundation | Weapon, hitbox, damage, enemy AI, skill effect |
| M5 | Seven Sins Foundation | Switching tujuh sin, satu skill playable, alignment data |
| M6 | Vertical Slice: Forest of Whispers | Satu area playable dengan eksplorasi, combat, dialog, loot, save |
| M7 | Narrative & Companion Systems | Dialogue graph, quest, disposition, companion |
| M8 | World Expansion | Biome, cave, kingdom region, procedural variation |
| M9 | Progression & Advanced Systems | Weapon ranks, upgrade, bosses, crafting lanjutan |
| M10 | Acts, Choices & Endings | Integrasi Act 1–3, branching, tiga ending |
| M11 | Polish, Optimization & Release Candidate | UI/UX, audio, balancing, performance, regression testing |

Milestone dapat dipecah menjadi subtask. Tidak harus dikerjakan satu kali jalan; milestone boleh memiliki beberapa iterasi.

---

## 3. Detail Tahap dan Acceptance Criteria

## M0 — Project Setup & Design Lock

**Tujuan:** memastikan semua orang/AI bekerja dengan aturan dan struktur yang konsisten.

Pekerjaan:
- Simpan GDD dan roadmap sebagai dokumen acuan.
- Buat struktur folder modular awal.
- Tentukan naming convention dan aturan import/export module.
- Siapkan branch utama dan aturan commit.
- Tentukan cara menjalankan game secara lokal.
- Bandingkan GDD dengan prompt sumber dan catat inkonsistensi.
- Buat/selesaikan DESIGN_REVIEW.md untuk keputusan kreatif yang memerlukan persetujuan pemain.
- Pisahkan keputusan yang sudah disetujui, proposal, dan hal yang belum diputuskan.
- Buat daftar risiko dan open decisions.

Acceptance criteria:
- Repository memiliki struktur proyek yang dapat dipahami.
- README menjelaskan status, cara menjalankan, dan dokumen penting.
- Game dapat dibuka melalui development server lokal.
- Keputusan teknis yang belum diuji tetap dicatat, bukan diasumsikan.
- Tidak ada konten cerita, karakter, kingdom, item, enemy, atau mekanisme baru yang dikunci tanpa persetujuan pemain.
- Pertanyaan kreatif penting dari DESIGN_REVIEW.md sudah disetujui atau secara eksplisit ditunda oleh pemain.

**Output:** project skeleton dan dokumentasi kerja.

---

## M1 — Core Prototype

**Tujuan:** membuktikan bahwa game 2D side-scrolling berjalan stabil.

Pekerjaan:
- Game loop dan fixed/update timing yang sesuai.
- Input manager untuk keyboard dan mouse.
- Player placeholder sprite.
- Horizontal movement, jump, fall, dan dash placeholder.
- Camera follow.
- Canvas/rendering pipeline atau framework 2D yang dipilih.
- Scene/state manager.
- Debug overlay untuk FPS, posisi, dan collision.

Acceptance criteria:
- Pemain bergerak dan melompat dengan respons konsisten.
- Kamera mengikuti pemain tanpa jitter yang mengganggu.
- Input tidak terus aktif setelah pause/focus loss.
- Debug mode dapat memperlihatkan posisi dan batas collision.
- Render tetap tajam pada pixel-art scaling.
- Engine/rendering choice diputuskan berdasarkan hasil prototype.

**Output:** area test sederhana yang bisa dimainkan.

---

## M2 — World & Sandbox Foundation

**Tujuan:** membangun dunia tile-based yang bisa dijelajahi dan dimodifikasi.

Pekerjaan:
- Tile data model dan tile rendering.
- Solid collision dan platform collision.
- Terrain dasar: air, grass, dirt, stone.
- Tile break rules, durability/hardness, dan drop.
- Placeable blocks/platforms.
- Foreground/background layer.
- Basic parallax.
- Chunk loading/unloading sederhana.
- World seed dan struktur penyimpanan perubahan world.

Acceptance criteria:
- Pemain dapat berjalan dan melompat pada terrain.
- Pemain dapat menghancurkan tile yang diizinkan.
- Drop tile masuk ke sistem item atau sementara ke debug inventory.
- Pemain dapat menempatkan tile kembali.
- Batas chunk tidak menghasilkan celah atau collision rusak.
- Perubahan tile tetap ada setelah world disimpan dan dimuat ulang.

**Output:** sandbox test map yang bisa digali dan dibangun.

---

## M3 — Player & Gameplay Loop

**Tujuan:** membuat aktivitas dasar pemain mempunyai loop yang lengkap.

Pekerjaan:
- Player stats dasar: HP dan resource skill.
- Inventory grid dan item stack.
- Item definitions berbasis data.
- Equipment slot awal.
- Gathering resource.
- Tool types dan mining efficiency.
- Chest dan item pickup.
- Crafting menu dan recipe data.
- Workstation pertama.
- Save/load inventory dan equipment.

Acceptance criteria:
- Item dapat dikumpulkan, ditumpuk, dipindahkan, digunakan, dan disimpan.
- Item definition terpisah dari kode UI.
- Tool memengaruhi proses gathering sesuai aturan.
- Recipe hanya dapat dibuat ketika material dan workstation tersedia.
- Tidak ada duplikasi atau kehilangan item pada operasi inventory normal.

**Output:** pemain dapat mengumpulkan resource dan membuat perlengkapan dasar.

---

## M4 — Combat Foundation

**Tujuan:** membuat combat side-scrolling yang terasa responsif.

Pekerjaan:
- Attack input dan cooldown.
- Weapon definition berbasis data.
- Hitbox/hurtbox.
- Damage calculation.
- Knockback, hit reaction, dan death state.
- Enemy state machine awal.
- Projectile sederhana.
- Damage number dan hit effect.
- Weapon durability dasar bila diperlukan untuk prototype.

Acceptance criteria:
- Serangan mengenai target berdasarkan hitbox, bukan sekadar jarak visual.
- Damage dan cooldown konsisten.
- Musuh dapat mendeteksi, mendekati, menyerang, menerima damage, dan kalah.
- Efek serangan tidak mengganggu performa secara berlebihan.
- Minimal dua archetype senjata dapat menunjukkan gaya serangan berbeda.

**Output:** satu arena combat dengan player dan enemy yang berfungsi.

---

## M5 — Seven Sins Foundation

**Tujuan:** mengimplementasikan identitas utama game tanpa langsung membuat semua konten.

Pekerjaan:
- Data model tujuh sin.
- Sin switching melalui hotbar/tombol 1–7.
- Aura/indikator sin aktif.
- Dialog batin placeholder.
- Skill interface dan cooldown.
- Implementasi penuh satu skill representative.
- Sin alignment tracker.
- Honor tracker 0–100 untuk ending; Sin Alignment tetap terpisah.
- Event hooks untuk pilihan dan combat.

Acceptance criteria:
- Pemain dapat berpindah di antara tujuh sin.
- UI selalu menampilkan sin yang aktif.
- Setiap sin memiliki data dan slot skill, walaupun sebagian skill masih placeholder.
- Satu skill sin dapat digunakan, memberi efek, dan memiliki feedback visual.
- Honor dan Sin Alignment tidak tercampur dalam satu nilai.
- Penambahan sin baru tidak mengharuskan perubahan besar pada seluruh combat system.

**Output:** kerangka Seven Sins yang dapat diperluas.

---

## M6 — Vertical Slice: Forest of Whispers

**Tujuan:** menghasilkan potongan open-world pertama yang terasa seperti permainan utuh.

Konten target:
- Whispering Glade sebagai spawn di tepi Mirror Lake, dalam Whispering Woods.
- Lingkungan sekitar: Whispering Woods, Whispering Falls, Deep Woods, dan akses underwater cave.
- Empat arah eksplorasi dari spawn terbuka; salah satu rute memperlihatkan bahaya The Scar.
- Character movement, camera, tile collision, dan pixel-perfect rendering.
- Gathering dan block interaction.
- Inventory sederhana.
- Satu senjata melee dan satu ranged atau skill.
- Satu sin yang bisa digunakan dengan benar, sementara struktur mendukung tujuh sin.
- Satu musuh biasa dan satu encounter boss/mini-boss.
- Satu NPC dengan dialog dan pilihan.
- Satu common chest dan satu hidden chest.
- Satu waypoint dan respawn test.
- Save/load untuk world dan player.

Acceptance criteria:
- Pemain dapat memulai di Whispering Glade dan bergerak ke semua rute lokal tanpa story/level gate.
- Recommended level hanya informasi; tidak menghentikan pemain memasuki wilayah berbahaya.
- Eksplorasi, mining/building, combat, loot, dialog, dan world persistence terhubung dalam satu loop.
- Pilihan dialog mengubah state yang dapat diamati.
- Save/load mengembalikan posisi, inventory, world changes, waypoint, dan quest flags utama.
- Tidak ada blocker bug yang membuat vertical slice tidak dapat diselesaikan.

**Quality checkpoint internal:** jangan memperluas implementasi ke semua region sebelum vertical slice stabil dan menyenangkan untuk dimainkan. Ini checkpoint produksi, bukan world gate di dalam game.

**Output:** playable open-world vertical slice versi pertama.



## M7 — Narrative & Companion Systems

**Tujuan:** memindahkan cerita dari prompt statis menjadi sistem data-driven.

Pekerjaan:
- Dialogue node dan choice data model.
- Conditional choices berdasarkan sin, item, quest, dan relationship.
- Honor scoring rules dan Sin Dominance rules; nilai quest ditentukan saat konten dibuat.
- NPC disposition.
- Quest state machine.
- Journal.
- Recruitment hingga keenam companion; active party slot masih belum diputuskan.
- Companion combat contribution.
- Personal quest dan loyalty/betrayal flags.

Acceptance criteria:
- Dialog dapat berpindah antar node tanpa hardcode alur di UI.
- Pilihan dapat mengubah beberapa state secara terpisah.
- Quest dapat menerima objective, progress, completion, dan reward.
- Companion state tersimpan dan dapat dipulihkan.
- Batas maksimal tiga companion diberlakukan konsisten.
- Sistem tetap dapat menjalankan dialog sederhana tanpa companion.

**Output:** framework narrative, quest, NPC, dan companion.

---

## M8 — World Expansion

**Tujuan:** membangun Aethermoor sebagai satu jaringan open-world dengan 20 region utama dan enam kerajaan yang dapat dijelajahi sejak awal.

Pekerjaan:
- Buat world map dan region connectivity berdasarkan [WORLD_BUILDING.md](WORLD_BUILDING.md).
- Buat data definition untuk 20 region, sub-area, recommended level, danger rating, dan ambient profile.
- Buat route connectivity tanpa level/story gate.
- Implementasikan surface/underground layers serta underwater/vertical traversal sesuai prototype.
- Implementasikan authored landmarks dan story locations.
- Implementasikan procedural terrain variation atau seeded generation untuk area yang cocok.
- Implementasikan resource distribution per biome.
- Implementasikan enemy spawn rules dengan level wilayah yang dirancang, bukan player-level scaling.
- Implementasikan visual/audio danger telegraph.
- Implementasikan The Scar Outer/Heart dan Void Throne sebagai nested area/landmark, bukan region kerajaan tambahan.
- Buat region dan identitas gameplay untuk enam kerajaan.
- Implementasikan world state changes setelah story triggers.
- Implementasikan death recovery: 20% gold drop, corpse run, Memory Echo, dan “Sangat Dekat” boss learning assist.
- Implementasikan waypoint, checkpoint, fast travel restriction, dan mount.
- Implementasikan region discovery/journal dan boss memory.

Acceptance criteria:
- 20 region dapat diakses dan terkoneksi melalui jalur dunia; tidak ada invisible wall atau story flag yang menutup akses region utama.
- Keenam kerajaan dapat dikunjungi dari awal dan dapat dikunjungi ulang tanpa kehilangan state.
- Recommended level dan danger rating memberi informasi tanpa menjadi syarat masuk.
- Dunia menyampaikan bahaya melalui visual, audio, NPC, dan environment.
- Enemy level tidak otomatis mengikuti level pemain.
- Story trigger mengubah world state/cerita tetapi tidak mengunci peta.
- Kematian hanya menjatuhkan gold sesuai aturan; inventory dan quest progress tetap.
- Waypoint, respawn, dan fast travel konsisten terhadap world state.
- Save/load mempertahankan perubahan terrain, discovered region, waypoint, mount/quest state, dan story flags.
- Visi 20 region/15.000 km² tetap worldbuilding jangka panjang, bukan ukuran build awal. Dunia playable dibagi menjadi scene/area lokal: muat area aktif dan area tetangga, simpan state sebelum transisi, lalu unload area jauh. Transisi antarlokasi dapat memakai loading screen/teleport.

**Output:** world map Aethermoor yang tersambung, terbuka, persisten, dan dapat dieksplorasi secara bebas.



## M9 — Progression & Advanced Systems

**Tujuan:** memperdalam build, equipment, dan reward.

Pekerjaan:
- Implementasikan enam kategori weapon berdasarkan [WEAPON_LOOT_DESIGN.md](WEAPON_LOOT_DESIGN.md): Blade, Blunt, Polearm, Ranged, Magic, Exotic.
- Implementasikan data rank E hingga L, dengan roster target 15 SS, 10 SSS, dan 5 L.
- Implementasikan weapon traits, active skill, transform, curse, durability, synergy, dan enchant sesuai spesifikasi yang sudah diuji.
- Implementasikan lima L-Tier Boss THE FIVE dengan guardian/key lokal untuk ruang yang tersembunyi. Tidak ada weapon-rank requirement untuk menantang boss; boss menguji pola serangan, perencanaan, dan penguasaan mekanik.
- Weapon rank dapat memberi soft damage scaling terhadap pertahanan boss Act akhir, tetapi rank rendah tidak boleh menghasilkan damage nol hanya karena rank.
- Terapkan tiga lapisan loot: source selection, weapon-rank pool override, dan signature/guaranteed reward.
- Terapkan guardrails untuk instant kill, defense ignore, terrain destruction, object creation, time rewind, dan temporary skill disable.
- Implementasikan upgrade, repair, dan fusion melalui data/config.
- Implementasikan armor/accessory.
- Implementasikan loot tables, chest tiers, boss drop, legendary relic, dan reward sources.
- Implementasikan crafting station lanjutan.
- Implementasikan status effects dan sin-specific moveset.
- Lakukan economy, weapon damage, cooldown, boss HP/damage, drop chance, dan progression balancing.

Acceptance criteria:
- Senjata berbeda terasa memiliki fungsi dan trade-off.
- Drop rate, upgrade cost, dan rank progression dapat dikonfigurasi melalui data.
- Tidak ada rank/weapon yang membuat seluruh build lain tidak relevan.
- Loot penting untuk quest/ending tidak dapat hilang karena RNG buruk.
- Reward chest/boss/secret sesuai tingkat tantangannya.
- Data roster memuat target 15 SS, 10 SSS, dan 5 L tanpa duplikasi ID.
- Lima boss THE FIVE mempunyai encounter, counter/weakness, akses, dan reward yang dapat diselesaikan tanpa progression deadlock.
- Semua L weapon curse berfungsi dan trade-off-nya dapat dirasakan pemain.
- Seluruh kondisi unlock dan source reward dapat diuji melalui checklist progression.
- Pemain dapat memperoleh L weapon pertama dari Warden sebelum melawan empat L boss lainnya.
- The Devourer dapat ditantang sebelum empat L weapon lain dimiliki; kemenangan memberi The Paradox secara guaranteed.
- Loot roll tidak menerapkan tabel rank global dan tabel chest sebagai dua roll beruntun untuk satu weapon drop.
- Efek ekstrem tidak dapat melewati quest gates, duplicate reward, atau merusak protected world state.

**Output:** progression system yang dapat mendukung konten Act 1 dan Act 2.

---

## M10 — Acts, Choices & Endings

**Tujuan:** mengintegrasikan main story dengan world yang terbuka dan menerima sequence break.

Pekerjaan:
- Act 1 lengkap dengan Whispering Glade/Whispering Woods sebagai opening region.
- Event Awakening dan pertemuan awal Aria yang dapat dilewati.
- First Fracture Report melalui interaksi NPC di kerajaan.
- Meeting Kaizo di Crossroads.
- Draven Confrontation setelah tiga kingdom visited flags dan pemain kembali ke Crossroads.
- Story response The Scar setelah Draven confrontation, tanpa membuka akses geografis baru.
- Enam kingdom story flags dan konflik utama di semua kerajaan.
- Urutan kunjungan kerajaan fleksibel.
- Event formal Draven Final setelah tiga THE FIVE dikalahkan pada jalur normal.
- Pastikan Draven, The Scar, Void Throne, Forgotten Isle, dan boss dapat ditemukan lebih awal untuk sequence breaking.
- Story response untuk victory terlalu dini agar tidak menyebabkan soft-lock.
- Plot twist Fracture agent dengan foreshadowing dari beberapa kerajaan.
- Jalur Restore, Seal, Become.
- Ending dipilih dari Honor (Bad 0–40, Neutral 41–60, Good 61–100); tidak ada True Ending tersembunyi atau syarat companion minimum.
- Good, Evil, dan True/Balance ending.
- Epilog berdasarkan companion, keputusan, dan kondisi enam kerajaan.

Acceptance criteria:
- Cerita normal dapat diselesaikan dari Act 1 hingga ending dengan semua enam kingdom story flags.
- Keenam kerajaan dapat dikunjungi dalam urutan apa pun dan tidak memiliki geographic/story access gate.
- Draven confrontation trigger dapat berjalan setelah tiga kerajaan dikunjungi.
- Story trigger tidak mengasumsikan pemain selalu datang dalam urutan yang sama.
- Boss atau landmark yang ditemukan lebih awal tidak membuat quest state soft-lock.
- Sequence-break early boss victory menghasilkan state/ending yang valid, meski dapat melewati beat cerita atau epilog kerajaan yang belum diselesaikan.
- Kondisi enam kerajaan, companion, ending, dan story flags tetap tersimpan setelah save/load.
- Minimal satu playthrough normal dan satu sequence-break path dapat diuji.

**Output:** main story lengkap yang terintegrasi dengan open world dan mendukung urutan eksplorasi non-linear.



## M11 — Polish, Optimization & Release Candidate

**Tujuan:** membuat game nyaman dimainkan dan siap dibagikan sebagai build awal.

Pekerjaan:
- Final pass pixel-art, sprite animation, tileset, parallax.
- VFX dan audio.
- UI/UX dan accessibility dasar.
- Control remapping.
- Save slot management dan migration.
- Performance profiling.
- Memory/resource cleanup.
- Regression testing seluruh sistem.
- Balancing combat, loot, economy, dan progression.
- Error handling dan recovery.
- Build packaging dan README player instructions.

Acceptance criteria:
- Tidak ada blocker crash/softlock yang diketahui pada alur utama.
- Save data aman dari perubahan schema yang direncanakan.
- Gameplay tetap responsif pada PC target.
- UI terbaca dan kontrol konsisten.
- Semua aset memiliki sumber/lisensi yang sesuai.
- Build dapat dijalankan dari instruksi yang tersedia.

**Output:** release candidate lokal.

---

## 4. Aturan Kerja Tiap Fitur

Setiap fitur mengikuti siklus berikut:

1. **Design:** tulis tujuan, aturan, data, dan hubungan dengan sistem lain.
2. **Plan:** tentukan file/modul yang akan dibuat atau diubah.
3. **Implement:** buat satu bagian yang kecil dan terukur.
4. **Test:** uji skenario normal, batas, dan kasus gagal.
5. **Integrate:** pastikan modul lama tetap berfungsi.
6. **Document:** perbarui dokumen dan instruksi bila perilaku berubah.
7. **Commit:** simpan milestone yang stabil.

### Definition of Done

Sebuah fitur belum dianggap selesai hanya karena kode berhasil dibuat. Fitur dianggap selesai jika:
- Tujuan desain terpenuhi.
- Dapat dijalankan pada build lokal.
- Tidak merusak fitur yang sudah ada.
- Error utama ditangani.
- Data penting tersimpan bila memang harus persisten.
- Ada cara pengujian yang dapat diulang.
- Dokumentasi relevan diperbarui.

---

## 5. Strategi Git dan Versioning

Saran workflow:
- `main`: versi stabil yang bisa dijalankan.
- `dev`: integrasi pekerjaan yang sudah diuji secara lokal.
- `feature/<nama-fitur>`: pekerjaan terisolasi untuk fitur besar.
- Commit kecil dengan pesan yang menjelaskan perubahan.
- Tag untuk milestone stabil, misalnya `v0.1-core-prototype` atau `v0.2-world-interaction`.

Jangan menggabungkan fitur besar sekaligus tanpa pengujian. Sebelum perubahan arsitektur atau save schema, buat checkpoint.

---

## 6. Risiko Utama dan Mitigasi

| Risiko | Mitigasi |
|---|---|
| Scope terlalu besar | Vertical slice dahulu; batasi konten awal |
| Fitur saling merusak | Modul terpisah, interface jelas, regression test |
| World generation sulit | Mulai dari map authored kecil, tambah seeded generation bertahap |
| Save data rusak | Versioned schema, backup slot, migration test |
| Loot tidak seimbang | Data-driven drop table dan telemetry/debug tools |
| Sin tertentu terlalu kuat | Uji build dan situasi yang setara |
| Cerita bercabang sulit dipelihara | Dialogue/quest berbasis data dan state IDs |
| Aset pixel-art tidak konsisten | Tetapkan ukuran tile, palette, outline, dan sprite conventions |
| Performa turun saat world besar | Chunk, culling, pooling, profiling |

---

## 7. Immediate Next Steps

Urutan pekerjaan setelah dokumen ini disepakati:

1. Audit struktur repository dan tentukan struktur folder proyek.
2. Buat project skeleton modular tanpa gameplay besar.
3. Buat prototype rendering dan movement untuk membandingkan native Canvas dengan Phaser.
4. Pilih renderer berdasarkan hasil uji, bukan asumsi.
5. Implementasikan tile collision dan camera.
6. Bangun test map Forest of Whispers.
7. Tambahkan mining, placement, inventory, dan satu loop eksplorasi sederhana.

**Prioritas pertama bukan membuat seluruh Seven Sins sekaligus. Prioritas pertama adalah membuktikan satu karakter dapat bergerak, menjelajah, menggali, membangun, dan bertarung dalam satu dunia kecil yang stabil.**

## Riwayat Revisi

- **v0.2:** Mengubah cakupan Act 2 menjadi kunjungan wajib ke seluruh enam kerajaan dalam satu playthrough. Skema tiga kerajaan fokus aliansi dicatat sebagai proposal.
- **v0.3:** Menambahkan tahap audit konsep pada M0, persetujuan desain sebagai gate, dan sinkronisasi GDD dengan prompt sumber.
- **v0.4:** Menambahkan integrasi spesifikasi weapon/loot v3.0 ke M9, termasuk roster SS/SSS/L, THE FIVE, curse, drop source, dan progression testing.
- **v0.5:** Mengunci jalur first-L, The Paradox sebagai L weapon kelima, tiga lapisan loot, mapping lokasi boss yang disetujui, dan guardrails efek weapon ekstrem.
- **v0.6:** Menambahkan Aethermoor Unbound v1.0 ke M6, M8, M10: 20 region, open access, danger feedback, death/Memory Echo, story triggers non-gating, boss sequence breaks, waypoint, mount, dan companion roster.


---

## 8. Revised release scope — Act 1 playable first (2026-12-06)

20 region, 15.000 km², dan target puluhan/ratusan jam adalah visi jangka panjang, bukan target build pertama. Build awal harus berupa satu Act 1 yang selesai dan dapat dimainkan. Jangan memperluas dunia sebelum slice ini tervalidasi.

### Tahapan produksi Act 1

| Tahap | Hasil | Area kerja |
|---|---|---|
| A0 — Narrative & scope lock | Premis, beat cerita, quest utama, aturan Honor, peta area, daftar aset, dan keputusan terbuka tercatat | Asal MC A dan skor awal Honor 50 sudah dipilih; kunci beat playable, daftar quest, bobot Honor, guardian/key boss Act 1 |
| A1 — Visual foundation | Scene pixel-art konsisten dan terbaca | Pilih engine melalui evaluasi; tile/palette, skala sprite, parallax, kamera, UI minimal, lisensi aset |
| A2 — Player & traversal | Gerak dan interaksi dapat dimainkan | Player state, input, collision, camera, animasi, traversal, damage |
| A3 — Forest world | Area Act 1 tersambung dan persisten | Rekomendasi empat scene inti: Whispering Glade, jalur hutan, desa, gua/ruang boss; satu cabang opsional; tile layers, checkpoint, guardian/key |
| A4 — NPC & quests | Quest Act 1 dapat dimainkan dan disimpan | Dialog, NPC, rescue/heal/defend actions, Honor events, journal, story flags |
| A5 — Combat & enemies | Encounter biasa, guardian, dan boss pembuka berfungsi | AI, weapon, hitbox, health, status, telegraph, phase, drops |
| A6 — Items & progression | Eksplorasi memberi resource dan progres | Inventory, consumables, materials, chest, equipment, loot, crafting sederhana bila diperlukan |
| A7 — Narrative integration | Act 1 punya pembukaan, pilihan, reveal, dan penutup | Cutscene/dialogue, Aria/karakter yang tampil, lore, save/load; kelas ending diputuskan saat akhir campaign |
| A8 — Playable slice polish | Act 1 dapat ditamatkan ulang tanpa blocker yang diketahui | Audio/VFX, menus, accessibility, asset audit, performance, regression, final playthrough |

Setiap tahap memiliki acceptance criteria sendiri dan dimulai setelah dependensinya jelas. A0 mengunci story beats/quest secara bertahap sebelum masuk ke runtime. Bobot Honor menjaga skor 0–100 dan mencegah farming dari encounter berulang. Target scope rekomendasi untuk slice Act 1: sekitar 30–60 menit untuk satu run awal; kalibrasi lewat playtest.

