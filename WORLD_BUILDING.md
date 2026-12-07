# SEVEN SINS: The Fractured Soul
## WORLD BUILDING — AETHERMOOR UNBOUND

**Versi:** 1.0 — Open World Integration  
**Status:** Baseline world design untuk tahap konsep  
**Arah:** 2D pixel-art side-scrolling dark fantasy, hybrid sandbox + Action RPG.

---

## 1. Identitas dan Filosofi

Aethermoor adalah dunia fantasi yang mengalami kerusakan akibat **The Great Fracture**, retakan realitas yang menyebarkan **Void Essence** dan korupsi. Pemain memulai di Whispering Glade dalam region Whispering Woods.

### Pilar open-world
1. **Kebebasan sejak awal** — semua 20 region dan keenam kerajaan dapat dijelajahi sejak permainan dimulai.
2. **Dunia adalah guru** — bahaya disampaikan melalui level musuh, lanskap, cuaca, suara, dan perilaku NPC; bukan pesan “kamu belum siap”.
3. **Death is a Lesson** — kematian memberi konsekuensi dan kesempatan belajar, bukan menghapus seluruh progres.
4. **Sequence Breaking Welcome** — pemain boleh mendatangi wilayah atau boss endgame lebih awal.
5. **Environmental Storytelling** — mayat, catatan, bangunan runtuh, cuaca, suara, dan perubahan lingkungan menjadi sumber informasi.
6. **No Invisible Walls** — lokasi yang terlihat memiliki jalur fisik yang masuk akal untuk dicapai.
7. **Story by Action** — cerita bergerak melalui penemuan, pertemuan, keputusan, dan tindakan.
8. **Six Kingdoms, One Connected World** — keenam kerajaan menjadi bagian dari satu dunia; semuanya diselesaikan pada jalur cerita utama normal, tetapi urutan kunjungan fleksibel.

### Akses dunia vs progres cerita
- Semua region, kingdom, dungeon, landmark, dan lokasi boss dapat ditemukan sejak awal; recommended level bukan syarat masuk.
- Story flags mengubah dialog, event, kondisi lingkungan, hubungan, dan ending availability, bukan membuka peta.
- Syarat quest/reward tetap terpisah dari akses region. Ruang boss tertentu boleh memiliki gerbang lokal berupa penjaga dan kunci fisik; gerbang ini tidak menutup region atau jalur utama.
- Game harus menerima sequence break tanpa soft-lock.

---

## 2. Skala dan 20 Region Utama

Visi jangka panjang dalam konsep sumber menyebut 20 region dan sekitar 15.000 km², tetapi itu bukan ukuran build pertama. Untuk produksi Act 1, rekomendasi teknisnya adalah side-view world yang dibagi ke scene/area lokal; hanya area terdekat yang dimuat dan state area disimpan saat pemain pindah. Rekomendasi awal ialah empat scene inti dan satu cabang opsional dengan waktu main sekitar 30–60 menit. Ukuran sebenarnya ditetapkan setelah prototype traversal dan streaming.

Level di bawah adalah **recommended level**, bukan syarat masuk.

### Daftar 20 region utama

