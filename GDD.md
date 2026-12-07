# SEVEN SINS: The Fractured Soul
## Game Design Document (GDD)

**Dokumen:** GDD  
**Versi:** 0.6 — Aethermoor Unbound World Integration  
**Status:** Draft kerja; menjadi acuan desain untuk prototype  
**Genre:** 2D Pixel-Art Side-Scrolling Sandbox Action RPG  
**Mode utama:** Single-player  
**Platform target awal:** Browser desktop  
**Arah visual:** Dark fantasy pixel art

---

## 1. Visi Game

**Seven Sins: The Fractured Soul** adalah game 2D pixel-art dark fantasy yang menggabungkan kebebasan sandbox ala game mining/building dengan petualangan Action RPG yang memiliki cerita utama, pilihan moral, companion, pertarungan, loot, dan progression.

Pemain menjelajahi Aethermoor, sebuah dunia yang terkoyak oleh bencana kosmik bernama **The Great Fracture**. Protagonis adalah manusia dari Bumi yang menerima fragmen kesadaran Aethermoor; fragmen itu termanifestasi sebagai tujuh suara/Sin dengan kekuatan, pilihan dialog, dan konsekuensi gameplay yang berbeda.

### Pilar desain

1. **Explore & Shape the World** — pemain bebas menjelajah, menggali, mengumpulkan sumber daya, membangun, dan menemukan rahasia.
2. **Seven Sins, Seven Playstyles** — tujuh kepribadian bukan sekadar skin; masing-masing mengubah skill, pendekatan combat, interaksi, dan pilihan.
3. **Choices Have Consequences** — keputusan memengaruhi hubungan, quest, reaksi faksi, reward, moral alignment, dan ending; keputusan tidak mengunci akses geografis ke region utama.
4. **Loot With Identity** — senjata dan item memiliki karakteristik, sinergi, rarity, serta jalur upgrade.
5. **Story and Freedom in Balance** — cerita utama memberi arah, sementara eksplorasi dan aktivitas sampingan memberi kebebasan dan ruang untuk bermain dengan cara sendiri.

---

## 2. Pengalaman Pemain

### Fantasi utama pemain

Pemain diharapkan merasa sebagai petualang yang:
- Menjelajahi dunia fantasi yang luas dan penuh rahasia.
- Membentuk tempat berlindung atau markas sendiri.
- Menggali, mengumpulkan, crafting, dan meningkatkan perlengkapan.
- Memilih kepribadian yang sesuai dengan situasi.
- Mengembangkan hubungan dengan NPC dan companion.
- Menghadapi musuh dan boss dengan build yang berbeda.
- Menentukan nasib Aethermoor melalui tindakan, bukan hanya pilihan dialog terakhir.

### Core gameplay loop

1. Menjelajahi permukaan, gua, dungeon, atau wilayah kerajaan.
2. Menemukan sumber daya, chest, lore, NPC, dan ancaman.
3. Menambang, mengumpulkan, berburu, atau menyelesaikan aktivitas.
4. Kembali ke camp, rumah, settlement, atau workstation.
5. Crafting, memperbaiki, upgrade, menyimpan loot, dan menyiapkan loadout.
6. Menemukan area, rute, quest, cerita, kemampuan, serta tantangan baru; akses geografis tidak menunggu story flag.
7. Membuat keputusan yang mengubah hubungan, sin alignment, dan kondisi dunia.
8. Mengulangi loop dengan akses dan kemampuan yang semakin luas.

---

## 3. Genre dan Struktur Dunia

### Hybrid Open-World Sandbox + Action RPG

Seven Sins menggunakan dunia 2D side-scrolling yang saling terhubung, bukan rangkaian level linear. Pemain bebas menjelajah, menggali, membangun, bertarung, dan menemukan cerita dengan urutan sendiri.

**Aturan open-world utama:**
- Semua 20 region dan keenam kerajaan dapat dicapai sejak awal permainan.
- Tidak ada level gate, story gate, invisible wall, atau kunci wilayah untuk menutup rute utama.
- Recommended level hanya memberi gambaran risiko; musuh memiliki tantangan dunia yang dirancang, bukan otomatis mengikuti level pemain.
- Ruang boss tersembunyi ditemukan dengan mengalahkan guardian lokal dan mengambil kunci; pemain boleh melakukan ini sejak awal tanpa level atau Act gate.
- Story trigger mengubah dialog, event, kondisi lingkungan, dan ending availability, bukan akses peta.
- Guardian/key hanya membuka ruang encounter lokal, bukan region. Reward dapat memiliki syarat terpisah, tetapi tidak boleh hilang permanen jika syarat belum terpenuhi.

### Fitur sandbox
- Dunia berbasis tile/grid dengan perubahan terrain yang persisten.
- Pemain dapat menggali dan menghancurkan blok yang ditandai breakable.
- Pemain dapat menempatkan blok, platform, dekorasi, dan komponen bangunan.
- Resource gathering, crafting, camp, rumah, chest, dan workstation.
- Area bawah tanah, gua, jalur rahasia, underwater cave, dan ruang tersembunyi.
- Dunia terbagi ke region dan chunk agar bagian yang jauh tidak harus diproses bersamaan.

