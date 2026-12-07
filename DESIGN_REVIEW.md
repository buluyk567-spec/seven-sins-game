# SEVEN SINS: The Fractured Soul
## Design Review — Approval Register

**Versi:** 0.4 — Aethermoor Unbound Integrated  
**Tahap:** 1 — Audit dan Finalisasi Konsep Inti  
**Status:** Menunggu keputusan pemain  
**Dokumen acuan:** `GDD.md`, `prompts/03-weapon-and-loot.md`

Dokumen ini hanya mencatat konflik, ketidakjelasan, dan proposal yang perlu keputusan. Isinya **bukan konten game baru** dan tidak boleh dianggap canon sampai disetujui.

---

## A. Keputusan dasar yang sudah disepakati

| Topik | Keputusan |
|---|---|
| Gameplay | Hybrid Sandbox + Action RPG |
| Fokus cerita | Seimbang antara main story dan kebebasan pemain |
| Arsitektur | Modular, bukan satu file HTML monolitik |
| Kerajaan | Keenam kerajaan utama harus dikunjungi dalam satu playthrough |
| Cerita | Tiga act dan tiga ending seperti konsep sumber |

Instruksi lama yang meminta semua kode berada dalam satu file HTML dianggap sudah digantikan oleh keputusan arsitektur modular.

---

## B. Keputusan baru yang telah disetujui

| ID | Keputusan |
|---|---|
| P1 | The Devourer dapat ditantang sebelum empat L lain didapat; kemenangan memberi The Paradox. |
| P2 | Warden of Eden menjadi first-L exception dan memberikan Eden's End secara guaranteed. |
| P3 | Dragon Peaks → Drakemoor; Dwarf Deepest → Khazad-Dûm; Vampire Underworld/Graveyard/Castle → Nosferatum; Elf Forest/Sacred Grove → Sylvaen'thal; Dark Elf area → Umbra-Vale; Fracture Zone dan Void Dimension adalah zona khusus Great Fracture, bukan kerajaan baru. |
| P4 | Loot dipisah menjadi source selection, weapon-rank pool, dan signature/guaranteed reward. Tabel chest meng-override fallback umum. Sisa 0,5% pada fallback E–S berarti tidak ada weapon drop. Chest rarity lama digunakan untuk loot non-weapon/bonus, bukan roll rank kedua. |
| P5 | Efek ekstrem tetap kuat tetapi tidak boleh merusak boss phase, quest, reward ownership, protected terrain, atau world progression. Instant kill berlaku pada non-boss; time rewind hanya combat state; skill lock bersifat sementara. |
| W-01 | Semua 20 region dan enam kerajaan dapat dijelajahi sejak awal; urutan kunjungan kingdom fleksibel. Recommended level bukan required level. |
| W-02 | Story triggers mengubah keadaan cerita/dunia, bukan membuka akses region. Ruang boss tersembunyi dapat ditemukan setelah guardian lokal dikalahkan dan key diperoleh; sequence breaking diterima. |
| W-03 | Whispering Glade adalah spawn di Mirror Lake, dalam Whispering Woods. Forest of Whispers menjadi istilah payung opening/vertical slice. |
| W-04 | Semua enam companion dapat direkrut dalam satu playthrough; tidak ada syarat jumlah companion untuk ending. Active party slots masih belum ditentukan. |

Pemetaan Ocean/Serpent Zone dan Hidden Library **belum diputuskan**.

## C. Proposal yang belum disetujui

### P-01 — Kedalaman konten enam kerajaan
**Konteks:** keenam kerajaan harus dikunjungi dalam satu playthrough.

**Proposal:** pemain memilih tiga kerajaan sebagai fokus aliansi dengan questline lebih mendalam, sedangkan tiga kerajaan lain tetap wajib dikunjungi dan memiliki chapter utama yang lebih ringkas.

**Perlu keputusan:** setujukah pembagian tiga kerajaan fokus + tiga kerajaan chapter ringkas, atau keenam kerajaan harus mendapat kedalaman chapter yang relatif setara?