| No. | Region | Kategori | Level rekomendasi | Identitas / sub-area |
|---:|---|---|---:|---|
| 1 | Whispering Woods | Wilderness pembuka | 1–8 | Whispering Glade, Mirror Lake, Underwater Cave, Whispering Falls, Deep Woods |
| 2 | Sylvaen'thal | Kerajaan Elf | 5–10 | Ibu kota Elf, hutan sakral, Sacred Grove |
| 3 | Drakemoor | Kerajaan Half-Dragon | 15–22 | Pegunungan vulkanik dan wilayah klan naga |
| 4 | Dragon Peaks | Subregion Drakemoor | 18–25 | Puncak gunung, sarang naga, Fallen Star dan Storm Tyrant |
| 5 | Khazad-Dûm | Kerajaan Dwarf | 12–18 | Kota bawah tanah, Deepest Mine, Deepest Forge |
| 6 | Nosferatum | Kerajaan Vampire | 15–20 | Vampire Castle, Graveyard, Underworld |
| 7 | Grob'thak | Kerajaan Goblin | 10–15 | Rawa, gua, scrap settlement, teknologi mesiu |
| 8 | Umbra-Vale | Kerajaan Dark Elf | 20–28 | Kota bayangan, spionase, jalur tersembunyi |
| 9 | Crossroads | Hub perlintasan | 5–10 | Titik temu jalur antarkerajaan; Kaizo berada di sini |
| 10 | Wandering Plains | Wilderness | 5–10 | Padang terbuka dan mount awal |
| 11 | Verdant Hollows | Wilderness bawah tanah | 12–18 | Gua hijau dan Myconid King |
| 12 | Haunted Moors | Wilderness terkutuk | 12–18 | Kabut dan makam; boss rekomendasi level 20 |
| 13 | Sunken Isles | Kepulauan | 15–20 | Pulau-pulau tenggelam |
| 14 | Broken Sea | Laut terbuka | 15–20 | Jalur laut menuju kepulauan dan Forgotten Isle |
| 15 | Frostpeak | Pegunungan salju | 25–30 | Puncak beku |
| 16 | Burning Wastes | Gurun panas | 25–32 | Wilayah kering dengan bahaya ekstrem |
| 17 | The Scar | Zona Great Fracture | Outer 30–35; Heart 35–45 | Retakan realitas, Void Essence, Void Throne |
| 18 | Floating Isles | Kepulauan melayang | 30–38 | Pulau udara; Dragon Whelp |
| 19 | Coral Abyss | Zona laut dalam | 32–40 | Kedalaman laut dan makhluk laut |
| 20 | Forgotten Isle | Pulau endgame | 55–70 | Eksplorasi akhir dan variasi epilog berdasarkan story state |

**Aturan hitung region:**
- Dragon Peaks dihitung sebagai region eksplorasi, tetapi berada dalam wilayah Drakemoor.
- Whispering Glade, Mirror Lake, Underwater Cave, Whispering Falls, dan Deep Woods adalah sub-area Whispering Woods.
- The Scar Outer dan The Scar Heart adalah lapisan dari satu region.
- Void Throne adalah landmark/dungeon di lapisan terdalam The Scar, bukan region ke-21.
- **The Five** adalah kelompok lima L-Tier Boss, bukan region peta.

---

## 3. Enam Kerajaan Utama

Semua kerajaan wajib diselesaikan pada jalur cerita utama normal, tetapi dapat dikunjungi sejak awal dan urutannya bebas.

| Kerajaan | Ras utama | Identitas dan keterkaitan |
|---|---|---|
| Sylvaen'thal | Elf | Hutan abadi, sihir, tradisi, Sacred Grove; Lyra, Yggdra's Echo, Corrupted Treant Prime, Warden of Eden |
| Drakemoor | Half-Dragon | Pegunungan vulkanik, kehormatan, klan naga, Dragon Peaks; Seraphina, Thalgrim, Ancient Ash Drake |
| Khazad-Dûm | Dwarf | Kerajaan bawah tanah, industri, pertambangan, rune engineering; Grimbor, Anvil Prime, The Titan, The Unmoved |
| Nosferatum | Vampire | Kastil, aristokrasi, makam, politik, perjanjian darah; Vespera, Vampire Lord Prime, Fallen Paladin, The Devourer |
| Grob'thak | Goblin | Rawa, gua, perdagangan, mesiu, rekayasa; Zukk |
| Umbra-Vale | Dark Elf | Kerajaan tersembunyi, spionase, bayangan; Nocturne, The Silent One, Dark Elf Rebels |

Ras sampingan:
- Orc — klan barbar dengan kode kehormatan.
- Hobbit — komunitas petani damai dan informan.
- Troll — penjaga jembatan dan pemberi teka-teki.
- Dark Elf Rebels — kelompok eksil dengan agenda sendiri.

Ras sampingan tidak otomatis membentuk kerajaan baru.

---

## 4. Spawn Point — Whispering Glade

