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
| P1 | Empat L weapon pertama diperoleh sebelum The Paradox; The Devourer memberikan The Paradox sebagai reward kelima. |
| P2 | Warden of Eden menjadi first-L exception dan memberikan Eden's End secara guaranteed. |
| P3 | Dragon Peaks → Drakemoor; Dwarf Deepest → Khazad-Dûm; Vampire Underworld/Graveyard/Castle → Nosferatum; Elf Forest/Sacred Grove → Sylvaen'thal; Dark Elf area → Umbra-Vale; Fracture Zone dan Void Dimension adalah zona khusus Great Fracture, bukan kerajaan baru. |
| P4 | Loot dipisah menjadi source selection, weapon-rank pool, dan signature/guaranteed reward. Tabel chest meng-override fallback umum. Sisa 0,5% pada fallback E–S berarti tidak ada weapon drop. Chest rarity lama digunakan untuk loot non-weapon/bonus, bukan roll rank kedua. |
| P5 | Efek ekstrem tetap kuat tetapi tidak boleh merusak boss phase, quest, reward ownership, protected terrain, atau world progression. Instant kill berlaku pada non-boss; time rewind hanya combat state; skill lock bersifat sementara. |
| W-01 | Semua 20 region dan enam kerajaan dapat dijelajahi sejak awal; urutan kunjungan kingdom fleksibel. Recommended level bukan required level. |
| W-02 | Story triggers mengubah keadaan cerita/dunia, bukan membuka akses geografis. Semua boss/landmark dapat ditemukan dan dicoba sejak awal; sequence breaking diterima. |
| W-03 | Whispering Glade adalah spawn di Mirror Lake, dalam Whispering Woods. Forest of Whispers menjadi istilah payung opening/vertical slice. |
| W-04 | Semua enam companion dapat direkrut dalam satu playthrough; True Ending membutuhkan minimal tiga companion. Active party slots masih belum ditentukan. |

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

### C-01 — Prioritas tiga ending
- Good: Moral Compass ≥ +60, minimal dua companion Loyal, dan memilih Restore the Fracture.
- Evil: Moral Compass ≤ -60 **atau** Pride/Wrath dominan **atau** bersekutu dengan Draven.
- True: Moral Compass -20 sampai +20, tujuh sin seimbang, memilih Seal the Fracture, minimal satu companion, dan Item of Balance.

**Masalah:** kondisi Evil yang menggunakan OR dapat bertabrakan dengan Good atau True. Contoh: pemain memenuhi syarat Good tetapi Pride tetap menjadi sin dominan.

**Perlu keputusan:** tentukan prioritas ending atau aturan eksklusif agar satu playthrough hanya memenuhi satu ending final.

### C-02 — Tujuh penjaga baru vs roster enam companion
World Building v1.0 memperbarui aturan recruitment: seluruh enam companion dapat direkrut dalam satu playthrough dan True Ending membutuhkan minimal tiga. Batas maksimal tiga companion yang direkrut telah dihapus; active party slots masih belum diputuskan.

True Ending masih menyebut "tujuh penjaga baru". Interpretasi yang mungkin adalah MC ditambah enam companion, tetapi makna ini belum dikunci sebagai canon dan tetap perlu keputusan pemain.

### C-03 — Batas dan koleksi senjata rank SS (diselesaikan)

Spesifikasi v3.0 menetapkan 15 senjata SS dan progression memungkinkan beberapa SS dikumpulkan dalam satu run. **Aturan lama "hanya 1 SS per run" dianggap digantikan oleh roster dan progression v3.0.**

Balancing jumlah yang bisa diperoleh per run tetap diuji pada milestone progression, tetapi tidak ada hard cap satu SS yang berlaku sekarang.



### C-04 — Upgrade +3/+4 dan Grimbor
Seluruh enam companion kini dapat direkrut dalam satu playthrough, tetapi upgrade +3/+4 tetap mensyaratkan Grimbor pada rancangan lama.

**Masih perlu keputusan:** apakah syarat ini memerlukan Grimbor berada di active party, cukup direkrut, atau hanya harus menyelesaikan personal quest First Anvil? Active party slots belum ditetapkan.

### C-05 — Seven Keys dan enam kerajaan
Seven Keys disebut satu kunci untuk masing-masing dari tujuh sin, sementara dunia memiliki enam kerajaan utama.

**Perlu keputusan:** di mana dan bagaimana kunci ketujuh diperoleh? Jangan diasumsikan berasal dari Forest of Whispers atau Void Throne sebelum disetujui.

### C-06 — Tujuh halaman Diary of the First Fracture
Lore item terdiri dari tujuh halaman yang tersebar di tujuh area.

**Perlu keputusan:** apakah tujuh area itu dimaksudkan sebagai Forest of Whispers ditambah enam kerajaan, atau ada susunan lain?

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