### P-02 — Urutan kunjungan kerajaan (diselesaikan oleh World Building v1.0)
Urutan kunjungan fleksibel. Keenam kerajaan dapat didatangi sejak awal dan tidak memiliki geographic/story access gate. Story flags dan konflik tetap dicatat berdasarkan tindakan pemain.

### P-03 — Status Forest of Whispers (nama lokasi diselesaikan; sovereignty tetap terbuka)
Whispering Glade berada di tepi Mirror Lake dalam region Whispering Woods. Forest of Whispers menjadi istilah payung untuk opening chapter/vertical slice. Whispering Woods tidak dihitung sebagai kerajaan ketujuh. Status kedaulatan/politik wilayah wilderness ini belum ditetapkan.

---

## D. Konflik dan aturan yang perlu diselaraskan

### C-01 — Ending berdasarkan Honor (diselesaikan 2026-12-06)
Honor 0–100 menentukan ending akhir: 0–40 Bad, 41–60 Neutral, 61–100 Good. Tidak ada prasyarat jumlah companion, Sin Dominance, Moral Compass, atau Item of Balance untuk memilih kelas ending. Nilai tiap aksi/misi dan skor awal ditentukan saat konten dibuat.


### C-02 — “Tujuh penjaga baru” (diselesaikan 2026-12-06)
Istilah “tujuh penjaga baru” serta gelar MC sebagai penjaga dihapus. Ending menggambarkan kondisi Aethermoor dan komunitasnya. Jumlah companion tidak menentukan ending.


### C-03 — Batas dan koleksi senjata rank SS (diselesaikan)

Spesifikasi v3.0 menetapkan 15 senjata SS dan progression memungkinkan beberapa SS dikumpulkan dalam satu run. **Aturan lama "hanya 1 SS per run" dianggap digantikan oleh roster dan progression v3.0.**

Balancing jumlah yang bisa diperoleh per run tetap diuji pada milestone progression, tetapi tidak ada hard cap satu SS yang berlaku sekarang.



### C-04 — Upgrade +3/+4 dan Grimbor
Seluruh enam companion kini dapat direkrut dalam satu playthrough, tetapi upgrade +3/+4 tetap mensyaratkan Grimbor pada rancangan lama.

**Masih perlu keputusan:** apakah syarat ini memerlukan Grimbor berada di active party, cukup direkrut, atau hanya harus menyelesaikan personal quest First Anvil? Active party slots belum ditetapkan.

### C-05 — Seven Keys dan enam kerajaan (diselesaikan 2026-12-06)
Seven Keys adalah koleksi tujuh kunci bertema Sin. Enam ditempatkan di enam kerajaan dan satu di The Scar/Great Fracture. Kunci koleksi membuka ruang lore/treasure opsional, bukan region, ruang boss, atau ending. Tidak ada kerajaan ketujuh. Rincian tabel ada di ITEM_SYSTEM_DESIGN.md.


### C-06 — Diary dan Song of the Seven (diselesaikan 2026-12-06)
Diary of the First Fracture dan Song of the Seven merupakan koleksi terpisah. Diary: tujuh halaman, satu di Whispering Woods dan satu di tiap kerajaan; petunjuk asal-usul MC. Song: tujuh halaman bertema Sin; 7/7 membuka lore/dialogue dan tetap menjadi syarat reward Warden. Song tidak menentukan kelas ending. Lokasi mikro Diary masih ditentukan saat quest dibuat.


### C-07 — Sin Meter, Sin Alignment, dan Sin Dominance
Prompt menyebut Sin Meter pasif yang naik berdasarkan pilihan, Sin Alignment untuk tiap pilihan, serta Sin Dominance untuk dosa paling dominan.

**Perlu keputusan:** apakah Sin Meter adalah nama lain dari akumulasi Sin Alignment, atau tracker terpisah dengan fungsi berbeda?

### C-08 — Drop rates dan rarity chest (keputusan P4 disetujui)

**Diselesaikan melalui P4:**
- Loot source menentukan reward pool.
- Tabel rank khusus chest menjadi override dan tidak di-roll berurutan dengan tabel rank global untuk satu weapon drop.
- Tabel umum E–S digunakan sebagai fallback; sisa 0,5% berarti tidak ada weapon drop.
- Signature reward boss/quest diberikan secara guaranteed.
- Chest rarity lama dipakai untuk loot non-weapon atau bonus loot, bukan roll rank senjata kedua.