- **Region:** Whispering Woods.
- **Sub-area:** tepi Mirror Lake.
- **Koordinat konsep:** X 7500, Y 3200; tenggara peta.
- **Level rekomendasi:** 1–3.
- **Tampilan:** glade kecil, air danau sebening cermin, dua bulan di langit—satu terang dan satu gelap.

### Opening scene

> Kamu bangun di tepi danau. Airnya sebening cermin, memantulkan dua bulan—satu terang, satu gelap. Kamu tidak ingat bagaimana bisa sampai di sini. Hanya ada satu suara di kepala... lalu tujuh.

Dari awal pemain dapat:
- Utara, sekitar 2 km: Sylvaen'thal / jalur menuju ibu kota Elf, recommended level 5–10.
- Barat, sekitar 3 km: Whispering Falls, level 3–5, hidden chest dan waterfall cave.
- Selatan, sekitar 5 km: Deep Woods, level 5–8.
- Timur, sekitar 10 km: The Scar Outer, level 30+, Void Essence dan distorsi realitas.
- Menyelam di Mirror Lake: Underwater Cave, level 3–5, makhluk air dan chest.

Jarak adalah estimasi blockout dan dapat disesuaikan.

Void Beast menjadi ancaman awal untuk memperkenalkan combat dan Void corruption. Aria dapat ditemui setelah encounter itu, tetapi pertemuan awal boleh dilewati pemain yang memilih melarikan diri. Tutorial tidak boleh memaksa pemain tetap berada di satu jalur.

---

## 5. Konektivitas dan Rute Dunia

Crossroads berfungsi sebagai hub, bukan satu-satunya jalur ke kerajaan.

### Rute utama dari Whispering Glade
- Utara menuju Sylvaen'thal.
- Barat menuju Whispering Falls, lalu Verdant Hollows dan jalur ke Khazad-Dûm.
- Selatan menuju Deep Woods, lalu Grob'thak, Haunted Moors, dan Nosferatum.
- Timur menuju The Scar.
- Mirror Lake menuju Underwater Cave.

### Rute dari Crossroads
- Utara → Khazad-Dûm.
- Timur laut → Sylvaen'thal.
- Barat daya → Grob'thak.
- Selatan → Nosferatum.
- Barat → Umbra-Vale.
- Timur → The Scar.
- Tenggara → Haunted Moors.
- Selatan jauh → Burning Wastes.

### Koneksi antardaerah
- Khazad-Dûm terhubung dengan Crossroads, Dragon Peaks, Sylvaen'thal, Frostpeak, dan jalur bawah tanah ke Verdant Hollows.
- Drakemoor terhubung dengan Dragon Peaks, Khazad-Dûm, The Scar, dan Frostpeak.
- Nosferatum terhubung dengan Crossroads, Sylvaen'thal, Haunted Moors, Grob'thak, dan The Scar.
- Grob'thak terhubung dengan Crossroads, Khazad-Dûm, Sunken Isles, dan Broken Sea.
- Umbra-Vale terhubung dengan Crossroads, Khazad-Dûm, dan Coral Abyss.

Semua koneksi utama tersedia sejak awal. Perjalanan dapat berbahaya, jauh, vertikal, berada di bawah air, atau melewati medan berat. Mount membantu mobilitas tetapi tidak boleh menjadi satu-satunya kunci untuk memasuki region utama. Jarak dan arah adalah blockout konseptual, bukan koordinat final.

---

## 6. Danger Zones — Peringatan, Bukan Larangan

| Danger | Selisih level musuh | Visual | Audio | Contoh |
|---|---:|---|---|---|
| 1 — Aman | Musuh ≤ level pemain | Langit cerah, kabut minim | Musik tenang | Whispering Glade, Crossroads |
| 2 — Waspada | +3 sampai +5 | Kabut tipis, warna lebih gelap | Musik sedikit tegang | Deep Woods, Verdant Hollows |
| 3 — Berbahaya | +5 sampai +10 | Kabut tebal, tulang, bangunan rusak | Growl jauh | Grob'thak, Khazad-Dûm, Drakemoor |
| 4 — Sangat berbahaya | +10 sampai +20 | Kabut merah/hitam, mayat, darah | Jeritan, ambience horor | Haunted Moors, Umbra-Vale, Dragon Peaks |
| 5 — Zona kematian | +20 atau lebih | Void Essence, distorsi, reruntuhan | Bisikan dan ambience asing | The Scar, Forgotten Isle, Coral Abyss |

