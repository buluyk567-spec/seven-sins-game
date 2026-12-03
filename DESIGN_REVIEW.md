# SEVEN SINS: The Fractured Soul
## Design Review — Approval Register

**Versi:** 0.1  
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

### C-03 — Satu senjata rank SS per run
Catatan balancing menyebut hanya satu rank SS per run. Namun beberapa kingdom memiliki rancangan legendary weapon rank SS:
- Drakemoor — Bahamut's Last Breath.
- Khazad-Dûm — Anvil of Creation.
- Nosferatum — Crown of the Pale King.
- Umbra-Vale — Umbral Requiem.

**Perlu keputusan:** apakah pemain hanya boleh memperoleh/menggunakan satu dari seluruh senjata SS tersebut per run, atau aturan "satu SS" merujuk ke batas lain?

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

### C-08 — Drop rates dan rarity chest
Prompt memiliki:
- Rarity roll chest: Common 30%, Uncommon 40%, Rare 20%, Epic 9%, Legendary 1%.
- Distribusi rank senjata umum.
- Distribusi rank senjata khusus per tipe chest (common, hidden, boss, secret vault, legendary).

**Perlu keputusan:** jelaskan apakah rarity roll chest dan weapon rank merupakan dua tahap roll yang terpisah, serta kapan tabel umum digunakan dan kapan tabel khusus chest menjadi override.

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
- Detail weapon dan loot tetap mengacu ke prompt sumber sampai dipindahkan secara terstruktur ke katalog data.

---

## E. Aturan persetujuan

1. Jangan menambahkan karakter, kingdom, item, weapon, boss, questline, ending, atau fitur gameplay baru dari asumsi AI.
2. Saran desain boleh diajukan, tetapi statusnya tetap proposal.
3. Setelah pemain menyetujui keputusan, perbarui GDD, roadmap, dan dokumen terkait.
4. Jika sebuah aturan belum diputuskan, pertahankan sebagai open decision dan jangan mengunci perilaku dalam kode.