### Fitur Action RPG
- Combat real-time side-scrolling.
- Weapon class, combo, charged attack, skill, status effect, dan sin synergy.
- World boss, kingdom boss, THE FIVE, dan Draven.
- Story quest, side quest, companion quest, serta branching choices.
- Equipment progression dan build berdasarkan senjata serta sin aktif.

### World generation dan struktur region

Pendekatan yang dituju adalah **authored world + procedural variation**:
- Geografi makro, enam kerajaan, landmark, kota, dungeon utama, karakter penting, dan lokasi cerita ditata secara authored.
- Variasi terrain, gua, resource nodes, encounter sampingan, dan sebagian area eksplorasi dapat dibuat secara procedural/seeded.
- Chunk streaming menjaga performa pada world yang luas.
- Seed dan perubahan world disimpan agar world yang sama dapat dimuat kembali.
- Target 20 region dan luas konseptual sekitar 15.000 km² dijelaskan lebih lengkap di [WORLD_BUILDING.md](WORLD_BUILDING.md).

### Perspektif dan kontrol
- Perspektif: 2D side-scrolling.
- Gerak dasar: A/D atau Arrow Keys.
- Lompat: Space.
- Dash: Shift.
- Serang: klik kiri atau tombol yang dapat dikonfigurasi.
- Ganti sin/personality: tombol 1–7 atau hotbar.
- Skill khusus: Q.
- Inventory: I.
- Pause/menu: Esc.

Kontrol harus dapat dikonfigurasi pada tahap polishing.

---

## 4. Dunia dan World Building

### Aethermoor — Aethermoor Unbound

Aethermoor adalah dunia fantasi yang terkoyak oleh **The Great Fracture**, retakan realitas yang menyebarkan **Void Essence** dan korupsi. Pemain memulai di Whispering Glade dalam region Whispering Woods. Dua puluh region dunia terhubung dan dapat dijelajahi sejak awal.

### Enam kerajaan utama

| Kerajaan | Ras utama | Identitas wilayah |
|---|---|---|
| Sylvaen'thal | Elf | Hutan abadi, sihir, tradisi, Sacred Grove |
| Drakemoor | Half-Dragon | Pegunungan vulkanik, klan naga, Dragon Peaks |
| Khazad-Dûm | Dwarf | Pertambangan, kota bawah tanah, rune engineering |
| Nosferatum | Vampire | Kastil, aristokrasi, graveyard, underworld |
| Grob'thak | Goblin | Rawa, gua, perdagangan, teknologi mesiu |
| Umbra-Vale | Dark Elf | Kerajaan tersembunyi, spionase, bayangan |

Enam kerajaan wajib diselesaikan pada jalur cerita utama normal, tetapi seluruhnya bisa dikunjungi sejak spawn dan urutan kunjungannya bebas.

### Nama wilayah dan konsistensi
- Nama kanonis kerajaan Elf adalah **Sylvaen'thal**; “Sylvaen'thas” merupakan typo lama.
- **Dragon Peaks** adalah subregion eksplorasi dalam wilayah Drakemoor.
- Whispering Glade, Mirror Lake, Whispering Falls, Deep Woods, dan Underwater Cave berada di region **Whispering Woods**.
- Forest of Whispers dipakai sebagai istilah payung opening chapter/vertical slice.
- The Scar dan Void Throne adalah bagian dari wilayah Great Fracture, bukan kerajaan baru.

### Ras sampingan dan wandering groups
- Orc — klan barbar dengan kode kehormatan.
- Hobbit — komunitas petani damai dan informan.
- Troll — penjaga jembatan dan pemberi teka-teki.
- Dark Elf Rebels — kelompok eksil dengan agenda sendiri.

### Spawn dan vertical slice

Prototype awal menggunakan **Whispering Glade** sebagai spawn point di tepi Mirror Lake, dalam Whispering Woods. Forest of Whispers tetap menjadi nama payung vertical slice, yang mencakup:
- Whispering Glade dan tepi Mirror Lake.
- Whispering Woods dan Deep Woods.
- Whispering Falls dan waterfall cave.
- Satu jalur Underwater Cave.
- Satu lokasi settlement/desa.
- Satu area rahasia.
- Satu encounter musuh/boss awal.
- Resource, chest, lore, dan NPC.

### Sumber utama world design

Daftar 20 region, recommended level, peta/rute, danger zones, death system, story triggers, boss discovery, fast travel, mount, serta penempatan NPC/companion ditulis terperinci di [WORLD_BUILDING.md](WORLD_BUILDING.md).

---

## 5. Protagonis dan Seven Sins

### Protagonis — The Fractured

MC lahir dan tumbuh sebagai manusia di Bumi. Saat Great Fracture membuka jalur ke Aethermoor, ia tertarik ke dunia itu bersama empat manusia lain; dalam lintasan tersebut, satu fragmen kesadaran Aethermoor melekat pada jiwanya dan memunculkan tujuh suara/Sin. Hidup dan kehendak bebas MC di Bumi tetap nyata.

Sifat inti MC yang sebenarnya adalah **berwibawa dan bijaksana**. Ia berperan sebagai penyeimbang tujuh suara tersebut.