Implementasi tetap harus diuji agar setiap tabel memiliki denominator 100% termasuk hasil no-weapon jika relevan.



### C-09 — Rank contoh senjata yang berbeda
- Sylvan Whisper tercatat sebagai rank C pada loot Sylvaen'thal, tetapi muncul sebagai contoh rank A.
- Fang of Nothing tercatat rank D dari boss Void Beast, sedangkan tabel boss drop umum dimulai dari C.

**Perlu keputusan:** konfirmasi rank yang benar atau tandai sebagai pengecualian khusus area awal.

### C-10 — Target jumlah konten dari prompt awal
Prompt awal meminta minimum 30 dialog node, 15 choice, dan 6 combat encounter untuk output game.

**Perlu keputusan:** apakah angka tersebut menjadi target minimum vertical slice pertama, target demo/prototype, atau target konten versi lain?

---

### C-11 — First L weapon dan urutan THE FIVE (akses/reward diperbarui 2026-12-07)

- Warden of Eden adalah first-L exception.
- Ruang Warden ditemukan setelah guardian lokal dikalahkan dan kunci diperoleh. Tidak ada level/Act gate.
- Draven no-hit merujuk pada konfrontasi awal di Crossroads; bersama Honor 41–60 (padanan Moral Compass ±10), ini menentukan kelayakan reward Eden's End, bukan akses ruang. Draft sumber juga menyebut companion survival, Song 7/7, Troll Riddle Key, dan all Elf treasure; makna/scope daftar ini perlu ditinjau sebelum quest dibuat.
- Jika Warden dikalahkan sebelum syarat reward lengkap, reward tetap dapat diklaim setelah syarat lengkap atau lewat rematch.
- Setelah Eden's End didapat, pemain dapat menghadapi Titan, Unmoved, dan Nameless dengan counter weapon masing-masing.
- Rematch Devourer dapat dimulai sebelum empat L weapon lain terkumpul; kemenangan memberi The Paradox secara guaranteed.

### C-12 — The Paradox: prerequisite melingkar (diselesaikan melalui P1)

Syarat "harus memiliki The Paradox untuk memperoleh The Paradox" dihapus. Pemain boleh mengalahkan Devourer sebelum L weapon lain terkumpul; The Paradox tetap reward guaranteed dari kemenangannya.

### C-13 — Konsistensi daftar L weapon dan THE FIVE (diselesaikan melalui P1–P2)

Tidak ada syarat rank/weapon untuk menantang boss. Counter, persiapan, pembacaan pattern, dan rencana pemain yang menentukan kemenangan. Damage rank rendah dapat dikurangi oleh pertahanan boss akhir, tetapi tidak menjadi nol hanya karena rank.



### C-14 — Perbedaan nama dan lokasi boss/area (diperbarui oleh World Building v1.0)

Pemetaan kanonis:
- Dragon Peaks → Drakemoor.
- Dwarf Deepest Forge/Mine → Khazad-Dûm.
- Vampire Underworld/Graveyard/Castle → Nosferatum.
- Elf Forest/Sacred Grove → Sylvaen'thal.
- Dark Elf area → Umbra-Vale.
- Fracture Zone / The Scar / Void Dimension → zona khusus Great Fracture, bukan kerajaan baru.
- Whispering Glade / Mirror Lake / Whispering Falls / Deep Woods → sub-area Whispering Woods.

Masih terbuka:
- Ocean/Serpent Zone belum dipetakan secara tepat ke Broken Sea, Sunken Isles, atau Coral Abyss.
- Hidden Library belum memiliki region induk.
- Status satu karakter dengan dua encounter dan lokasi final ditetapkan pada C-17 di bawah.



### C-15 — Sumber rank SS/SSS dan target progression per run

Dokumen v3.0 menargetkan 15 SS, 10 SSS, dan 5 L untuk perfect run. Progression menyebut 1–2 SS di akhir Act 2, 2–3 saat awal Act 3, serta total SS/SSS/L yang jauh lebih tinggi pada perfect run.