### C-11 — First L weapon dan urutan THE FIVE (diselesaikan melalui P1–P2)

- Warden of Eden adalah first-L exception.
- Akses Warden mempertahankan prasyarat sumber Eden's End: Draven no-hit, Moral Compass ±10, companion survival condition, Song of the Seven 7/7, Troll Riddle Key, dan all Elf treasure.
- Warden memberikan Eden's End secara guaranteed.
- Setelah Eden's End didapat, pemain dapat menghadapi Titan, Unmoved, dan Nameless dengan counter weapon masing-masing.
- The Devourer menjadi gate terakhir The Paradox setelah pemain memiliki empat L weapon lainnya.

### C-12 — The Paradox: prerequisite melingkar (diselesaikan melalui P1)

Syarat "harus memiliki The Paradox untuk memperoleh The Paradox" dihapus. The Paradox adalah reward kelima yang guaranteed dari The Devourer setelah pemain memiliki Eden's End, Titan's Last Word, Spear of Destiny, dan Codex of Genesis.

### C-13 — Konsistensi daftar L weapon dan THE FIVE (diselesaikan melalui P1–P2)

Warden of Eden menjadi satu-satunya pengecualian untuk first-L gate. Empat boss THE FIVE lainnya mengikuti aturan memiliki minimal satu L weapon lebih dahulu; The Devourer memerlukan empat L weapon yang sudah diperoleh. Counter weapon spesifik dari sumber tetap berlaku untuk Titan, Unmoved, dan Nameless.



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
- The Devourer muncul sebagai sumber Event Horizon (SS) di Void Dimension dan juga sebagai L-Tier Boss pemberi The Paradox di Vampire Underworld. Perlu dipastikan apakah keduanya satu boss dengan dua fase/lokasi, dua encounter berbeda dengan nama sama, atau satu entry lokasi yang belum konsisten.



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

### C-17 — The Devourer memiliki dua reward-source entry

The Devourer tercatat sebagai sumber Event Horizon (SS) di Void Dimension dan sebagai THE FIVE/L-Tier Boss pemberi The Paradox di Vampire Underworld.

**Perlu keputusan:** apakah keduanya satu boss dengan dua encounter/fase, atau dua encounter yang berbeda? Jangan menggandakan atau menggabungkan boss ID sebelum diputuskan.

### C-18 — Definisi "Draven no-hit" untuk membuka Warden

Syarat Eden's End menyebut kemenangan tanpa terkena hit dari Draven, sementara progression juga menyebut Draven Final Form sebagai ultimate boss setelah THE FIVE.

**Perlu keputusan:** apakah tantangan no-hit dilakukan pada konfrontasi Draven sebelumnya atau Draven Final Form? Dokumen belum mengunci interpretasi ini.



## E. Canon yang dipulihkan dari prompt sumber

Hal berikut sudah dimasukkan/ditandai di GDD karena tertulis jelas pada konsep awal:
- Reveal: MC adalah kesadaran asli Aethermoor yang terpecah; menyelamatkan dunia berkaitan dengan menyatukan diri.
- Aethermoor terdiri dari 20 region utama; semua region dan enam kerajaan dapat dijelajahi sejak awal.
- Recommended level dan danger rating adalah peringatan, bukan level gate.
- Death system menjatuhkan gold, bukan inventory atau quest progress.
- Enam companion dapat direkrut; True Ending membutuhkan minimal tiga.
- Pilihan dialog umumnya 2–4 opsi.
- Timer 5 detik digunakan pada momen pilihan krusial.
- Ending Good/Evil/True beserta syarat awalnya dicatat sebagai rancangan, bukan hasil balancing final.
- World map dan open-world rules mengacu ke [WORLD_BUILDING.md](WORLD_BUILDING.md) versi 1.0.
- Detail weapon/loot terbaru mengacu ke [WEAPON_LOOT_DESIGN.md](WEAPON_LOOT_DESIGN.md) versi 3.1; `prompts/03-weapon-and-loot.md` tetap dipertahankan sebagai arsip versi sebelumnya.

---

## F. Aturan persetujuan

1. Jangan menambahkan karakter, kingdom, item, weapon, boss, questline, ending, atau fitur gameplay baru dari asumsi AI.
2. Saran desain boleh diajukan, tetapi statusnya tetap proposal.
3. Setelah pemain menyetujui keputusan, perbarui GDD, roadmap, dan dokumen terkait.
4. Jika sebuah aturan belum diputuskan, pertahankan sebagai open decision dan jangan mengunci perilaku dalam kode.


### C-19 — Boss dapat ditantang sebelum reward prerequisites terpenuhi

World Building v1.0 menetapkan semua boss dapat ditemukan dan ditantang sejak awal. Weapon v3.1 tetap memiliki syarat counter weapon/quest untuk reward L tertentu.

