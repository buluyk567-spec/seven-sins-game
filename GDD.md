# SEVEN SINS: The Fractured Soul
## Game Design Document (GDD)

**Dokumen:** GDD  
**Versi:** 0.5 — Approved Weapon Progression & Loot Rules  
**Status:** Draft kerja; menjadi acuan desain untuk prototype  
**Genre:** 2D Pixel-Art Side-Scrolling Sandbox Action RPG  
**Mode utama:** Single-player  
**Platform target awal:** Browser desktop  
**Arah visual:** Dark fantasy pixel art

---

## 1. Visi Game

**Seven Sins: The Fractured Soul** adalah game 2D pixel-art dark fantasy yang menggabungkan kebebasan sandbox ala game mining/building dengan petualangan Action RPG yang memiliki cerita utama, pilihan moral, companion, pertarungan, loot, dan progression.

Pemain menjelajahi Aethermoor, sebuah dunia yang terkoyak oleh bencana kosmik bernama **The Great Fracture**. Protagonis adalah manusia dari Bumi yang jiwanya terbelah menjadi tujuh kepribadian berdasarkan Seven Deadly Sins. Setiap kepribadian menawarkan kekuatan, suara batin, pilihan dialog, dan konsekuensi gameplay yang berbeda.

### Pilar desain

1. **Explore & Shape the World** — pemain bebas menjelajah, menggali, mengumpulkan sumber daya, membangun, dan menemukan rahasia.
2. **Seven Sins, Seven Playstyles** — tujuh kepribadian bukan sekadar skin; masing-masing mengubah skill, pendekatan combat, interaksi, dan pilihan.
3. **Choices Have Consequences** — keputusan memengaruhi hubungan, akses area, quest, moral alignment, dan ending.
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
6. Membuka area, quest, cerita, kemampuan, serta tantangan baru.
7. Membuat keputusan yang mengubah hubungan, sin alignment, dan kondisi dunia.
8. Mengulangi loop dengan akses dan kemampuan yang semakin luas.

---

## 3. Genre dan Struktur Dunia

### Hybrid Sandbox + Action RPG

Game tidak dibatasi sebagai level side-scrolling linear. Dunia terdiri dari wilayah yang saling terhubung dan dapat dieksplorasi dengan kebebasan sandbox.

Fitur sandbox yang direncanakan:
- Dunia berbasis tile/grid.
- Pemain dapat menggali dan menghancurkan blok yang memang ditandai dapat dihancurkan.
- Pemain dapat menempatkan blok, platform, dekorasi, dan komponen bangunan.
- Resource gathering dan crafting.
- Area bawah tanah, gua, jalur rahasia, dan ruang tersembunyi.
- Pembangunan camp atau tempat tinggal.
- Penyimpanan item dan workstation.
- Dunia persisten yang menyimpan perubahan pemain.

Fitur Action RPG yang direncanakan:
- Combat real-time side-scrolling.
- Weapon class, combo, charged attack, skill, dan status effect.
- Boss, mini-boss, dungeon, dan encounter khusus.
- Story quest, side quest, companion quest, serta branching choices.
- Equipment progression dan build berdasarkan senjata serta sin aktif.

### Struktur dunia: authored + procedural

Pendekatan yang dituju adalah **hybrid world generation**:
- Identitas kerajaan, landmark, kota, dungeon utama, karakter penting, dan lokasi cerita dirancang secara authored agar narasi tetap terkontrol.
- Variasi terrain, gua, resource nodes, encounter sampingan, dan sebagian area eksplorasi dapat dibuat secara procedural atau seeded.
- Sistem chunk digunakan agar dunia besar tidak harus dimuat sekaligus.
- Seed dan data world disimpan agar dunia yang sama dapat dimuat kembali.

Batas antara area authored dan procedural akan diputuskan melalui prototype world generation.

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

### Aethermoor

Aethermoor dulunya merupakan dunia fantasi yang indah. Kini dunia tersebut mengalami kerusakan akibat **The Great Fracture**, retakan realitas yang menyebarkan **Void Essence** dan korupsi.

### Enam kerajaan utama