**Perlu keputusan:** apakah angka progression adalah item yang dimiliki sekaligus, total yang ditemukan, atau total yang dapat dikumpulkan sebelum ending? Pastikan target perfect run tidak bertentangan dengan satu-playthrough campaign dan gate kerajaan.

### C-16 — Efek weapon ekstrem dan aturan dunia (guardrails P5 disetujui)

**Aturan dasar yang telah disetujui:**
- Instant kill hanya berlaku pada musuh non-boss.
- Defense ignore tidak melewati scripted immunity, puzzle barrier, atau phase gate.
- Terrain destruction hanya berlaku pada tile breakable dan tidak merusak arena boundary atau objek progression penting.
- Object creation hanya boleh membuat objek dari katalog yang diizinkan; tidak boleh membuat quest item, relic unik, boss, atau NPC penting.
- Time rewind lima detik hanya mengembalikan combat state yang direkam; tidak membatalkan quest, reward, loot ownership, currency, save, atau world progression.
- Skill remove/lock adalah debuff sementara, bukan penghapusan permanen.
- One-shot pada non-boss tidak otomatis berlaku pada boss; boss damage mengikuti nilai skill dan aturan encounter.

Nilai damage, cooldown, dan interaksi spesifik tiap weapon tetap harus diuji dalam combat balance.

### C-17 — The Devourer (satu karakter, dua pertemuan; diperbarui 2026-12-07)
Satu karakter/ID boss. Encounter pertama di katakomba Nosferatum dibuka melalui guardian lieutenant + key; kemenangan memberi Event Horizon dan Devourer melarikan diri ke The Scar. Rematch di ruang Scar dibuka guardian/key lokal dan dapat dimulai kapan saja setelah ditemukan. Kemenangan memberi The Paradox, sekalipun empat L weapon lain belum didapat.


### C-18 — Draven no-hit untuk reward Warden (akses diselesaikan 2026-12-07)
Draven no-hit merujuk pada konfrontasi awal di Crossroads. Bersama Honor 41–60, ini memengaruhi kelayakan reward Eden's End. Draft sumber juga menyebut companion survival, Song 7/7, Troll Key, dan all Elf treasure. Makna dan kelayakan scope syarat tersebut masih perlu ditinjau sebelum quest Warden dikunci. Guardian/key lokal membuka ruang Warden; jika boss dikalahkan terlalu awal, reward dapat diklaim setelah syarat lengkap atau melalui rematch.


### C-19 — Akses boss melalui guardian/key lokal (diperbarui 2026-12-06)
Region tetap terbuka. Ruang boss tersembunyi ditemukan setelah guardian/anak buah lokal dikalahkan dan key ruang diperoleh. Guardian bisa ditantang kapan saja tanpa level/Act gate. Syarat reward terpisah; reward tidak boleh hilang permanen jika pemain menang terlalu awal. Untuk Warden, claim tertunda atau rematch mengamankan reward; Devourer boleh dirematch lebih awal dan reward The Paradox langsung diberikan saat menang.


### C-20 — Sequence-break Draven vs enam kingdom story flags

Jalur cerita normal menyelesaikan enam kingdom story flags. World Building v1.0 juga mengizinkan Draven ditantang sejak awal dan victory sequence-break dapat menyingkat cerita.

**Perlu keputusan implementasi:** tetapkan bentuk outcome/ending jika Draven dikalahkan sebelum keenam kingdom story flags selesai, tanpa membuat pemain soft-lock atau menganggap wilayah kerajaan tertutup.

### C-21 — World scale, Act 1 scope, dan active party slots

- Target 15.000 km² adalah visi worldbuilding; bukan scope build pertama. Produksi dimulai dari Act 1 playable sesuai roadmap A0–A8.
- Enam companion dapat direkrut, tetapi active party slot belum ditetapkan.
- Kedua hal tersebut harus diputuskan saat technical/party-system design.



---

## G. Resolusi dan arahan pemain — 2026-12-06

Arahan di bagian ini menggantikan status lama pada C-01, C-02, C-05, C-06, C-17, C-18, C-19, dan C-21 jika isinya berbeda. Keputusan ini menjadi acuan sinkronisasi GDD, World Building, Item System, Weapon & Loot Design, dan roadmap.

