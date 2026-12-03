# SEVEN SINS: The Fractured Soul
## Design Review — Approval Register

**Versi:** 0.2 — Weapon/Loot v3.0 Review  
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

## B. Proposal yang belum disetujui

### P-01 — Kedalaman konten enam kerajaan
**Konteks:** keenam kerajaan harus dikunjungi dalam satu playthrough.

**Proposal:** pemain memilih tiga kerajaan sebagai fokus aliansi dengan questline lebih mendalam, sedangkan tiga kerajaan lain tetap wajib dikunjungi dan memiliki chapter utama yang lebih ringkas.

**Perlu keputusan:** setujukah pembagian tiga kerajaan fokus + tiga kerajaan chapter ringkas, atau keenam kerajaan harus mendapat kedalaman chapter yang relatif setara?

### P-02 — Urutan kunjungan kerajaan
**Proposal:** urutan kunjungan fleksibel, tetapi tetap dibatasi progression dan kebutuhan cerita.

**Perlu keputusan:** urutan bebas, semi-bebas dengan beberapa gerbang progression, atau urutan cerita tetap?

### P-03 — Status Forest of Whispers
**Konteks:** Forest of Whispers adalah lokasi pembuka Act 1.

**Proposal sebelumnya:** wilayah netral/perbatasan di luar enam kerajaan. Status ini belum pernah dikunci oleh pemain.

**Perlu keputusan:** Forest berada di luar wilayah kerajaan, termasuk wilayah salah satu kerajaan, atau memiliki status lain?

---

## C. Konflik dan aturan yang perlu diselaraskan

### C-01 — Prioritas tiga ending
- Good: Moral Compass ≥ +60, minimal dua companion Loyal, dan memilih Restore the Fracture.
- Evil: Moral Compass ≤ -60 **atau** Pride/Wrath dominan **atau** bersekutu dengan Draven.
- True: Moral Compass -20 sampai +20, tujuh sin seimbang, memilih Seal the Fracture, minimal satu companion, dan Item of Balance.

**Masalah:** kondisi Evil yang menggunakan OR dapat bertabrakan dengan Good atau True. Contoh: pemain memenuhi syarat Good tetapi Pride tetap menjadi sin dominan.

**Perlu keputusan:** tentukan prioritas ending atau aturan eksklusif agar satu playthrough hanya memenuhi satu ending final.

### C-02 — Tujuh penjaga baru vs batas tiga companion
True Ending menyebut companion menjadi "tujuh penjaga baru", sedangkan sistem recruitment membatasi pemain maksimal tiga companion dari enam kandidat.

**Perlu keputusan:** siapa/apa yang dimaksud tujuh penjaga baru? Apakah frasa itu simbolis, melibatkan tujuh entitas/sin, atau memiliki arti lain? Tidak ada interpretasi yang dikunci dalam audit ini.

### C-03 — Batas dan koleksi senjata rank SS (diperbarui oleh Weapon System v3.0)

Dokumen weapon v3.0 menetapkan 15 senjata SS berbeda, dengan progression yang menyebut 1–2 SS opsional pada akhir Act 2, sekitar 2–3 SS saat memulai Act 3, dan seluruh 15 SS mungkin dikumpulkan dalam perfect run.

**Status:** aturan lama "hanya 1 SS per run" pada konsep sebelumnya dianggap **digantikan** oleh spesifikasi v3.0. Hal yang masih perlu dipastikan saat balancing adalah apakah progression dan loot sources memungkinkan target jumlah tersebut secara konsisten tanpa memaksa grind yang berlebihan.



### C-04 — Upgrade +3/+4 dan Grimbor
Upgrade +3/+4 disebut membutuhkan Grimbor sebagai companion, tetapi pemain hanya dapat merekrut maksimal tiga dari enam companion.

**Perlu keputusan:** apakah tidak merekrut Grimbor memang harus menutup upgrade tersebut, atau apakah akses upgrade perlu aturan alternatif? Tidak ada NPC/vendor alternatif yang ditambahkan.