Tujuh kepribadian harus memiliki:
- Warna aura dan identitas visual.
- Suara batin dengan gaya bicara khas.
- Skill aktif atau efek pasif.
- Respons khusus pada situasi tertentu.
- Opsi dialog atau interaksi yang dapat terbuka.
- Dampak terhadap NPC, quest, dan sistem alignment.

### Personality set

| Sin | Aura | Skill | Identitas gameplay |
|---|---|---|---|
| Pride | Emas | Sovereign Roar | Buff serangan, intimidasi, tuntutan, dominasi |
| Greed | Hijau zamrud | Midas Touch | Loot, manipulasi objek, perdagangan gelap |
| Lust | Merah muda | Enthrall | Charm, persuasi, diplomasi, romansa |
| Sloth | Abu-abu | Eternal Rest | Slow, regenerasi pasif, menghindari konflik |
| Wrath | Merah darah | Berserker's Wrath | Damage tinggi, AoE, gaya agresif |
| Envy | Ungu gelap | Mirror Copy | Meniru skill tertentu, sabotase, adaptasi |
| Gluttony | Cokelat/oranye | Devour | Menyerap essence, heal, dan buff |

### Switching dan resource

- Pemain dapat mengganti sin aktif melalui tombol 1–7 atau hotbar.
- Sin aktif menentukan skill dan modifier tertentu.
- Beberapa dialog atau interaksi hanya tersedia saat sin tertentu aktif.
- Pergantian sin harus terasa cepat dan tidak mengganggu kontrol utama.
- Biaya, cooldown, durasi skill, dan batas penggunaan setiap sin belum dikunci; akan ditentukan melalui combat prototype.

### Honor dan Sin Alignment

**Sin Alignment / Sin Dominance**
- Mencatat kecenderungan tindakan/pilihan pemain terhadap masing-masing sin dan menentukan sin dominan.
- Nilai tiap sin disimpan terpisah; Sin Alignment tidak menentukan kelas ending.

**Honor**
- Satu skor moral tindakan pemain dengan rentang 0–100; digunakan untuk menentukan ending.
- Honor dan Sin Alignment adalah sistem berbeda. Honor menggantikan Moral Compass.
- Skor awal Honor adalah **50**. Nilai per aksi/quest dan pencegahan farming ditetapkan saat konten Act 1 dirancang.


## 6. Cerita Utama dan Karakter Terpilih

### Premis

MC tiba di Aethermoor bersama empat manusia lain. Kelimanya memperoleh anugerah khusus dan pada awalnya diharapkan membantu menyelamatkan dunia. Namun, tujuan mereka tidak sama: ada yang ingin menyelamatkan, membersihkan, mengeksploitasi, atau menaklukkan Aethermoor.

**Asal-usul MC (pilihan A):** MC benar-benar lahir dan menjalani hidup di Bumi. Saat lonjakan Great Fracture membuka lintasan ke Aethermoor, fragmen kesadaran dunia melekat pada jiwanya dan menjadi sumber tujuh suara/Sin. MC bukan reinkarnasi ataupun tubuh buatan. Fragmen ini menjelaskan keterhubungannya dengan Aethermoor, tetapi tidak menghapus masa lalu dan kehendak bebasnya. Great Fracture menarik MC ke Aethermoor bersama empat manusia lain; alasan mereka dipilih menjadi benih investigasi Act 1.

### Lima manusia terpilih

| Karakter | Anugerah | Motivasi / karakter awal |
|---|---|---|
| MC — The Fractured | Seven Sins | Berwibawa dan bijak; berusaha menyeimbangkan tujuh kepribadian |
| Aria Velmont | Chrono Sight | Idealis dan ingin menyelamatkan dunia |
| Kaizo Ren | Shadow Step | Oportunis dan memiliki moral abu-abu |
| Seraphina Dusk | Soul Flame | Fanatik; ingin "membersihkan" dunia |
| Draven Kross | Iron Will | Tyrant; ingin menguasai Aethermoor |

### Struktur tiga act

**ACT 1 — Awakening**
- MC bangun di Whispering Glade, di tepi Mirror Lake dalam Whispering Woods.
- Opening encounter memperkenalkan Void Beast dan tujuh suara dalam diri MC.
- Aria dapat ditemui setelah encounter awal; pemain boleh melewati pertemuan tersebut.
- Pemain dapat langsung menjelajah ke semua arah, termasuk ke region berbahaya seperti The Scar.
- Pemain dapat bertemu NPC, menyelesaikan Missing Hunter, menemukan Crossroads, dan menjelajah sebelum mengikuti cerita utama.
- Chapter pembuka memperkenalkan pilihan membantu desa Hobbit atau merampoknya.
- Enam companion dapat ditemukan melalui wilayah dan quest personal masing-masing.