### Diputuskan

- **C-01 — Ending/Honor:** selesai. Honor 0–100 menentukan Bad (0–40), Neutral (41–60), atau Good (61–100). Tidak ada batas companion, Moral Compass, Sin Dominance, atau syarat item sebagai prasyarat kelas ending. Nilai misi/aksi dan cara mencegah farming ditetapkan saat detail quest/encounter dibuat.
- **C-02 — Tujuh penjaga baru:** istilah dan peran pemain sebagai salah satu penjaga dihapus. Ending menjelaskan keadaan dunia, bukan gelar MC.
- **C-05 — Seven Keys:** koleksi tujuh kunci bertema tujuh sin; enam kunci ditempatkan di enam kerajaan dan kunci ketujuh di wilayah Great Fracture. Kunci membuka ruang lore/treasure opsional, bukan region, arena boss, atau ending.
- **C-06 — Diary dan Song:** dua koleksi terpisah. Diary memiliki tujuh halaman: satu di Whispering Woods dan satu di tiap kerajaan; isinya petunjuk asal-usul MC. Song of the Seven juga tujuh halaman, terkait tujuh sin; 7/7 membuka lore/dialogue dan tetap dapat dipakai sebagai syarat reward Warden. Song tidak menentukan kelas ending.
- **C-17 — The Devourer:** satu karakter, dua pertemuan. Katakomba Nosferatum (guardian lieutenant + key) memberi Event Horizon (SS); rematch di The Scar (guardian + key lokal) memberi The Paradox (L). Rematch boleh dimulai dan dimenangkan sebelum empat L lain terkumpul.
- **C-18 — Draven no-hit:** berarti konfrontasi awal di Crossroads dan hanya memengaruhi kelayakan reward Eden's End; tidak membuka ruang Warden. Reward tetap bisa diperoleh jika Warden dikalahkan sebelum syaratnya terpenuhi.
- **C-19 — Boss dan reward:** region selalu terbuka. Ruang boss tertentu dapat ditemukan setelah guardian lokal dikalahkan dan kuncinya diperoleh; guardian dapat ditantang kapan pun. Reward yang belum memenuhi syarat tidak boleh hilang permanen.
- **C-21 — Skala dan party:** scope produksi dipersempit ke Act 1 playable terlebih dahulu. Target 15.000 km² dan durasi puluhan/ratusan jam bukan scope build awal. Enam companion tetap dapat direkrut; active party slot masih terbuka.

### Tabel kanonis koleksi

| Koleksi | Jumlah dan hubungan | Lokasi/penempatan | Fungsi |
|---|---|---|---|
| Seven Keys | 7, satu per Sin | Pride–Sylvaen'thal; Greed–Khazad-Dûm; Lust–Nosferatum; Sloth–Grob'thak; Wrath–Drakemoor; Envy–Umbra-Vale; Gluttony–The Scar | Membuka ruang lore/treasure opsional. Tidak membuka region, boss room, atau ending. |
| Song of the Seven | 7 halaman, satu per Sin | Pride–perpustakaan Elf; Greed–vault Dwarf; Lust–boudoir Vampire; Sloth–rawa Goblin; Wrath–volcano Dragon; Envy–altar Dark Elf; Gluttony–Void feast/The Scar | Mengungkap lore/dialogue sin; 7/7 tetap menjadi syarat reward Warden, bukan syarat ending. |
| Diary of the First Fracture | 7 halaman | Satu di Whispering Woods dan satu di tiap enam kerajaan; titik spesifik ditentukan saat desain Act 1–kerajaan | Petunjuk asal-usul MC. Tidak digabung dengan Song dan tidak mengunci kelas ending. |

Nama tempat/objek persis untuk Seven Keys dan lokasi mikro halaman Diary belum dikunci. Kunci koleksi (Seven Keys) berbeda dari kunci fisik yang dijatuhkan guardian untuk membuka ruang boss.

### Konflik dan keputusan yang masih terbuka