### C-05 — Seven Keys dan enam kerajaan
Seven Keys disebut satu kunci untuk masing-masing dari tujuh sin, sementara dunia memiliki enam kerajaan utama.

**Perlu keputusan:** di mana dan bagaimana kunci ketujuh diperoleh? Jangan diasumsikan berasal dari Forest of Whispers atau Void Throne sebelum disetujui.

### C-06 — Tujuh halaman Diary of the First Fracture
Lore item terdiri dari tujuh halaman yang tersebar di tujuh area.

**Perlu keputusan:** apakah tujuh area itu dimaksudkan sebagai Forest of Whispers ditambah enam kerajaan, atau ada susunan lain?

### C-07 — Sin Meter, Sin Alignment, dan Sin Dominance
Prompt menyebut Sin Meter pasif yang naik berdasarkan pilihan, Sin Alignment untuk tiap pilihan, serta Sin Dominance untuk dosa paling dominan.

**Perlu keputusan:** apakah Sin Meter adalah nama lain dari akumulasi Sin Alignment, atau tracker terpisah dengan fungsi berbeda?

### C-08 — Drop rates dan rarity chest (diperbarui)

Spesifikasi weapon v3.0 mencatat distribusi rank E–S: E 40%, D 25%, C 18%, B 10%, A 5%, S 1.5%, ditambah roster SS/SSS/L dari boss dan quest. Dokumen sumber versi sebelumnya juga memuat rarity roll chest dan tabel rank berdasarkan chest.

**Perlu keputusan:** tentukan denominator dan urutan roll:
- Apakah persentase E–S adalah distribusi dari semua weapon drop, semua chest drop, atau jenis roll tertentu?
- Apakah rarity chest dan rank weapon merupakan dua tahap terpisah?
- Kapan tabel umum digunakan dan kapan tabel boss/chest khusus menjadi override?
- Bagaimana reward guaranteed dari boss berinteraksi dengan loot tambahan/random?

### C-09 — Rank contoh senjata yang berbeda
- Sylvan Whisper tercatat sebagai rank C pada loot Sylvaen'thal, tetapi muncul sebagai contoh rank A.
- Fang of Nothing tercatat rank D dari boss Void Beast, sedangkan tabel boss drop umum dimulai dari C.

**Perlu keputusan:** konfirmasi rank yang benar atau tandai sebagai pengecualian khusus area awal.

### C-10 — Target jumlah konten dari prompt awal
Prompt awal meminta minimum 30 dialog node, 15 choice, dan 6 combat encounter untuk output game.

**Perlu keputusan:** apakah angka tersebut menjadi target minimum vertical slice pertama, target demo/prototype, atau target konten versi lain?

---

## D. Canon yang dipulihkan dari prompt sumber

Hal berikut sudah dimasukkan/ditandai di GDD karena tertulis jelas pada konsep awal:
- Reveal: MC adalah kesadaran asli Aethermoor yang terpecah; menyelamatkan dunia berkaitan dengan menyatukan diri.
- Pilihan dialog umumnya 2–4 opsi.
- Timer 5 detik digunakan pada momen pilihan krusial.
- Ending Good/Evil/True beserta syarat awalnya dicatat sebagai rancangan, bukan hasil balancing final.
- Detail weapon/loot terbaru mengacu ke [WEAPON_LOOT_DESIGN.md](WEAPON_LOOT_DESIGN.md) versi 3.0; `prompts/03-weapon-and-loot.md` tetap dipertahankan sebagai arsip versi sebelumnya.

---

## E. Aturan persetujuan

1. Jangan menambahkan karakter, kingdom, item, weapon, boss, questline, ending, atau fitur gameplay baru dari asumsi AI.
2. Saran desain boleh diajukan, tetapi statusnya tetap proposal.
3. Setelah pemain menyetujui keputusan, perbarui GDD, roadmap, dan dokumen terkait.
4. Jika sebuah aturan belum diputuskan, pertahankan sebagai open decision dan jangan mengunci perilaku dalam kode.

### C-11 — First L weapon dan urutan THE FIVE (ditemukan pada Weapon System v3.0)