**ACT 2 — Fractured Alliances**
- Keenam kerajaan utama wajib diselesaikan pada jalur cerita utama normal: Sylvaen'thal, Drakemoor, Khazad-Dûm, Nosferatum, Grob'thak, dan Umbra-Vale.
- Semua kerajaan bisa dikunjungi sejak awal; tidak ada urutan kunjungan geografis yang dipaksakan.
- Draven Confrontation dipicu setelah pemain mengunjungi tiga kerajaan mana pun dan kembali ke Crossroads.
- Pemain melanjutkan konflik kerajaan, hubungan companion, dan petunjuk mengenai empat manusia terpilih lainnya.
- Story flags mencatat kunjungan dan penyelesaian konflik setiap kerajaan. Kunjungan awal lebih cepat dari urutan chapter tetap valid.
- Plot twist bahwa salah satu manusia terpilih adalah agen Fracture sejak awal tetap menjadi reveal utama Act 2. Identitas dan rangkaian petunjuk harus dirancang pada narrative design.
- Pemain mulai menentukan pendekatan terhadap The Great Fracture: Restore, Seal, atau Become.

**ACT 3 — The Last Sin**
- Act 3 mengarah ke The Scar dan Void Throne.
- Event formal Draven Final pada jalur normal dipicu setelah tiga anggota THE FIVE dikalahkan.
- The Scar, Void Throne, dan Forgotten Isle dapat dijelajahi lebih awal; event cerita tidak mengunci region.
- Draven dapat ditemukan dan ditantang melalui sequence break.
- Jika Draven dikalahkan sebelum setup cerita normal, permainan dapat melewati sebagian beat naratif dan menghasilkan penyelesaian yang lebih singkat/berbeda. Ini adalah konsekuensi sequence break, bukan soft-lock.
- Jalur campaign penuh menyelesaikan enam kingdom story flags sebelum resolusi penuh Act 3.
- Final battle/final choice dipengaruhi alignment, keputusan cerita, hubungan companion, kondisi kerajaan, dan hasil perjalanan pemain.
- Reveal utama: fragmen yang melekat pada MC adalah bagian dari kesadaran Aethermoor yang retak. Ia bukan seluruh kesadaran dunia dan bukan reinkarnasinya; keputusan akhir MC menentukan bagaimana fragmen itu dipakai untuk menghadapi Great Fracture.



### Tiga ending berdasarkan Honor

Pada resolusi akhir cerita, Honor menentukan satu ending. Tidak ada syarat minimum companion, Sin Dominance, atau pilihan dialog akhir yang dapat menimpa rentang Honor.

| Honor | Ending | Hasil dunia |
|---:|---|---|
| 0–40 | **The Consumed World — Bad Ending** | The Great Fracture meluas, wilayah Aethermoor jatuh pada korupsi, dan peradaban yang tersisa tercerai-berai. |
| 41–60 | **The Scarred World — Neutral Ending** | Fracture berhasil ditahan, tetapi tidak pulih sepenuhnya; kerajaan bertahan dan memulai rekonstruksi di dunia yang masih terluka. |
| 61–100 | **The Healed World — Good Ending** | Fracture dipulihkan, korupsi mereda, dan wilayah serta komunitas Aethermoor mendapat kesempatan untuk pulih. |

Ending menggambarkan keadaan dunia dan orang-orangnya; gelar “tujuh penjaga baru” dan posisi MC sebagai penyelamat/penjaga dihapus. Adegan epilog dapat berbeda berdasarkan pilihan, companion, dan quest, tetapi tidak mengubah kelas ending yang ditetapkan Honor.

Honor dibatasi pada 0–100 dan dimulai dari **50**. Menyelamatkan kota, merawat penduduk terluka, dan membantu desa dapat memberi Honor sebanding dengan dampak dan usaha. Nilai tiap aksi/quest ditentukan bersama detail konten; encounter yang dapat diulang tidak boleh menjadi sumber farming Honor.


## 7. Companion System

Enam companion dapat direkrut dalam satu playthrough jika pemain menyelesaikan syarat personal quest masing-masing. Recruitment bersifat opsional. Jumlah companion yang dapat aktif mengikuti pemain pada satu waktu (active party slots) belum ditetapkan.

| Companion | Ras / Peran | Tema hubungan |
|---|---|---|
| Lyra | Elf Ranger | Kepercayaan, trauma perang, dan kebijaksanaan |
| Grimbor | Dwarf Runesmith | Kesetiaan, gold, crafting, dan ambisi |
| Vespera | Vampire Noble | Kekuasaan, politik, dan Pride |
| Zukk | Goblin Engineer | Eksperimen, kekacauan, dan teknologi |
| Thalgrim | Half-Dragon Knight | Kehormatan, disiplin, dan keadilan |
| Nocturne | Dark Elf Assassin | Rahasia, bayangan, dan moral abu-abu |

Setiap companion direncanakan memiliki:
- Personal quest.
- Combat ability.
- Dialog dan reaksi terhadap pilihan.
- Relationship/disposition state.
- Perk atau kontribusi eksplorasi.
- Potensi loyal, menjauh, atau betrayal berdasarkan kondisi cerita.

Sistem companion harus memberi kontribusi nyata di luar dialog, tetapi tidak boleh membuat pemain wajib merekrut karakter tertentu untuk menyelesaikan cerita utama.

---

## 8. Sandbox, Gathering, Building, dan Crafting

### Block dan terrain