1. Nilai per aksi/quest Honor dan pengamanan pengulangan encounter.
2. Daftar guardian/kunci lokal untuk boss mana saja di luar Warden dan Devourer yang memerlukan ruang tersembunyi.
6. Active companion party slots.
7. Pemilik wilayah Forest of Whispers/Whispering Woods.
8. Jumlah dan bobot quest/encounter Act 1 serta ukuran area produksi.
9. Schema/validator masih memakai Moral Compass dan perlu diselaraskan ke Honor 0–100 sebelum ending runtime dibuat.

### Asal-usul MC (opsi lain kini non-kanonis)

| Opsi | Asal-usul | Kelebihan | Risiko/konsekuensi cerita |
|---|---|---|---|
| A — Fragmen lintas dunia (**dipilih**) | MC benar-benar lahir dan hidup di Bumi. Saat lonjakan Great Fracture membuka lintasan ke Aethermoor, fragmen kesadaran dunia menempel pada jiwa MC; tujuh Sin menjadi suara/kekuatan yang dibawanya. | Mempertahankan hidup dan kehendak bebas MC di Bumi, sambil menghubungkannya langsung ke konflik dunia. | Act 1 perlu menjelaskan mengapa MC dan empat manusia lain tertarik melalui lintasan tersebut. |
| B — Anak Aethermoor yang terdampar | MC berasal dari Aethermoor, dikirim ke Bumi saat kecil oleh peristiwa Fracture, lalu kembali tanpa ingatan. | Hubungan asal-usul dengan dunia sangat langsung; reveal mudah ditanam lewat memori. | Mengubah konsep “manusia biasa dari Bumi”; perlu menjelaskan keluarga, hidup, dan ingatan Bumi MC. |
| C — Gema yang menjadi manusia | Aethermoor menciptakan gema/jiwa manusia di Bumi sebagai mekanisme pertahanan; MC adalah individu nyata dengan hidup dan memori sendiri, tetapi asal ontologisnya terkait dunia. | Paling kosmik dan memberi tema kuat soal identitas serta kehendak bebas. | Berisiko membuat MC terasa sebagai alat takdir, bukan orang yang memilih; aturan penciptaan gema perlu dibangun. |

Pemain memilih **A** pada 2026-12-07: MC lahir dan hidup di Bumi; fragmen kesadaran Aethermoor menempel pada jiwanya saat Great Fracture. Masa lalu Bumi dan kehendak bebas MC tetap nyata.

### Tabel keputusan kanonis terbaru — 2026-12-07

| Pokok | Keputusan kanonis |
|---|---|
| Ending | Honor mulai di 50; 0–40 Bad, 41–60 Neutral, 61–100 Good. Tidak ada batas minimal companion. Nilai aksi/quest dan anti-farming dirancang bersama konten. |
| Warden | Guardian/key membuka ruang. Draven no-hit awal + Honor 41–60 memengaruhi reward, bukan akses. Draft sumber juga menyebut companion survival, Song 7/7, Troll Key, dan all Elf treasure; detailnya masih perlu ditinjau. Reward tertunda tidak hilang permanen. |
| Boss | Pemain boleh menantang tanpa syarat weapon rank. Rank memberi soft damage scaling; rank rendah tetap dapat melukai boss melalui rencana/weak point yang sesuai. |
| Devourer | Satu karakter: pertemuan Nosferatum memberi Event Horizon; rematch The Scar memberi The Paradox. Setiap ruang punya guardian/key; rematch tidak menunggu empat L weapon lain. |
| Dunia | Peta 2D side-view dibagi menjadi scene/area lokal yang dimuat saat dimasuki; simpan state dan unload area jauh. Perjalanan antarlokasi memakai transisi/loading. |
| Scope awal | Act 1 sebagai vertical slice kompak: rekomendasi 4 scene (Glade, rute hutan, desa, gua/ruang boss) ditambah satu cabang opsional dan target awal 30–60 menit. Angka ini adalah usulan produksi, bukan canon cerita. |

### Scope produksi Act 1

Act 1 adalah target game pertama yang lengkap dan dapat dimainkan. Tahap detail, dependency, dan acceptance criteria tercatat di DEVELOPMENT_ROADMAP.md. Tidak mulai membangun semua 20 region atau seluruh sistem endgame sebelum slice ini terasa utuh.