| Kerajaan | Ras utama | Identitas wilayah dan filosofi |
|---|---|---|
| Sylvaen'thal | Elf | Hutan abadi, isolasionis, ahli sihir, dan sangat menjaga tradisi |
| Drakemoor | Half-Dragon | Pegunungan vulkanik, militeristik, dan menjunjung kehormatan |
| Khazad-Dûm | Dwarf | Kerajaan bawah tanah, industri, pertambangan, dan rune engineering |
| Nosferatum | Vampire | Kastil bayangan, aristokrasi, politik, dan perjanjian darah |
| Grob'thak | Goblin | Rawa dan gua, perdagangan, teknologi mesiu, dan rekayasa |
| Umbra-Vale | Dark Elf | Kerajaan tersembunyi, spionase, dan dualisme |

**Catatan konsistensi:** penulisan nama kerajaan dwarf distandarkan menjadi **Khazad-Dûm**. Nama lain yang pernah tertulis sebagai "Khadaz-Dûm" dianggap typo dan tidak digunakan dalam dokumen baru.

### Ras sampingan dan wandering factions

- Orc — klan barbar yang memiliki kode kehormatan.
- Hobbit — komunitas petani damai dan informan.
- Troll — penjaga jembatan dan pemberi teka-teki.
- Dark Elf Rebels — kelompok eksil dengan agenda sendiri.

### Rancangan area awal

Prototype pertama berfokus pada **Forest of Whispers**. Area ini menjadi vertical slice untuk menguji:
- Permukaan hutan.
- Satu jalur gua bawah tanah.
- Satu lokasi settlement atau desa kecil.
- Satu area rahasia.
- Satu mini-boss atau boss awal.
- Sumber daya dasar, chest, lore, dan NPC.

Area kerajaan lain masuk setelah fondasi world system terbukti stabil.

---

## 5. Protagonis dan Seven Sins

### Protagonis — The Fractured

MC adalah manusia biasa dari Bumi yang tiba di Aethermoor bersama empat manusia terpilih lainnya. Jiwanya terbagi menjadi tujuh kepribadian yang mewakili Seven Deadly Sins.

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

### Dua tracker yang berbeda

**Sin Alignment / Sin Dominance**
- Melacak kecenderungan pilihan pemain terhadap masing-masing dosa.
- Digunakan untuk menentukan sin yang dominan dan membuka konsekuensi tertentu.
- Nilai tiap sin disimpan terpisah; tidak hanya satu angka total.

**Moral Compass**
- Melacak kecenderungan moral tindakan pemain pada sumbu baik dan jahat.
- Tidak boleh disamakan dengan Sin Dominance.
- Pilihan yang dilakukan dengan Pride, misalnya, tidak otomatis selalu jahat; konteks tindakan tetap diperhitungkan.

Rumus final, bobot keputusan, ambang batas, dan cara menghindari eksploitasi akan diuji saat sistem choice dibuat.

---

## 6. Cerita Utama dan Karakter Terpilih

### Premis

MC tiba di Aethermoor bersama empat manusia lain. Kelimanya memperoleh anugerah khusus dan pada awalnya diharapkan membantu menyelamatkan dunia. Namun, tujuan mereka tidak sama: ada yang ingin menyelamatkan, membersihkan, mengeksploitasi, atau menaklukkan Aethermoor.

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
- MC bangun sendirian di **Forest of Whispers** dan diserang Void Beast.
- Insiden pertama memperkenalkan ancaman Void serta kemunculan tujuh suara di dalam diri MC.
- MC bertemu Aria dan mempelajari informasi awal tentang The Great Fracture.
- Chapter awal memberi pilihan membantu desa Hobbit atau merampok mereka.
- Enam kandidat companion diperkenalkan selama perjalanan Act 1.
- Forest of Whispers adalah lokasi pembuka. Status politik/geografisnya—misalnya wilayah kerajaan, perbatasan, atau kawasan tersendiri—belum diputuskan.

**ACT 2 — Fractured Alliances**
- **Keputusan pemain: keenam kerajaan utama wajib dikunjungi dalam satu playthrough.** Ini menggantikan rancangan awal yang hanya menyebut kunjungan ke tiga dari enam kerajaan.
- Enam kerajaan yang harus dikunjungi adalah Sylvaen'thal, Drakemoor, Khazad-Dûm, Nosferatum, Grob'thak, dan Umbra-Vale.
- Konfrontasi dengan Draven dan hubungan dengan empat manusia terpilih lainnya berkembang sepanjang Act 2.
- Pemain mulai menentukan pendekatan terhadap The Great Fracture: Restore the Fracture, Seal the Fracture, atau Become the Fracture.
- Plot twist Act 2 tetap menjadi persyaratan cerita: salah satu manusia terpilih ternyata merupakan agen Fracture sejak awal. Identitas karakter dan rangkaian petunjuknya belum ditentukan.
- Urutan kunjungan yang fleksibel, tiga kerajaan fokus aliansi, serta pembagian chapter panjang/ringkas adalah **proposal desain yang menunggu persetujuan pemain**, bukan canon yang sudah dikunci.