- Dunia menggunakan tile grid; ukuran awal visual direncanakan 32×32 pixel.
- Tile memiliki tipe, durability/hardness, kategori, dan aturan interaksi.
- Hanya blok yang memenuhi aturan dapat dihancurkan atau ditempatkan.
- Peralatan menentukan efisiensi gathering.
- Beberapa material membutuhkan tool tier atau kemampuan tertentu.
- Perubahan dunia harus tersimpan.

### Gathering

Resource awal:
- Kayu dan tanaman.
- Tanah, batu, dan mineral.
- Ore dan coal.
- Material monster.
- Essence dan material korupsi.
- Resource unik per biome/kerajaan.

### Building

- Pemain dapat membangun camp atau rumah.
- Rencana objek awal: platform, dinding, lantai, pintu, peti, workstation, lampu, dan dekorasi.
- Bangunan harus mendukung navigasi dan interaksi dasar.
- Aturan rumah yang valid untuk NPC dapat ditambahkan setelah building prototype.

### Crafting dan workstation

- Resep dikelola sebagai data, bukan ditulis langsung di logika UI.
- Workstation membuka kategori resep tertentu.
- Material dan persyaratan resep dapat berkembang melalui quest, kingdom, dan progression.
- Upgrade equipment harus memiliki biaya, hasil, dan batas yang dapat dibaca pemain.

---

## 9. Combat dan Enemy System

### Combat dasar

- Side-scrolling real-time combat.
- Hit detection dan damage calculation.
- Attack animation, cooldown, knockback, hit stun, dan invulnerability frame bila diperlukan.
- Combo berdasarkan timing input.
- Charged attack dengan menahan input.
- Skill khusus sin dan senjata.
- Status effect seperti burn, poison, bleed, slow, charm, dan corruption.

### Enemy AI

Musuh dirancang dengan state sederhana yang dapat berkembang, misalnya:
- Idle / patrol.
- Detect player.
- Approach / chase.
- Attack.
- Recover / cooldown.
- Stunned / debuffed.
- Defeated.

Setiap keluarga musuh dapat memiliki pola berbeda. Boss membutuhkan telegraph serangan, fase, arena, dan kondisi kemenangan yang jelas.

### THE FIVE dan progression L weapon

L weapon memiliki jalur progression yang tidak boleh circular:
1. Akses ruang Warden hanya memerlukan guardian setempat dikalahkan dan kunci ruang didapatkan. Syarat cerita/reward tidak menghalangi pemain menemukan atau menantang boss.
2. Eden's End adalah reward guaranteed setelah syarat reward yang disepakati terpenuhi. Draven no-hit merujuk pada konfrontasi awal Draven di Crossroads; hasilnya mengaktifkan kelayakan reward, bukan membuka ruang Warden. Jika Warden sudah kalah, reward tetap dapat diklaim kemudian atau melalui rematch.
3. Pemain dapat menantang boss tanpa syarat weapon rank. Pattern, telegraph, arena, dan rencana pemain menjadi inti kemenangan. Senjata rank rendah boleh menghasilkan damage lebih kecil terhadap pertahanan boss Act akhir, tetapi tidak pernah menjadi imunity/damage nol hanya karena rank.
4. The Devourer adalah satu karakter yang ditemui di Nosferatum lalu kembali di The Scar. Ruang encounter masing-masing dibuka oleh guardian/kunci lokal. Rematch dapat dimulai dan dimenangkan sebelum empat L weapon lain terkumpul; kemenangan memberi The Paradox secara guaranteed.
5. Lima boss THE FIVE memberikan lima L weapon; urutan tiga boss tengah dan rematch Devourer fleksibel. Weapon rank memengaruhi efektivitas damage, bukan hak untuk menantang boss.

### Guardrails untuk efek senjata ekstrem

- Instant kill berlaku pada musuh non-boss; boss tetap mengikuti HP dan phase encounter.
- Defense ignore tidak melewati scripted immunity, puzzle barrier, atau phase gate.
- Penghancuran terrain hanya mengenai tile breakable, bukan arena boundary atau objek progression penting.
- Spawn/create object hanya dari katalog yang diizinkan dan tidak dapat membuat quest item, relic, boss, atau NPC penting.
- Time rewind lima detik hanya memulihkan state combat yang tercatat; tidak membatalkan quest, reward, loot ownership, currency, atau world progression.
- Skill lock/remove bersifat debuff sementara, bukan penghapusan kemampuan permanen.
- Efek one-shot pada non-boss tidak otomatis berlaku pada boss; damage boss mengikuti nilai skill dan aturan encounter.

### Weapon categories

Enam kategori senjata:
1. Blade.
2. Blunt.
3. Polearm.
4. Ranged.
5. Magic.
6. Exotic.

### Weapon rank dan roster terbaru

Spesifikasi weapon/loot v3.0 menjadi referensi konten utama:
- 15 senjata rank SS.
- 10 senjata rank SSS.
- 5 senjata rank L.
- Lima L-Tier Boss yang disebut **THE FIVE**.
- Rincian senjata rank E hingga S, daftar efek, sumber reward, drop table, dan progression disimpan di [WEAPON_LOOT_DESIGN.md](WEAPON_LOOT_DESIGN.md).