Enemy level merupakan tantangan wilayah yang dirancang, bukan angka yang otomatis mengikuti level pemain. Recommended level tidak menghalangi pemain masuk atau mencoba bertarung.

Peringatan disampaikan melalui visual, audio, NPC passive hint, corpse messages, scenery, dan weather.

---

## 7. Death System — Consequence and Memory

Kematian membawa konsekuensi, tetapi tidak menghapus seluruh inventaris atau progres cerita.

### Death penalty
- Saat mati, 20% Gold yang dibawa pemain tertinggal di lokasi kematian.
- Pemain respawn di waypoint terakhir yang diaktifkan.
- Item, equipment, quest progress, dan world progress tidak hilang.
- Gold dapat diambil melalui corpse run.
- Jika pemain mati lagi sebelum mengambil Gold sebelumnya, Gold yang tertinggal tersebut hilang permanen.

### Memory Echo
- Setiap kematian dapat memicu ingatan MC tentang lokasi.
- Membuka komentar batin dari tujuh kepribadian.
- Memberi petunjuk atau fragmen lore sesuai area.
- Setelah lima kematian di area yang sama, sebuah lore item area dapat terbuka.

### “Sangat Dekat” — Boss Learning Assist
- Jika pemain mati ketika HP boss tersisa di bawah 10%, pemain memperoleh Memory Fragment.
- Contoh efek: +5% damage terhadap boss tersebut pada percobaan berikutnya.
- Efek menumpuk hingga lima kali (+25%).
- Feedback disampaikan melalui ingatan MC, bukan pop-up yang mengganggu.

Nilai penalty, stack, dan durasi buff masih perlu diuji saat combat balancing.

### Boss Memory

Boss yang pernah ditemui dan mengalahkan pemain dapat memiliki variasi dialog pada pertemuan berikutnya.

---

## 8. Story Triggers — Dunia Bereaksi pada Tindakan

Story trigger mengubah kondisi cerita, dialog, dan dunia. Trigger tidak menjadi kunci untuk menutup region.

1. **AWAKENING — otomatis di Whispering Glade:** MC bangun, tujuh suara mulai terdengar, Void Beast menjadi encounter awal, Aria dapat ditemui setelah encounter jika pemain memilih menolongnya.
2. **THE FRACTURE REPORT — interaksi NPC pertama:** NPC di salah satu dari enam kerajaan dapat memberi informasi tentang The Great Fracture.
3. **MEETING KAIZO — Crossroads:** Kaizo berada di Crossroads sejak awal; pertemuan membuka side quest dan petunjuk halus mengenai potensi betrayal.
4. **DRAVEN CONFRONTATION — setelah mengunjungi tiga kerajaan:** ketika pemain kembali ke Crossroads setelah mengunjungi kerajaan ketiga, Draven dapat muncul. Event membuka konfrontasi naratif dan reveal lanjutan terkait Kaizo.
5. **THE SCAR REACTS — setelah Draven confrontation:** retakan membesar, Void Essence dan gangguan lingkungan meningkat. The Scar sudah dapat dimasuki sejak awal; event mengubah kondisi dunia dan konteks cerita.
6. **DRAVEN FINAL — setelah tiga The Five dikalahkan pada jalur cerita utama:** event formal mengarah ke Void Throne. The Scar tetap dapat dijelajahi lebih awal. Jika ruang Draven tersembunyi, guardian dan key lokal mengungkap ruang tersebut; sequence break tetap mungkin. Kemenangan terlalu awal dapat melewati sebagian beat naratif dan menghasilkan penyelesaian lebih singkat/berbeda. Jalur campaign penuh menyelesaikan enam kingdom story flags sebelum resolusi penuh Act 3.
7. **FINAL RESOLUTION — Honor:** saat cerita mencapai resolusi, Honor 0–40 menghasilkan Bad Ending, 41–60 Neutral Ending, dan 61–100 Good Ending. Companion, koleksi lore, dan pilihan dialog dapat memengaruhi epilog, tetapi tidak mengganti kelas ending.