**Perlu keputusan implementasi:** jika boss dikalahkan sebelum syarat reward khusus terpenuhi, apakah encounter dapat diulang, reward khusus tertunda, atau reward alternatif diberikan? Akses wilayah dan arena tetap tidak boleh dikunci.

### C-20 — Sequence-break Draven vs enam kingdom story flags

Jalur cerita normal menyelesaikan enam kingdom story flags. World Building v1.0 juga mengizinkan Draven ditantang sejak awal dan victory sequence-break dapat menyingkat cerita.

**Perlu keputusan implementasi:** tetapkan bentuk outcome/ending jika Draven dikalahkan sebelum keenam kingdom story flags selesai, tanpa membuat pemain soft-lock atau menganggap wilayah kerajaan tertutup.

### C-21 — World scale dan active party slots

- Target 15.000 km² adalah skala worldbuilding; unit teknis world dan chunk belum diuji.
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
- **C-17 — The Devourer:** satu karakter dengan satu identitas/ID boss. Draft cerita: encounter awal di Nosferatum memberi Event Horizon (SS); Devourer lolos ke The Scar, lalu encounter akhir setelah empat L weapon lain memberi The Paradox. Ini dua pertemuan dengan satu karakter, bukan dua boss bernama sama. Guardian/key untuk setiap ruang encounter ditentukan pada desain encounter.
- **C-18 — Draven no-hit:** syarat tersebut tidak membuka ruangan Warden. Akses ruang Warden memakai guardian key lokal. Draven no-hit dan syarat lain yang masih sesuai tetap menjadi syarat reward Eden's End pada draft sumber; encounter Draven yang dimaksud dan penanganan Warden yang dikalahkan sebelum syarat lengkap masih harus diputuskan.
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

1. Pilihan asal-usul MC dari tiga proposal di bawah; belum ada yang menjadi canon.
2. Skor Honor awal (rekomendasi 50), nilai per aksi/quest, penalti, dan pengamanan pengulangan encounter.
3. Aturan reward/rematch bila Warden kalah sebelum syarat Eden's End lengkap.
4. Apakah pertarungan akhir Devourer di The Scar memerlukan keempat L weapon untuk dimulai atau hanya untuk memperoleh The Paradox; jangan membuat soft-lock.
5. Daftar guardian/kunci lokal untuk boss mana saja di luar Warden dan Devourer yang memiliki konflik akses serupa.
6. Active companion party slots.
7. Pemilik wilayah Forest of Whispers/Whispering Woods.
8. Jumlah dan bobot quest/encounter Act 1 serta ukuran area produksi.
9. Rekomendasi: hapus Moral Compass dan gunakan Honor untuk tindakan moral, sementara Sin Alignment tetap terpisah.

### Opsi asal-usul MC untuk dipilih pemain

| Opsi | Asal-usul | Kelebihan | Risiko/konsekuensi cerita |
|---|---|---|---|
| A — Fragmen lintas dunia (**rekomendasi**) | MC benar-benar lahir dan hidup di Bumi. Saat Great Fracture, kesadaran Aethermoor mengirim satu pecahan ke dunia lain dan pecahan itu melekat pada jiwa MC; tujuh Sin adalah bentuk/fragmen yang ikut terbawa. | Mempertahankan MC sebagai manusia Bumi dan membuat reveal Aethermoor tetap masuk akal tanpa membatalkan masa lalu MC. | Perlu menjelaskan mengapa pecahan memilih/menemukan MC dan apa yang terjadi pada kesadaran asal. |
| B — Anak Aethermoor yang terdampar | MC berasal dari Aethermoor, dikirim ke Bumi saat kecil oleh peristiwa Fracture, lalu kembali tanpa ingatan. | Hubungan asal-usul dengan dunia sangat langsung; reveal mudah ditanam lewat memori. | Mengubah konsep “manusia biasa dari Bumi”; perlu menjelaskan keluarga, hidup, dan ingatan Bumi MC. |
| C — Gema yang menjadi manusia | Aethermoor menciptakan gema/jiwa manusia di Bumi sebagai mekanisme pertahanan; MC adalah individu nyata dengan hidup dan memori sendiri, tetapi asal ontologisnya terkait dunia. | Paling kosmik dan memberi tema kuat soal identitas serta kehendak bebas. | Berisiko membuat MC terasa sebagai alat takdir, bukan orang yang memilih; aturan penciptaan gema perlu dibangun. |

Rekomendasi saya **A**: ia paling sedikit mengubah fondasi yang sudah tertulis, tetapi tetap memberi ruang bagi MC untuk memilih siapa dirinya. Pilihan ini belum dikunci sampai pemain memilih.

### Scope produksi Act 1

Act 1 adalah target game pertama yang lengkap dan dapat dimainkan. Tahap detail, dependency, dan acceptance criteria tercatat di DEVELOPMENT_ROADMAP.md. Tidak mulai membangun semua 20 region atau seluruh sistem endgame sebelum slice ini terasa utuh.