Rincian rank E, D, C, B, A, dan S mengikuti distribusi pada dokumen weapon v3.0. Nilai stat, chance, cooldown, level boss, serta efek ekstrem seperti instant kill, ignore defense, revive, time rewind, atau penghancuran terrain adalah angka dan konsep rancangan pemain yang masih perlu diuji. Dokumen tidak menganggapnya sudah balanced atau final secara implementasi.

Dokumen lama [prompts/03-weapon-and-loot.md](prompts/03-weapon-and-loot.md) dipertahankan sebagai arsip versi sebelumnya; jika ada perbedaan roster atau rank, spesifikasi v3.0 adalah referensi yang lebih baru.



### Sin synergy

Contoh arah sinergi:
- Wrath: damage lebih tinggi, pertahanan lebih rendah.
- Pride: damage dan critical.
- Greed: loot/currency.
- Envy: adaptasi atau peniruan atribut lawan.
- Sloth: regenerasi dan kontrol tempo.
- Gluttony: lifesteal dan hunger interaction.
- Lust: charm dan evasion.

Efek harus diuji agar tidak ada satu sin yang selalu menjadi pilihan terbaik.

---

## 10. Treasure, Loot, dan Progression

### Referensi detail weapon dan loot

Rincian lengkap 15 senjata SS, 10 SSS, 5 L, lima boss THE FIVE, weapon curse, source reward, drop table, rank distribution, progression path, dan aturan efek ekstrem berada di [WEAPON_LOOT_DESIGN.md](WEAPON_LOOT_DESIGN.md). File tersebut adalah spesifikasi konten weapon/loot versi 3.1.

Dokumen sumber lama [prompts/03-weapon-and-loot.md](prompts/03-weapon-and-loot.md) tetap disimpan sebagai arsip, bukan referensi utama ketika terdapat perbedaan dengan spesifikasi v3.1.

Enam kategori senjata yang digunakan tetap Blade, Blunt, Polearm, Ranged, Magic, dan Exotic. Seluruh angka balancing pada spesifikasi v3.0 berstatus rancangan dan harus diuji sebelum diimplementasikan sebagai nilai final.



### Chest access tiers

1. Common Chest — loot standar.
2. Hidden Chest — tersembunyi di balik objek, puzzle, atau jalur rahasia.
3. Secret Vault — membutuhkan quest, kunci, atau kondisi khusus.
4. Boss Drop — reward dari mini-boss atau boss.
5. Legendary Relic — reward unik dengan tantangan tinggi.

### Loot design

Loot menggunakan tiga lapisan yang telah disepakati:
1. **Loot source:** menentukan sumber reward dan reward pool yang tersedia.
2. **Weapon rank pool:** menggunakan tabel rank khusus berdasarkan chest/source. Tabel khusus menjadi override; jangan melakukan roll tabel global dan tabel khusus secara berurutan untuk satu weapon drop.
3. **Signature/guaranteed reward:** boss atau quest dengan weapon reward khusus memberikan senjata tersebut secara guaranteed ketika syarat terpenuhi.

Aturan detail:
- Common Chest: E 70%, D 25%, C 5%.
- Hidden Chest: D 50%, C 35%, B 15%.
- Boss Drop umum: C 40%, B 40%, A 20%.
- Secret Vault: B 40%, A 40%, S 20%.
- Legendary Chest: A 50%, S 30%, SS 20%.
- Distribusi umum E–S 40/25/18/10/5/1,5% hanya digunakan sebagai fallback jika source tidak memiliki tabel khusus; sisa 0,5% berarti tidak ada weapon drop.
- Chest rarity lama (Common/Uncommon/Rare/Epic/Legendary) digunakan untuk kualitas non-weapon atau bonus loot, bukan sebagai roll kedua untuk menentukan weapon rank.
- Loot table dapat berbeda per area, musuh, chest, dan kondisi dunia.
- Reward bisa berupa weapon, armor, accessory, consumable, currency, crafting material, key item, dan lore.
- Pilihan moral, sin aktif, companion, serta quest dapat membuka atau memengaruhi loot.
- Peluang loot harus dikonfigurasi melalui data agar mudah diseimbangkan.
- Item bernilai cerita tidak boleh hilang permanen akibat random drop yang tidak adil.

### Item categories

- Equipment: weapon, armor, accessory.
- Consumables: potion, food, buff, antidote.
- Currency: Gold Crown, Soul Shard, Void Crystal, Rune Fragment, Memory Echo.
- Lore items: diary, journal, song pages, memory fragments.
- Key items: Kingdom Sigil, Seven Keys, Moon Amulet, dan item quest.

### Progression

Pemain berkembang melalui:
- Discovery area dan biome.
- Quest dan story milestone.
- Weapon/equipment tier.
- Crafting station dan recipe unlock.
- Companion benefits.
- Sin skill mastery.
- Lore collection dan access keys.

Progression tidak boleh bergantung hanya pada grind random. Eksplorasi, skill pemain, quest, dan pengetahuan dunia harus menjadi jalur kemajuan yang bermakna.

---

## 11. Dialog, Choice, dan Relationship