Pemain dapat mengunjungi keenam kerajaan, menemukan guardian lokal, memperoleh kunci ruang boss, merekrut companion, mengumpulkan treasure, membuka chest, crafting, dan menemukan lore kapan saja selama kondisi fisik/material terpenuhi.

---

## 9. Boss Encounter Tiers

Semua region dapat dijelajahi sejak awal. Boss dengan ruang tersembunyi baru ditemukan setelah pemain mengalahkan penjaga lokal yang memegang kunci ruang tersebut. Ini adalah gerbang encounter lokal, bukan level/act gate atau gerbang region; setelah kunci didapat, boss dapat ditantang tanpa urutan cerita wajib.

| Tier | Jenis | Contoh | Reward/konsekuensi umum |
|---|---|---|---|
| 1 | World Boss | Ancient Ash Drake di Drakemoor | Reward tinggi, termasuk rancangan SS weapon |
| 2 | Kingdom Boss | Rune Golem di Khazad-Dûm | S weapon dan Fracture Seal Fragment sesuai desain encounter |
| 3 | THE FIVE | The Titan dan empat L-Tier Boss lain | L weapon mengikuti progression dan reward conditions pada Weapon & Loot Design |
| 4 | Draven | Draven Final Form / Void Throne | Penyelesaian cerita atau sequence-break outcome |

Boss tidak otomatis ditampilkan di minimap; pemain menemukan petunjuk melalui eksplorasi. NPC dapat memberi hint. Pertemuan pertama memicu intro. Kekalahan mengembalikan pemain ke waypoint dan boss dapat dicoba kembali. Kemenangan memberikan reward dan memperbarui progression.

**Pemisahan akses dan reward:** region terbuka sejak awal; ruang boss dapat memiliki guardian/key gate lokal. Persyaratan counter weapon atau kondisi khusus mengatur reward/varian tantangan dan tidak mengunci region. Jika boss dikalahkan sebelum syarat reward lengkap, reward tidak boleh hilang permanen; mekanisme klaim ulang/rematch masih perlu ditetapkan.

---

## 10. Fast Travel, Waypoints, dan Mount

### Waypoints
- Setiap region utama direncanakan memiliki sekitar 1–3 waypoint.
- Target awal sekitar 30 waypoint di seluruh Aethermoor.
- Waypoint aktif ketika pemain mendekat dan berinteraksi.
- Waypoint menjadi checkpoint respawn dan tujuan fast travel setelah ditemukan.
- Mengaktifkan waypoint tidak membutuhkan quest atau kunci cerita.

### Fast travel restrictions

Fast travel tidak tersedia saat combat, saat berada di dungeon, atau ketika sedang menjalani encounter cerita tertentu seperti Draven fight. Setelah keluar dari combat/encounter, pemain dapat fast travel dari area yang memenuhi syarat.

### Mount system

| Mount | Region | Fungsi | Ketentuan |
|---|---|---|---|
| Horse | Wandering Plains | +50% movement speed | Dapat diperoleh pada awal Act 1 |
| Dire Wolf | Drakemoor | +70% movement speed dan combat mount | Diperoleh melalui konten Drakemoor |
| Dragon Whelp | Floating Isles | Terbang dan +100% movement speed | Level 30 adalah rekomendasi kemampuan, bukan world-access gate |

Mount dapat dipanggil di luar dungeon. Mount membantu perjalanan, tetapi tidak boleh menjadi kunci tunggal yang menutup akses wajib ke suatu kingdom.

---

## 11. NPC, Manusia Terpilih, dan Companion

### Lima manusia terpilih