**ACT 3 — The Last Sin**
- Pemain menuju Void Throne untuk menghadapi konsekuensi The Great Fracture.
- Final battle atau final choice dipengaruhi alignment, pilihan cerita, hubungan companion, dan hasil perjalanan di enam kerajaan.
- **Reveal utama dari konsep asli:** MC sebenarnya adalah kesadaran asli Aethermoor yang terpecah. Menyelamatkan dunia berkaitan dengan menyatukan kembali kesadaran tersebut.
- Pilihan terakhir menentukan apakah MC memulihkan, menyegel, atau menjadi bagian dari Fracture.



### Tiga ending

Syarat berikut berasal dari prompt konsep asli. Nilai ambang dan prioritas kondisi masih perlu diuji serta diselaraskan.

1. **The Sage's Sacrifice — Good Ending**
   - Syarat konsep: Moral Compass ≥ +60, minimal dua companion berstatus Loyal, dan memilih Restore the Fracture.
   - MC menyatukan tujuh kepribadian menjadi satu dan mengorbankan diri.
   - Aethermoor diselamatkan dan MC dikenang sebagai legenda.
   - Epilog memperlihatkan companion mengenang MC dan dunia pulih perlahan.

2. **The Fractured Tyrant — Evil Ending**
   - Syarat konsep: Moral Compass ≤ -60, atau Pride/Wrath dominan, atau MC bersekutu dengan Draven.
   - MC menyerap kekuatan Fracture dan menjadi dewa/penguasa baru.
   - Tujuh kepribadian memberontak; MC hancur dari dalam lalu bangkit sebagai entitas baru.
   - Epilog awal menyebut companion dapat mati atau dijadikan budak.

3. **The Eternal Balance — True/Neutral Ending**
   - Syarat konsep: Moral Compass antara -20 hingga +20, tujuh sin seimbang, memilih Seal the Fracture, memiliki minimal satu companion, dan memperoleh Item of Balance melalui side quest ras sampingan.
   - MC tidak mengorbankan diri dan hidup abadi sebagai penjaga ambang antara tujuh dosa.
   - Epilog awal menyebut companion menjadi "tujuh penjaga baru".

**Catatan konsistensi:** syarat Evil Ending menggunakan kondisi OR yang berpotensi bertabrakan dengan syarat Good/True Ending. Selain itu, frasa "tujuh penjaga baru" perlu diselaraskan dengan batas maksimal tiga companion yang dapat direkrut. Kedua hal tersebut dicatat untuk persetujuan, bukan diubah sepihak.



## 7. Companion System

Maksimal tiga companion dapat direkrut dalam satu playthrough dari enam kandidat.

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
1. THE WARDEN OF EDEN adalah pengecualian first-L boss. Aksesnya mempertahankan prerequisite sumber: Draven no-hit, Moral Compass ±10, companion survival condition, Song of the Seven 7/7, Troll Riddle Key, dan all Elf treasure.
2. Warden memberikan EDEN'S END secara guaranteed.
3. Setelah EDEN'S END dimiliki, pemain dapat menantang THE TITAN, THE UNMOVED, dan THE NAMELESS dengan counter weapon yang disyaratkan masing-masing.
4. THE DEVOURER menjadi encounter terakhir untuk memperoleh THE PARADOX dan membutuhkan empat L weapon lainnya.
5. Dengan demikian, lima boss THE FIVE memberikan lima L weapon; urutan tiga boss tengah dapat fleksibel sesuai syarat masing-masing.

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
1. Native Canvas atau Phaser.
2. Ukuran dunia, batas chunk, dan aturan world seed.
3. Seberapa banyak terrain yang bisa dihancurkan/ditempatkan.
4. Apakah dunia berbentuk satu world besar atau beberapa region yang terhubung.
5. Detail hunger/survival: prompt asli menyebut HP, MP, dan Hunger Bar; tingkat pengaruhnya terhadap survival loop masih perlu ditentukan.
6. Detail struktur rumah dan syarat NPC tinggal.
7. Jumlah sub-area, quest opsional, dan dungeon tambahan per kingdom.