- Dialog disimpan dalam struktur data terpisah.
- Setiap node dapat berisi teks, speaker, portrait/expression, syarat, pilihan, dan efek.
- Pilihan dapat memiliki tag sin, perubahan moral compass, perubahan disposition, quest flags, atau akses area.
- Opsi yang memerlukan sin tertentu ditandai sebagai locked option dengan alasan yang jelas.
- NPC memiliki disposition, dengan rancangan awal Hostile → Neutral → Friendly → Loyal.
- Setiap dialog dirancang memiliki sekitar 2–4 pilihan ketika konteksnya memungkinkan.
- Pilihan dapat menampilkan ikon/tag kepribadian yang relevan; opsi tertentu dapat terkunci jika sin yang disyaratkan tidak aktif.
- Prompt asli menetapkan timer 5 detik untuk momen pilihan krusial. Penggunaan dan frekuensinya perlu diuji agar tidak mengganggu pemain.
- Journal mencatat keputusan penting, quest, lore, dan konsekuensi yang sudah diketahui pemain.

**Prinsip:** pilihan harus memberi konsekuensi yang dapat dirasakan, tetapi tidak semua percakapan perlu mengubah ending.

---

## 12. UI, Visual, dan Audio

### Visual direction

- 2D pixel art side-scrolling.
- Dark fantasy, desaturated palette.
- Aksen warna: ungu, merah darah, hijau hutan, emas tua.
- Tile target awal 32×32 pixel.
- Parallax background berlapis.
- Sprite character, enemy, NPC, weapon, projectile, dan effect.
- Aura karakter berubah mengikuti sin aktif.
- Particle untuk skill, impact, ember, shadow, dan magic.
- Pixel-perfect rendering; hindari blur pada sprite.

### UI

- Main menu.
- HUD: HP, MP, hunger, active sin, dan status.
- Inventory dan equipment.
- Hotbar.
- Crafting.
- Map/journal.
- Dialog/choice panel dengan portrait dan sin indicators.
- Quest/companion status.
- Pause menu, settings, dan save/load screen.

### Audio

- Background music per area/act.
- Ambience lingkungan.
- Footstep dan interaction SFX.
- Weapon swing, hit, block, enemy, skill, dan boss SFX.
- Audio cue untuk perubahan sin dan pilihan penting.

Aset seni dan audio harus memiliki sumber serta lisensi yang jelas. Aset buatan sendiri atau aset yang secara eksplisit mengizinkan penggunaan game lebih diutamakan.

---

## 13. Save, Persistence, dan Technical Direction

### Save system

- Single-player local save.
- Menyimpan world seed dan perubahan terrain.
- Menyimpan posisi pemain, inventory, equipment, stats, sin alignment, moral compass, quest flags, companion state, dan world progress.
- Mendukung beberapa slot save.
- Autosave pada momen aman dan manual save.
- Format data memiliki version number agar bisa dimigrasikan saat struktur berubah.

### Arsitektur modular

Proyek dikembangkan sebagai beberapa file dan modul terpisah, bukan satu file HTML raksasa.

Rancangan awal folder:

```text
seven-sins-game/
├── index.html
├── styles/
│   ├── main.css
│   └── ui/
├── src/
│   ├── core/
│   ├── scenes/
│   ├── input/
│   ├── world/
│   ├── entities/
│   ├── player/
│   ├── sins/
│   ├── combat/
│   ├── items/
│   ├── inventory/
│   ├── crafting/
│   ├── building/
│   ├── dialogue/
│   ├── quests/
│   ├── companions/
│   ├── progression/
│   ├── save/
│   └── ui/
├── data/
│   ├── items/
│   ├── enemies/
│   ├── dialogue/
│   ├── quests/
│   └── world/
├── assets/
│   ├── sprites/
│   ├── tilesets/
│   ├── effects/
│   ├── audio/
│   ├── fonts/
│   └── ui/
└── tests/
```

Struktur final dapat berubah setelah prototype, tetapi pemisahan tanggung jawab harus dipertahankan.

### Prinsip engineering

- Pisahkan game logic, rendering, data, dan UI.
- Data item, enemy, loot, dialog, dan quest tidak ditanam sebagai kondisi panjang di banyak file.
- Modul berkomunikasi melalui interface/event yang jelas.
- Setiap milestone memiliki build yang dapat dijalankan.
- Perubahan besar diuji terhadap fitur yang sudah ada.
- Gunakan Git commit/tag untuk menyimpan milestone stabil.
- Hindari menambahkan dependency tanpa alasan teknis.

### Engine/rendering decision — belum dikunci

Prompt awal menyebut Canvas API. Opsi teknis yang akan diuji:
- Native HTML Canvas dengan JavaScript modules.
- Phaser sebagai framework 2D.

Keputusan final dibuat setelah prototype movement, camera, tile rendering, collision, dan input diuji pada PC target. GDD tidak mengunci engine sebelum pengujian tersebut.

---

## 14. Scope dan Prioritas

### Target vertical slice pertama

Sebelum membuat seluruh kerajaan dan roster, game harus memiliki satu potongan permainan yang terasa utuh:
- Main menu dan masuk ke world.
- Forest of Whispers sebagai area awal.
- Character movement, camera, tile collision.
- Gathering dan block interaction.
- Inventory sederhana.
- Satu senjata melee dan satu ranged atau skill.
- Satu sin yang bisa digunakan dengan benar, sementara struktur mendukung tujuh sin.
- Satu musuh biasa dan satu encounter boss/mini-boss.
- Satu NPC dengan dialog dan pilihan.
- Satu chest dan loot flow.
- Save/load untuk world dan player.