| Karakter | Lokasi awal | Pemicu encounter | Dapat dilewati? |
|---|---|---|---|
| MC — The Fractured | Whispering Glade | Spawn | — |
| Aria Velmont | Whispering Glade | Encounter setelah Void Beast | Ya |
| Kaizo Ren | Crossroads | Datangi Crossroads | Ya |
| Seraphina Dusk | Drakemoor | Masuki wilayah Drakemoor | Ya |
| Draven Kross | The Scar / Crossroads | Story trigger atau sequence-break discovery | Ya |

### Enam companion

| Companion | Ras/peran | Lokasi | Recruitment condition | Opsional |
|---|---|---|---|---|
| Lyra | Elf Ranger | Sylvaen'thal | Selesaikan “Missing Hunter” | Ya |
| Grimbor | Dwarf Runesmith | Khazad-Dûm | Selesaikan “First Anvil” | Ya |
| Thalgrim | Half-Dragon Knight | Drakemoor | Menangkan dragon trial | Ya |
| Vespera | Vampire Noble | Nosferatum | Pulihkan stolen artifact | Ya |
| Zukk | Goblin Engineer | Grob'thak | Menangkan scrap fight | Ya |
| Nocturne | Dark Elf Assassin | Umbra-Vale | Selesaikan shadow trial | Ya |

Semua companion opsional. Pemain dapat merekrut keenam kandidat dalam satu playthrough jika menyelesaikan syarat masing-masing. Tidak ada jumlah minimal companion untuk mendapatkan ending. Batas jumlah companion aktif (active party slots) belum ditetapkan; recruitment roster dan active party slot adalah dua aturan berbeda.

---

## 12. Environmental Storytelling

Sumber cerita lingkungan meliputi mayat penjelajah dengan catatan terakhir, tulisan pada batu/reruntuhan/dinding, kerusakan bangunan dan bekas perang, perubahan cuaca dan langit, jejak monster dan patroli, suara gua/hutan/air/retakan, reaksi NPC, serta perubahan lingkungan setelah story trigger khususnya di The Scar.

Pemain yang menjelajah sebelum menerima quest tetap dapat menemukan petunjuk yang nantinya membuat cerita lebih bermakna.

---

## 13. Integrasi dengan Sistem Game

- World state dan perubahan tile harus tersimpan.
- Region/biome menjadi data-driven agar dapat ditambah tanpa menulis ulang world manager.
- Enemy level dan danger rating ditentukan per region/encounter; bukan auto-scaling terhadap level pemain.
- Story trigger menggunakan flags berbasis aksi/penemuan.
- Waypoint, death recovery, mount, dan fast travel membaca world/region state yang sama.
- Boss discovery tidak bergantung pada minimap marker.
- Quest penting tidak boleh soft-lock akibat pemain menemukan lokasi atau mengalahkan boss terlalu dini.
- Reward quest/weapon tetap menggunakan syarat yang terdokumentasi dalam spesifikasi terkait.

---

## 14. Nama Kanonis dan Aturan Sinkronisasi

1. Nama kerajaan Elf adalah **Sylvaen'thal**. “Sylvaen'thas” pada draft awal dianggap typo.
2. Nama kerajaan Dwarf adalah **Khazad-Dûm**.
3. Dragon Peaks adalah subregion eksplorasi dalam wilayah Drakemoor.
4. Deepest Forge/Mine berada di Khazad-Dûm.
5. Vampire Underworld, Graveyard, dan Castle berada dalam wilayah Nosferatum.
6. Elf Forest dan Sacred Grove berada dalam wilayah Sylvaen'thal.
7. Dark Elf area berada dalam wilayah Umbra-Vale.
8. Fracture Zone, The Scar, dan Void Dimension berhubungan dengan The Great Fracture; bukan kerajaan tambahan.
9. Whispering Glade adalah spawn sub-area di Whispering Woods.
10. **Forest of Whispers** menjadi istilah payung opening chapter/vertical slice, sedangkan **Whispering Woods** adalah nama region world map.

---

## 15. Open Decisions untuk Tahap Berikutnya