Catatan THE FIVE menyebut pemain harus memiliki L weapon untuk melawan mereka dengan fair dan THE FIVE muncul setelah pemain memperoleh L weapon pertama "via Draven". Namun daftar L weapon memuat Eden's End sebagai reward Warden of Eden dengan syarat Draven no-hit, sedangkan tabel L mencantumkan Warden of Eden sebagai boss pemberi Eden's End. Hubungan antara Draven, Warden of Eden, dan akses pertama ke THE FIVE belum sepenuhnya jelas.

**Perlu keputusan:** siapa sumber L weapon pertama yang benar-benar dapat diperoleh sebelum melawan THE FIVE, dan apakah Draven atau Warden of Eden merupakan gate awal?

### C-12 — The Paradox: prerequisite melingkar

Bagian sumber The Paradox menyebut syarat "defeat all 5 L-Tier Bosses + have all 5 L-weapons", lalu menulis alternatif dengan Paradox Fragment dari lima boss. Namun L drop table menyebut The Devourer memberi The Paradox dengan prasyarat memiliki empat L weapon lainnya. Sementara The Devourer sendiri termasuk THE FIVE.

**Perlu keputusan:** tentukan urutan fragment, empat L weapon pertama, akses The Devourer, dan reward The Paradox agar tidak terjadi circular dependency.

### C-13 — Konsistensi daftar L weapon dan THE FIVE

Setiap L weapon disebut memiliki boss counter. Daftar reward THE FIVE memberikan:
- The Titan → Titan's Last Word.
- The Unmoved → Spear of Destiny.
- The Nameless → Codex of Genesis.
- The Warden of Eden → Eden's End.
- The Devourer → The Paradox.

Namun pernyataan "L weapon harus dimiliki untuk melawan THE FIVE" berpotensi membuat seluruh reward terkunci sebelum pemain memiliki L weapon pertama.

**Perlu keputusan:** apakah L weapon pertama berasal dari encounter lain, atau aturan akses boss memiliki pengecualian yang sudah dimaksudkan dalam desain sumber?

### C-14 — Perbedaan nama dan lokasi boss/area

Dokumen v3.0 menggunakan nama seperti Dragon Peaks, ocean/serpent zone, Dwarf deepest forge/mine, Vampire underworld, Void dimension, dan Elf Sacred Grove. Sebagian lokasi tersebut belum dipetakan secara eksplisit ke daftar enam kerajaan/region pada GDD.

**Perlu keputusan:** konfirmasi apakah nama tersebut adalah sub-area dari kerajaan yang sudah ada, area netral, atau region tambahan. Tidak ada kingdom baru yang ditambahkan dalam audit ini.

### C-15 — Sumber rank SS/SSS dan target progression per run

Dokumen v3.0 menargetkan 15 SS, 10 SSS, dan 5 L untuk perfect run. Progression menyebut 1–2 SS di akhir Act 2, 2–3 saat awal Act 3, serta total SS/SSS/L yang jauh lebih tinggi pada perfect run.

**Perlu keputusan:** apakah angka progression adalah item yang dimiliki sekaligus, total yang ditemukan, atau total yang dapat dikumpulkan sebelum ending? Pastikan target perfect run tidak bertentangan dengan satu-playthrough campaign dan gate kerajaan.

### C-16 — Efek weapon ekstrem dan aturan dunia

Beberapa efek menyebut one-shot, instant kill, ignore all defense, rewind time, spawn any object, destroy terrain, menghapus skill slot, serta menghentikan/menembus mekanik boss. Curse dimaksudkan untuk menyeimbangkan L weapon, tetapi interaksi efek dengan boss, quest, terrain, dan save state belum dirinci.

**Perlu keputusan saat combat design:** tentukan kategori target yang kebal/terpengaruh, pengecualian boss, batas penggunaan, dan apakah efek tertentu bersifat naratif, combat-only, atau eksplorasi. Angka sumber tetap dicatat sebagai konsep, belum menjadi aturan implementasi.