### Non-goals untuk tahap awal

- Multiplayer.
- Online server/backend.
- Seluruh enam kerajaan sekaligus.
- Semua 50+ weapon archetype sejak awal.
- Semua companion dan seluruh quest.
- Semua ending yang sudah terhubung penuh.
- World tanpa batas.
- Sistem modding.

Fitur tersebut dapat dipertimbangkan setelah fondasi dan vertical slice stabil.

---

## 15. Open Decisions / Hal yang Belum Dikunci

### Keputusan teknis dan produksi
1. Native Canvas atau Phaser; D-006 menunggu evaluasi prototype.
2. Ukuran playable Act 1, batas chunk, dan aturan world seed.
3. Seberapa banyak terrain yang bisa dihancurkan/ditempatkan.
4. Detail hunger/survival dan syarat NPC tinggal.
5. Jumlah sub-area, quest, dungeon, encounter, dan dialog yang realistis untuk Act 1.
6. Active companion party slots.
7. Skor awal Honor (usulan 50), bobot per misi/aksi, dan pencegahan farming.

### Keputusan naratif yang memerlukan persetujuan
1. Pilihan asal-usul MC pada DESIGN_REVIEW.md.
2. Beat sheet dan urutan Act 1 serta identitas plot agent Fracture.
3. Penanganan reward/rematch bila Warden dikalahkan sebelum syarat Eden's End lengkap.
4. Daftar guardian/key bagi boss Act 1 dan boss lain yang membutuhkan ruang terkunci.
5. Detail beat dan akses Act 1, termasuk guardian/key yang benar-benar muncul di slice.
6. Titik lokasi mikro Seven Keys dan halaman Diary; fungsi kanonisnya sudah dipisahkan di ITEM_SYSTEM_DESIGN.md.
7. Status geografis/politik Forest of Whispers.
8. Nilai rank Sylvan Whisper dan Fang of Nothing, serta target konten Act 1 yang sudah dicatat di Design Review.
9. Dash masih kontrol uji sementara; putuskan apakah menjadi kemampuan kanonis sebelum tuning input.

Ending kini ditentukan Honor: 0–40 Bad, 41–60 Neutral, 61–100 Good; tidak ada syarat companion, Moral Compass terpisah, atau dominasi Sin.


## 16. Prinsip Pengembangan

1. Pertahankan visi hybrid sandbox dan narrative Action RPG.
2. Cerita utama dan kebebasan eksplorasi harus saling mendukung.
3. Kembangkan secara bertahap melalui vertical slice.
4. Jangan menambah kuantitas konten sebelum sistem dasarnya stabil.
5. Jangan menghapus ide dari prompt sumber tanpa mencatat alasan dan keputusan.
6. Setiap fitur baru harus mempertimbangkan integrasi dengan sistem yang sudah ada.
7. Milestone dinyatakan selesai berdasarkan acceptance criteria dan pengujian, bukan hanya karena kode berhasil dibuat.

**Dokumen ini adalah baseline desain versi 0.6.** Worldbuilding Aethermoor Unbound v1.0 menjadi sumber utama peta, akses region, bahaya, death/waypoint, story trigger, dan penempatan NPC. Spesifikasi weapon/loot v3.1 tetap menjadi sumber utama roster serta progression senjata.

## Riwayat Revisi

- **v0.2:** Menetapkan keenam kerajaan sebagai destinasi wajib dalam satu playthrough. Usulan tiga kerajaan fokus aliansi serta status Forest of Whispers masih menunggu persetujuan.
- **v0.3:** Audit terhadap prompt asli; memulihkan reveal identitas MC, memperjelas spesifikasi pilihan dialog dan ending sumber, menandai ketidaksesuaian aturan sebagai keputusan yang menunggu persetujuan.
- **v0.4:** Mengintegrasikan WEAPON_LOOT_DESIGN.md versi 3.0 sebagai referensi konten terbaru: 15 SS, 10 SSS, 5 L, THE FIVE, curse, drop table, dan progression.
- **v0.5:** Menetapkan jalur first-L melalui Warden, urutan The Paradox tanpa circular dependency, mapping boss-area yang disetujui, loot roll pipeline tiga lapis, dan guardrails efek senjata ekstrem.
- **v0.6:** Mengintegrasikan Aethermoor Unbound: 20 region, enam kerajaan dapat dijelajahi sejak spawn, recommended danger levels, sequence breaking, death/Memory Echo, story triggers, boss discovery, fast travel, mount, dan enam companion opsional.


## Update kanonis — 2026-12-06

Bagian Honor dan ending di atas menggantikan ending lama berbasis Moral Compass, sin dominan, pilihan Restore/Seal, item khusus, dan persyaratan companion. Tabel koleksi Seven Keys, Song of the Seven, dan Diary of the First Fracture berada di ITEM_SYSTEM_DESIGN.md. Asal-usul MC A dipilih: lihat canon di atas dan DECISIONS.md.