1. Skala teknis playable Act 1, ukuran tile, batas chunk, dan streaming.
2. Lokasi tepat Ocean/Serpent Zone dan Hidden Library untuk perluasan masa depan.
3. Lokasi guardian/key pada setiap boss Act 1 dan encounter lain yang memerlukan akses ruang khusus.
4. Bobot reward Warden dan sisa quest-specific conditions selain guardian/key, Draven no-hit, dan Honor.
5. Daftar guardian/key fisik yang muncul dalam scope Act 1.
6. Beat sheet dan batas scene/quest playable Act 1.
7. Jumlah active party slot.
8. Kedalaman konten enam kerajaan untuk tahap ekspansi; bukan bagian scope Act 1.
9. Pemilik wilayah Forest of Whispers/Whispering Woods.
10. Bobot Honor per aksi/quest serta pencegahan farming; skor awal 50 sudah disetujui.

Kelas ending sudah mengikuti Honor (0–40 Bad, 41–60 Neutral, 61–100 Good); companion tidak menjadi syarat ending. Region tetap open-world.


## 16. Prinsip Final World Building

1. Semua 20 region dan enam kerajaan dapat dijelajahi sejak awal.
2. Recommended level bukan required level.
3. Tidak ada invisible world gate atau story gate yang menutup jalur geografis utama.
4. Keenam kerajaan diselesaikan dalam jalur cerita utama normal; urutannya fleksibel.
5. Sequence breaking diperbolehkan dan dapat mengubah pacing/hasil cerita.
6. Story trigger mengubah narasi dan kondisi dunia, bukan membuka peta.
7. Kematian membawa konsekuensi tetapi tidak menghapus item dan quest progress.
8. Semua region, NPC, boss, dan reward harus terhubung dengan state dunia yang persisten.
9. Konten baru harus mengikuti nama dan geografi kanonis dalam dokumen ini.

**Dokumen ini menjadi sumber utama world map, region access, danger zones, death/waypoint rules, story triggers, dan world NPC placement untuk Seven Sins: The Fractured Soul.**


## Update kanonis — 2026-12-06

Honor mulai pada 50 dan menentukan Bad (0–40), Neutral (41–60), atau Good (61–100) Ending. Ending tidak mensyaratkan companion. Bobot aksi/quest ditentukan ketika konten Act 1 dirancang dan aksi berulang harus bebas farming.

Model akses boss: guardian lokal menjaga ruang encounter dan membawa kunci fisik. Pemain boleh menemukan serta mengalahkan guardian kapan saja setelah menjelajahi rutenya; tidak ada syarat rank/weapon untuk menantang boss. Draven no-hit pada konfrontasi awal dan Honor 41–60 hanya memengaruhi kelayakan reward Eden's End, bukan akses ruang Warden. Jika Warden menang lebih awal, reward tetap bisa diklaim setelah syarat lengkap atau lewat rematch. Nama kerja guardian Warden adalah Penjaga Ambang Eden.

The Devourer adalah satu karakter. Saran alur yang dipakai untuk draft: pertemuan di katakomba Nosferatum, dibuka setelah lieutenant penjaga ruang dikalahkan dan key diambil. Setelah kalah ia lolos ke The Scar. Rematch di ruang Scar (dengan guardian/key lokal lain) memberi The Paradox, dan bisa dimulai sebelum empat L weapon lain dimiliki. Latar motif yang disarankan: ia memakan Void Essence karena menganggap dirinya sedang menyatukan sisa-sisa kesadaran dunia; pertemuan pertama membuatnya mengenali fragmen yang melekat pada MC dan menjadikan rematch personal. Detail ini adalah draft cerita untuk dikembangkan, bukan lore final terperinci.

Bridge asal-usul MC A ke opening yang direkomendasikan: Great Fracture membuka jalur ke Bumi; lonjakan Fracture menarik MC dan empat manusia lain ke Aethermoor. Fragmen kesadaran melekat pada MC saat lintasan itu terjadi. Dengan demikian, kehidupan MC di Bumi tetap nyata dan kedatangannya bersama empat manusia lain masuk akal. Timing persis Great Fracture dan alasan empat lainnya tertarik ditetapkan dalam Act 1 beat sheet.