### Keputusan desain yang memerlukan persetujuan
1. Apakah pemain memilih tiga kerajaan sebagai fokus aliansi mendalam, sementara tiga kerajaan lain tetap wajib dikunjungi dengan chapter lebih ringkas.
2. Apakah urutan kunjungan keenam kerajaan bebas atau mengikuti urutan progression tertentu.
3. Status geografis/politik Forest of Whispers.
4. Prioritas ending jika syarat Good, Evil, atau True terpenuhi secara bersamaan.
5. Bagaimana frasa "tujuh penjaga baru" pada True Ending dijelaskan dengan batas maksimal tiga companion yang dapat direkrut.
6. Bagaimana batas satu senjata rank SS per run diterapkan ketika beberapa kerajaan memiliki rancangan legendary weapon rank SS.
7. Apakah akses upgrade +3/+4 yang mensyaratkan Grimbor harus benar-benar terkunci tanpa merekrutnya, atau membutuhkan jalur alternatif.
8. Di mana Seven Keys (satu per sin) diperoleh, mengingat jumlah kerajaan utama ada enam.
9. Apakah tujuh halaman Diary of the First Fracture memang tersebar di Forest of Whispers ditambah enam kerajaan.
10. Apakah "Sin Meter" pasif, Sin Alignment per dosa, dan Sin Dominance merupakan satu sistem yang sama atau tracker berbeda.
11. Bagaimana prioritas tabel drop rank umum, drop khusus berdasarkan jenis chest, serta rarity roll chest dipisahkan.
12. Status rank item "Sylvan Whisper" (C pada loot Sylvaen'thal, tetapi A pada contoh rank) dan pengecualian rank D untuk boss Void Beast dibanding tabel boss drop umum.
13. Apakah target awal 30+ dialog node, 15+ choice, dan 6 combat encounter adalah batas minimum vertical slice atau target prototype terpisah.

Daftar ini bukan penambahan fitur. Ini adalah catatan konflik, ketidakjelasan, dan keputusan kreatif yang sudah tersirat pada konsep sumber. Tidak ada keputusan baru pada daftar ini yang akan dianggap final sebelum disetujui pemain.

Keputusan teknis/desain dapat ditutup bertahap pada milestone terkait.

## 16. Prinsip Pengembangan

1. Pertahankan visi hybrid sandbox dan narrative Action RPG.
2. Cerita utama dan kebebasan eksplorasi harus saling mendukung.
3. Kembangkan secara bertahap melalui vertical slice.
4. Jangan menambah kuantitas konten sebelum sistem dasarnya stabil.
5. Jangan menghapus ide dari prompt sumber tanpa mencatat alasan dan keputusan.
6. Setiap fitur baru harus mempertimbangkan integrasi dengan sistem yang sudah ada.
7. Milestone dinyatakan selesai berdasarkan acceptance criteria dan pengujian, bukan hanya karena kode berhasil dibuat.

**Dokumen ini adalah baseline desain versi 0.5.** Spesifikasi weapon/loot v3.0 sudah diintegrasikan sebagai referensi konten terbaru; proposal desain dan pertanyaan yang belum disetujui tetap ditandai secara eksplisit.

## Riwayat Revisi

- **v0.2:** Menetapkan keenam kerajaan sebagai destinasi wajib dalam satu playthrough. Usulan tiga kerajaan fokus aliansi serta status Forest of Whispers masih menunggu persetujuan.
- **v0.3:** Audit terhadap prompt asli; memulihkan reveal identitas MC, memperjelas spesifikasi pilihan dialog dan ending sumber, menandai ketidaksesuaian aturan sebagai keputusan yang menunggu persetujuan.
- **v0.4:** Mengintegrasikan WEAPON_LOOT_DESIGN.md versi 3.0 sebagai referensi konten terbaru: 15 SS, 10 SSS, 5 L, THE FIVE, curse, drop table, dan progression.
- **v0.5:** Menetapkan jalur first-L melalui Warden, urutan The Paradox tanpa circular dependency, mapping boss-area yang disetujui, loot roll pipeline tiga lapis, dan guardrails efek senjata ekstrem.
