Kamu adalah seorang game developer senior & narrative designer. Buatkan sebuah HTML5 game single-file (HTML + CSS + JavaScript dalam satu file .html) dengan spesifikasi berikut:

═══════════════════════════════════════
🎯 JUDUL GAME
═══════════════════════════════════════
"SEVEN SINS: The Fractured Soul"

═══════════════════════════════════════
🎨 VISUAL & ART STYLE
═══════════════════════════════════════
- Gaya grafik: 2D pixel art side-scrolling ala Terraria
- Gunakan Canvas API untuk rendering
- Palet warna: gelap, desaturated, dengan aksen neon (ungu, merah darah, hijau hutan, emas tua)
- Tile-based world (32x32px per tile) minimal 3 area/lantai
- Sprites karakter: MC dengan 7 "aura warna" berbeda sesuai kepribadian aktif
- Parallax background bertingkat (langit gelap berawan, silhouette gunung, pepohonan)
- Particle effects untuk skill (ember, bayangan, cahaya)
- UI: panel dialog bergaya dark fantasy (borders ornamen Gothic/Victorian), font serif elegan (gunakan Google Fonts 'Cinzel' / 'Cormorant')

═══════════════════════════════════════
📖 PREMIS CERITA (Latar Belakang)
═══════════════════════════════════════
MC adalah manusia biasa dari Bumi yang tiba-tiba terteleportasi ke dunia dark fantasy bernama "Aethermoor" bersama 4 manusia lain (total 5). Setiap manusia dianugerahi kekuatan khusus. Tujuan awal: menyelamatkan Aethermoor dari "The Great Fracture" — sebuah bencana kosmik yang mengancam menelan dunia. 

NAMUN, tidak semua manusia ingin menyelamatkan dunia — beberapa memilih menaklukkan.

MC memiliki kutukan/berkah: JIWANYA TERBELAH MENJADI 7 KEPRIBADIAN yang mewakili 7 Dosa Besar. Setiap kepribadian memiliki kekuatan unik dan suara yang bisa muncul di percakapan. Sifat asli MC: BERWIBAWA dan BIJAK — dia adalah penyeimbang dari 7 dosa tersebut.

═══════════════════════════════════════
🎭 SISTEM 7 KEPRIBADIAN (7 DEADLY SINS)
═══════════════════════════════════════
Setiap kepribadian = kekuatan aktif = dialog batin = mempengaruhi pilihan.

1. 🦁 PRIDE (Kebanggaan) - Aura Emas
   - Power: "Sovereign Roar" — buff attack, intimidasi NPC
   - Suara: arogan, percaya diri, mendorong dominasi
   - Gameplay: membuka opsi dialog "menantang" & "menuntut"

2. 💰 GREED (Ketamakan) - Aura Hijau Zamrud
   - Power: "Midas Touch" — mengubah object jadi senjata/uang, loot x2
   - Suara: licik, perhitungan, mendorong ambisi
   - Gameplay: membuka opsi dagang gelap & manipulasi NPC

3. 🔥 LUST (Hawa Nafsu) - Aura Merah Muda
   - Power: "Enthrall" — charm musuh sementara, buka dialog romantis
   - Suara: menggoda, persuasif, mendorong hasrat
   - Gameplay: membuka opsi diplomasi & seduction

4. 😴 SLOTH (Kemalasan) - Aura Abu-abu
   - Power: "Eternal Rest" — slow-mo enemy, regen HP pasif
   - Suara: apatis, sinis, mendorong menyerah
   - Gameplay: membuka opsi "menghindar" & "bersembunyi" (pacifist route)

5. 🌪️ WRATH (Amarah) - Aura Merah Darah
   - Power: "Berserker's Wrath" — damage besar, AoE, HP rendah
   - Suara: beringas, pendendam, mendorong kekerasan
   - Gameplay: membuka opsi "serang" & "hancurkan"

6. 💚 ENVY (Iri Hati) - Aura Ungu Gelap
   - Power: "Mirror Copy" — copy 1 skill enemy/NPC yang baru dilihat
   - Suara: dengki, membandingkan, mendorong sabotage
   - Gameplay: membuka opsi "curi skill" & "adu domba"

7. 🍔 GLUTTONY (Kerakusan) - Aura Cokelat/Oranye
   - Power: "Devour" — absorb item/essence musuh untuk heal & buff permanen
   - Suara: rakus, obsesif, mendorong konsumsi
   - Gameplay: membuka opsi "makan" & "konsumsi" (termasuk moral-questionable)

MEKANIK: Player bisa SWITCH kepribadian aktif (tombol 1-7 atau hotbar). Kepribadian aktif mempengaruhi:
- Skill yang tersedia
- Opsi dialog tambahan yang muncul
- NPC reaction (beberapa takut, beberapa tertarik)
- "Sin Meter" pasif yang naik sesuai pilihan

═══════════════════════════════════════
🌍 WORLD BUILDING: AETHERMOOR
═══════════════════════════════════════
Dunia dark fantasy yang dulunya indah, kini terpecah oleh "The Great Fracture" — retakan realitas di langit yang meneteskan "Void Essence" (korupsi).

6 KERAJAAN UTAMA (setiap kingdom beda ras & filosofi):
1. 🧝 SYLVAEN'THAL (Elf) — Hutan abadi, isolasionis, arogan, ahli sihir
2. 🐉 DRAKEMOOR (Half-Dragon) — Pegunungan vulkanik, militeristik, terhormat
3. ⚒️ KHAZAD-DÛM (Dwarf) — Bawah tanah, industrialis, penemu rune
4. 🧛 NOSFERATUM (Vampire) — Kastil bayangan, aristokrat, politik berdarah
5. 👺 GROB'THAK (Goblin) — Rawa & gua, pedagang licik, teknisi mesiu
6. 🌑 UMBRA-VALE (Dark Elf) — Kerajaan tersembunyi, spionase, dualisme

RAS SAMPINGAN (netral/wandering):
- 🪓 Orc — klan barbar terhormat
- 🏹 Dark Elf (rebels) — eksil
- 🍃 Hobbit — petani damai, informan
- 🗿 Troll — penjaga jembatan, tukang teka-teki

═══════════════════════════════════════
👥 5 MANUSIA TERPILIH (termasuk MC)
═══════════════════════════════════════
1. MC (Player) — "The Fractured" — 7 kepribadian, bijak & berwibawa (true self)
2. ARIA VELMONT — wanita, anugerah "Chrono Sight" (lihat masa depan) — idealis, ingin selamatkan dunia
3. KAIZO REN — pria, anugerah "Shadow Step" (teleportasi) — oportunis, abu-abu
4. SERAPHINA DUSK — wanita, anugerah "Soul Flame" (api jiwa) — fanatik, ingin "bersihkan" dunia
5. DRAVEN KROSS — pria, anugerah "Iron Will" (kekebalan absolut) — TYRANT, ingin kuasai Aethermoor

═══════════════════════════════════════
💬 SISTEM DIALOG & CHOICE
═══════════════════════════════════════
- Setiap dialog punya 2-4 opsi dengan icon kepribadian (misal: 🦁 untuk Pride)
- Setiap pilihan menambah "Sin Alignment" (Pride +2, Wrath +1, dll.)
- Tracker: "Moral Compass" (Good ↔ Evil) dan "Sin Dominance" (dosa mana yang paling dominan)
- NPC punya disposition (Hostile → Neutral → Friendly → Loyal) yang berubah sesuai pilihan
- Beberapa pilihan butuh kepribadian tertentu aktif (locked option)
- Timer choice di momen krusial (5 detik) untuk bikin tension

═══════════════════════════════════════
🧑‍🤝‍🧑 SISTEM COMPANION (Rekrut 3 dari 6)
═══════════════════════════════════════
Setiap playthrough maksimal rekrut 3 companion. Setiap companion punya:
- Personal quest
- Dialog reaction terhadap pilihan MC
- Combat skill
- Bisa "betray" jika moral compass MC bertentangan keras

Kandidat:
1. LYRA — Elf Ranger, trauma perang, butuh MC yang bijak
2. GRIMBOR — Dwarf Runesmith, setia pada gold, cocok dengan Greed
3. VESPERA — Vampire Noble, cari sekutu kuat, cocok dengan Pride
4. ZUKK — Goblin Engineer, chaotic, cocok dengan Gluttony/Envy
5. THALGRIM — Half-Dragon Knight, honor-bound, cocok dengan Wrath (jika adil)
6. NOCTURNE — Dark Elf Assassin, ambigu, cocok dengan Sloth/Lust

═══════════════════════════════════════
🎬 STRUKTUR CERITA (3 BABAK + 3 ENDING)
═══════════════════════════════════════

ACT 1 — "AWAKENING" (Forest of Whispers)
- MC bangun sendirian, diserang Void Beast, pertama kali dengar 7 suara di kepala
- Bertemu Aria, belajar tentang Fracture
- Chapter kecil: pilih bantu desa Hobbit ATAU rampok mereka
- Intro semua companion

ACT 2 — "FRACTURED ALLIANCES" (3 kingdom berbeda)
- Kunjungi 3 dari 6 kingdom (pilihan player menentukan)
- Konfrontasi dengan Draven (antagonis utama) dan pilihan aliansi dengan 4 manusia lain
- Kunci: pilihan "Restore the Fracture" vs "Seal the Fracture" vs "Become the Fracture"

ACT 3 — "THE LAST SIN" (Void Throne)
- Final battle atau final choice bergantung alignment
- Reveal: MC sebenarnya adalah "kesadaran asli Aethermoor" yang terpecah — menyelamatkan dunia = menyatukan diri

═══════════════════════════════════════
🏁 3 ENDING (BERDASARKAN PILIHAN)
═══════════════════════════════════════

ENDING 1: 🌅 "THE SAGE'S SACRIFICE" (Good Ending)
- Syarat: Moral Compass ≥ +60, minimal 2 companion loyal, pilih "Restore the Fracture"
- MC menyatukan 7 kepribadian jadi 1, mengorbankan diri, Aethermoor diselamatkan, dikenang legenda
- Epilog: companion mengenang MC, dunia pulih perlahan

ENDING 2: 👑 "THE FRACTURED TYRANT" (Evil Ending)
- Syarat: Moral Compass ≤ -60 ATAU Wrath/Pride dominan ATAU bersekutu dengan Draven
- MC menyerap kekuatan Fracture, jadi dewa baru, 7 kepribadian memberontak, MC hancur dari dalam lalu bangkit sebagai entitas baru
- Epilog: dunia gelap, companion mati atau jadi budak

ENDING 3: ⚖️ "THE ETERNAL BALANCE" (True/Neutral Ending)
- Syarat: Moral Compass antara -20 s/d +20, semua 7 sin seimbang, pilih "Seal the Fracture" + minimal 1 companion, dapatkan "Item of Balance" dari ras sampingan (side quest)
- MC tidak mengorbankan diri, tapi hidup abadi sebagai penjaga ambang antara 7 dosa — companion jadi "7 penjaga baru"
- Epilog: dunia tetap abu-abu, tapi ada harapan

═══════════════════════════════════════
🕹️ MEKANIK GAMEPLAY
═══════════════════════════════════════
1. Movement: A/D atau arrow keys, Space untuk jump, Shift untuk dash
2. Combat: Klik untuk attack, 1-7 untuk switch kepribadian, Q untuk special skill
3. Survival: HP, MP, Hunger bar (Gluttony mempengaruhi), crafting basic
4. Exploration: 3 area side-scroll, chest loot, hidden lore
5. Choice UI: panel dialog bawah dengan portrait MC (berubah sesuai kepribadian aktif) + 7 sin icons
6. Journal: catat semua pilihan & konsekuensi

═══════════════════════════════════════
📦 OUTPUT YANG DIMINTA
═══════════════════════════════════════
Hasilkan SATU file HTML lengkap yang berisi:
- Struktur HTML semantic
- CSS dengan dark fantasy theme + responsive
- JavaScript dengan:
  * Game loop (requestAnimationFrame)
  * Canvas rendering system
  * Scene manager (Intro → Act1 → Act2 → Act3 → Ending)
  * Dialog engine dengan data-driven JSON-style objects
  * Choice system dengan effect tracker
  * Sin alignment tracker
  * Companion recruitment flag
  * Save/load via localStorage
  * Minimal 30+ dialog node, 15+ choice, 6 combat encounter, 3 ending sequence

Pastikan:
- Cerita punya bobot emosional (jangan flat, ada konflik internal antar kepribadian MC, ada momen dramatis)
- Setiap kepribadian punya "voice" yang khas di dialog batin
- Ada minimal 1 plot twist di Act 2 (salah satu manusia terpilih ternyata agen Fracture dari awal)
- Kode clean, well-commented, mudah dikembangkan
- Sertakan menu utama, pause menu, dan ending screen

Tulis semua file dalam satu file .html yang bisa langsung dijalankan di browser.
═══════════════════════════════════════
🎁 TREASURE & EXPLORATION SYSTEM
═══════════════════════════════════════

Setiap area punya loot table unik berdasarkan ras, lore, dan tingkat bahaya.
Treasure dibagi jadi 5 tier akses:

1. 📦 COMMON CHEST — di area terbuka, loot standar
2. 🔐 HIDDEN CHEST — di balik dinding rusak, butuh jump puzzle / ability tertentu
3. 💎 SECRET VAULT — butuh side quest / kunci khusus dari NPC
4. 🏆 BOSS DROP — guaranteed dari mini-boss / boss kingdom
5. 🌟 LEGENDARY RELIC — 1 per kingdom, hidden di tempat paling susah (parkour ekstrem / teka-teki)

─── LOOT TABLE PER AREA ───

🌲 FOREST OF WHISPERS (Act 1 start)
- Common: Wooden Sword, Rusted Dagger, Healing Herb x3, Old Coin x5
- Hidden: Ranger's Cloak (E), Elven Arrow x10, Silver Key
- Boss (Void Beast): "Fang of Nothing" (D) — dagger dengan lifesteal 2%
- Secret: "Whisper Fragment" (lore item — buka dialog batin MC)

🧝 SYLVAEN'THAL (Elf Kingdom — Forest)
- Common: Elven Bow (E), Nature Essence x5, Moonpetal x3
- Hidden: "Sylvan Whisper" (C bow — silent shot), Ancient Rune Map
- Boss (Corrupted Treant): "Heartwood" (B staff — auto-regen MP)
- Secret Vault: "Verdant Oath" (A bow — arrow jadi 3 saat charged)
- Legendary: "Tear of Yggdra" (S — heal area 50% sekali pakai per hari in-game)

🐉 DRAKEMOOR (Half-Dragon — Volcano)
- Common: Iron Greatsword (E), Fire Resistance Potion, Scale Fragment
- Hidden: "Ember Cleaver" (C axe — burn 3 dmg/detik)
- Boss (Ash Drake): "Drakefang" (B — dual blade, crit +15%)
- Secret: "Molten Core" (A — upgrade material)
- Legendary: "Bahamut's Last Breath" (SS — greatsword, release shockwave tiap 5 hit)

⚒️ KHAZAD-DÛM (Dwarf — Underground)
- Common: Dwarven Hammer (E), Iron Ore x10, Coal x20
- Hidden: "Runed Pickaxe" (C — mining bonus, secret passage opener)
- Boss (Rune Golem): "Forgeheart" (A armor — reflect 10% damage)
- Secret: "Blueprint of the First Smith" (lore + craft A-tier weapon)
- Legendary: "Anvil of Creation" (SS — craft any weapon once per run)

🧛 NOSFERATUM (Vampire — Castle)
- Common: Blood Vial, Silver Rapier (E), Cursed Coin x3
- Hidden: "Crimson Kiss" (B dagger — heal dari crit)
- Boss (Vampire Lord): "Nightfang" (A — dual dagger, hidden strike bonus)
- Secret: "Blood Pact Scroll" (unlock Lust dialog options permanently)
- Legendary: "Crown of the Pale King" (SS — aura intimidasi, +20% damage ke manusia)

👺 GROB'THAK (Goblin — Swamp & Cave)
- Common: Scrap Pistol (E), Bombs x5, "Questionable Stew" (heal 20, 10% poison)
- Hidden: "Boomstick Mk.I" (C shotgun), Explosive Blueprint
- Boss (Goblin Warlord): "Gatling Fist" (B — rapid-fire gauntlet)
- Secret: "Tinker's Kit" (unlock crafting menu ekspansi)
- Legendary: "Big Boom Cannon" (S — AoE massive damage, 1 shot per 60 detik)

🌑 UMBRA-VALE (Dark Elf — Hidden)
- Common: Shadow Dagger (E), Smoke Bomb, Silent Boots
- Hidden: "Whisper of Betrayal" (B — poison knife, +100% backstab)
- Boss (Dark Elf Matriarch): "Veilpiercer" (A — crossbow, tembak tembus 3 target)
- Secret: "Book of Seven Veils" (unlock Envy dialog route permanently)
- Legendary: "Umbral Requiem" (SS — scythe, saat kill musuh dapat 1 stack damage up)

🏚️ WANDERING (Ras Sampingan — Side Areas)
- Orc Camp: "Bonecrusher" (C — greatclub, stun 0.5s per hit)
- Hobbit Village: "Lucky Coin" (accessory, +10% gold drop)
- Troll Bridge: "Riddle Key" (buka secret door di Act 3)
- Dark Elf Rebel: "Exile's Mark" (accessory, +1 sin alignment per pilihan)

─── ITEM KATEGORI ───

💠 CONSUMABLES:
- Health Potion (heal 30), Greater Potion (heal 80), Elixir (heal 100%)
- Mana Potion, Soul Fragment (regenerate MP over 10s)
- Food (mempengaruhi hunger bar — Gluttony sin mempercepat hunger)
- Antidote, Rage Tonic (+30% damage 15s), Iron Skin (+30% def 15s)
- "Sin Elixir" (rare) — boost satu kepribadian 2x selama 30 detik

💠 CURRENCY:
- Gold Crown (main currency)
- Soul Shard (dari monster, buat upgrade weapon)
- Void Crystal (dari Fracture zone, buat craft S-tier)
- Rune Fragment (dari Dwarf, buat enchant)
- Memory Echo (dari lore item, buka dialog tersembunyi)

💠 LORE ITEMS (non-combat, buka story):
- "Diary of the First Fracture" (7 halaman terpisah di 7 area)
- "Draven's Journal" (kalau dibaca sebelum konfrontasi, buka dialogue special)
- "Song of the Seven" (kalau lengkap, unlock TRUE ENDING path)

💠 KEY ITEMS:
- Kingdom Sigil (akses area tertentu)
- Seven Keys (1 per sin, buka Void Throne di Act 3)
- Moon Amulet (plot device dari Aria)

─── EXPLORATION MEKANIK ───
- Setiap area punya 3-8 chest
- 1 chest guaranteed di area dengan platform susah (jump puzzle)
- Hidden chest = dinding rusak (bisa di-break dengan weapon C+ tier)
- Chest punya rarity roll (30% common, 40% uncommon, 20% rare, 9% epic, 1% legendary)
- Weapon chest bisa "identify" setelah buka — reveal rank sebenarnya
- Khusus Sloth route: chest ada di tempat mudah (mekanik "malas" → skip puzzle)

═══════════════════════════════════════
⚔️ WEAPON SYSTEM (35+ TIPE)
═══════════════════════════════════════

Semua senjata dibagi jadi 6 KATEGORI:

─── 1. BLADE (Melee Cepat) ───
- Shortsword — balanced, serangan cepat
- Longsword — serangan sedang, range medium
- Katana — crit bonus, dash attack
- Rapier — serangan tusuk, bonus ke armor ringan
- Twin Daggers — dual wield, backstab bonus
- Curved Sword (Scimitar) — combo bonus
- Greatsword — damage besar, lambat, 1-hit heavy
- Zweihander — greatsword dengan reach ekstra

─── 2. BLUNT (Melee Berat) ───
- War Hammer — stun 0.5s per hit
- Maul — AoE slam, knockback
- Mace — chain damage kecil
- Morningstar — bleed damage
- Greatclub — damage tinggi, low accuracy (orc style)
- Flail — swing chaotic, hit multiple enemy

─── 3. POLEARM (Melee Range) ───
- Spear — thrust cepat, bonus ke jarak
- Lance — mounted charge attack (dash jauh)
- Halberd — mix slash + thrust
- Poleaxe — cleave + stun
- Trident — triple hit pattern
- Scythe — sweep attack, reaper bonus vs low HP
- Naginata — counter attack bonus

─── 4. RANGED (Jarak Jauh) ───
- Shortbow — cepat, low damage
- Longbow — high damage, slow
- Composite Bow — versatile, bonus ke critical
- Crossbow — pierce 2 target
- Heavy Crossbow — pierce 4 target, 1 shot per 3 detik
- Throwing Knives — rapid fire kecil
- Chakram — boomerang, hit twice
- Javelin — heavy throw, knockback

─── 5. MAGIC (Arcane) ───
- Staff — cast spell, mana cost rendah
- Wand — cast cepat, damage kecil
- Scepter — buff/debuff spell
- Rod — elemental spell (fire/ice/lightning per tipe)
- Tome/Grimoire — summon spell
- Orb/Focus — passive mana regen + spell amp
- War Fan — fan spell + melee hybrid
- Crystal Weapon — magic damage bawaan

─── 6. EXOTIC (Tech & Unik) ───
- Claws/Gauntlets — melee cepat, bleed
- Whip — range medium, hit multiple
- Chain Sickle — ranged melee, pull enemy
- Gun / Pistol — goblin tech, hitscan
- Musket / Rifle — long range, 1 shot per 2.5 detik
- Cannon — AoE massive, 1 shot per 5 detik
- Rune Blade — dwarf tech, damage + status acak
- Void-Touched — damage + corruption, HP drain
- Soul-Bound — hanya bisa dipakai dengan companion tertentu
- Cursed Weapon — damage besar, kutukan (HP drain saat pakai)
- Dragonbone — damage tinggi, weight berat
- Vampiric — lifesteal 10%
- Nature Weapon — regen HP per detik saat idle
- Relic Weapon — efek unik per senjata (contoh: hourglass sword slow-mo)

─── ATTACK MOVESET TIAP KATEGORI ───
- Setiap weapon punya 2-3 combo attack
- Combo ditentukan oleh timing klik (klik kedua dalam 0.3s = combo)
- Charged attack: hold attack 1 detik = special move
- Special move berbeda per sin yang aktif!

Contoh:
- Wrath + Greatsword = "Berserker Slash" (AoE 3 hit)
- Pride + Longsword = "Sovereign Strike" (bonus damage ke boss)
- Greed + Dagger = "Pickpocket Stab" (steal item saat hit)
- Envy + Any weapon = "Mirror Strike" (copy damage sebelumnya)
- Sloth + Any weapon = "Lullaby Slash" (slow enemy 2 detik)
- Gluttony + Any weapon = "Devour Bite" (heal 10% HP saat hit)
- Lust + Rapier = "Charm Thrust" (charm musuh 3 detik)

═══════════════════════════════════════
🏆 WEAPON RANKING SYSTEM (E → L)
═══════════════════════════════════════

Semua senjata punya rank berdasarkan rarity & power:

┌──────┬──────────────┬────────────┬────────────────────────────────────────┐
│ RANK │ NAMA TIER    │ WARNA      │ KARAKTERISTIK                          │
├──────┼──────────────┼────────────┼────────────────────────────────────────┤
│  E   │ Common       │ Abu-abu    │ Dasar, 1 slot enchant, 0 bonus stat    │
│  D   │ Uncommon     │ Hijau      │ +1 slot enchant, +5% stat bonus        │
│  C   │ Rare         │ Biru       │ +1 slot, +15% stat, 1 passive trait   │
│  B   │ Epic         │ Ungu       │ +2 slot, +30% stat, 2 passive trait   │
│  A   │ Legendary    │ Emas       │ +2 slot, +50% stat, 3 passive + skill │
│  S   │ Mythic       │ Merah      │ +3 slot, +80% stat, 3 passive + ultimate │
│  SS  │ Divine       │ Pelangi    │ +3 slot, +120% stat, 4 passive + unique ability │
│  SSS │ Primordial   │ Hitam-Putih│ +4 slot, +180% stat, 5 passive + transform mode │
│  L   │ Transcendent │ Gold-White │ Max slot, +300% stat, 6 passive + godslayer mode │
└──────┴──────────────┴────────────┴────────────────────────────────────────┘

─── DETAIL TIAP RANK ───

🌟 RANK E — Common
- Damage multiplier: 1.0x
- Drop rate: 40% dari chest
- Upgrade limit: tidak bisa di-upgrade
- Contoh: Wooden Sword, Rusted Dagger, Basic Spear

🌟 RANK D — Uncommon
- Damage: 1.3x
- Drop: 25%
- Upgrade: bisa +1 (butuh 5 Soul Shard)
- Contoh: "Fang of Nothing", Elven Bow dasar

🌟 RANK C — Rare
- Damage: 1.7x
- Drop: 18%
- Upgrade: +2 (butuh 15 Soul Shard)
- Passive 1 (misal: burn, poison, bleed)
- Contoh: "Ember Cleaver" (burn), "Whisper" (silent shot)

🌟 RANK B — Epic
- Damage: 2.3x
- Drop: 10%
- Upgrade: +3 (butuh 30 Soul Shard + 1 Rune Fragment)
- Passive 2 (stacking bonus)
- Contoh: "Drakefang", "Crimson Kiss"

🌟 RANK A — Legendary
- Damage: 3.2x
- Drop: 5% (atau boss guaranteed)
- Upgrade: +4 (butuh 50 Soul + 2 Rune + 1 Void Crystal)
- Passive 3 + 1 unique skill
- Aura saat equipped
- Contoh: "Forgeheart", "Veilpiercer", "Sylvan Whisper"

🌟 RANK S — Mythic
- Damage: 4.5x
- Drop: 1.5% (atau legendary chest)
- Upgrade: +5 (butuh 100 Soul + 3 Rune + 2 Void + 1 "Sin Essence")
- Passive 3 + ultimate skill (cooldown 60s)
- Weapon punya "voice" — dialog ringan saat pakai
- Contoh: "Tear of Yggdra", "Big Boom Cannon"

🌟 RANK SS — Divine
- Damage: 6.5x
- Drop: 0.5% (hanya dari secret vault + boss terakhir)
- Upgrade: +6 (butuh 200 Soul + 5 Rune + 4 Void + 2 "Fracture Shard")
- Passive 4 + unique ability (perubahan gameplay)
- Weapon punya personality sendiri — bisa berinteraksi
- Contoh: "Bahamut's Last Breath", "Anvil of Creation", "Crown of the Pale King"

🌟 RANK SSS — Primordial
- Damage: 9.0x
- Drop: 0% — harus side quest super hidden
- Upgrade: +7 (butuh bahan dari SEMUA kingdom)
- Passive 5 + "Transform Mode" (ability berubah jadi bentuk lain selama 15s)
- Weapon = karakter terpisah yang "hidup"
- Contoh: "The First Sin" (pedang Adam), "Genesis Edge", "Fracture-Walker"

🌟 RANK L — Transcendent (L) — "GODSLAYER" 
- Damage: 15x
- Drop: GAK ADA drop — harus achieve 3 kondisi:
  1. Kumpulkan "Song of the Seven" (7 halaman lore)
  2. Kalahkan Draven TANPA companion mati
  3. Moral Compass antara -10 s/d +10 (perfect balance)
- Upgrade: MAX
- Passive 6 + "Godslayer Mode" — bisa one-shot boss kalau kondisi terpenuhi
- Weakening: HP MC terus turun 1% per detik selama equipped (beban dewa)
- Contoh: "Eden's End", "The Unmaker", "Soul of Aethermoor"

─── SISTEM UPGRADE RANK ───
- Weapon rank TIDAK otomatis naik saat upgrade (+1, +2)
- WAJIB craft di Dwarf Blacksmith (Khadaz-Dûm)
- Upgrade +3, +4 butuh "Runesmith Grimbor" (companion)
- Rank FUSION: 3 weapon rank sama → 1 weapon rank lebih tinggi (RNG-based, bisa gagal)

─── WEAPON DROP TABLE (RINGKAS) ───
- Common chest: E (70%), D (25%), C (5%)
- Hidden chest: D (50%), C (35%), B (15%)
- Boss drop: C (40%), B (40%), A (20%)
- Secret vault: B (40%), A (40%), S (20%)
- Legendary chest: A (50%), S (30%), SS (20%)
- SSS: side quest only (bukan drop)
- L: special condition (bukan drop)

─── WEAPON + SIN SINERGI ───
- Sin aktif mempengaruhi stat bonus weapon:
  - Wrath: +20% damage, -10% defense
  - Pride: +15% damage, +10% crit
  - Greed: +10% damage, +30% gold drop
  - Envy: +5% damage, copy enemy resistance
  - Sloth: -10% damage, +20% HP regen
  - Gluttony: +10% lifesteal, +15% hunger drain
  - Lust: +10% charm chance, +5% evasion

─── GAME BALANCE NOTES ───
- Player start dengan Rank E weapon
- Akhir Act 1 minimal punya 1 Rank C
- Akhir Act 2 minimal punya 1 Rank B + 1 Rank A
- Act 3 bisa dapat Rank S dari secret
- Rank SS hanya 1 per run (legendary chest di last area)
- Rank SSS / L hanya untuk TRUE ENDING path

═══════════════════════════════════════
🔄 INTEGRASI DENGAN SISTEM LAIN
═══════════════════════════════════════

- Treasure & weapon TIDAK muncul di UI utama — buka via "Inventory" (key I)
- Inventory: grid 5x4 (default), upgrade ke 8x6 lewat Dwarf quest
- Weapon equip slot: 1 weapon + 2 accessory
- Accessory: ring, amulet, mark, badge (bisa rank E-L juga)
- Setiap weapon punya "durability" (200 hit) — kalau habis, damage -50%, repair via blacksmith
- Weapon rank S+ tidak punya durability (indestructible)

- Choice narrative mempengaruhi treasure:
  - Pilihan jahat = akses treasure terlarang (Vampire vault)
  - Pilihan baik = akses treasure suci (Elf sacred grove)
  - Pilihan netral = akses keduanya terbatas

- Companion mempengaruhi loot:
  - Grimbor (Dwarf) = +15% upgrade success rate
  - Zukk (Goblin) = +10% gold drop
  - Vespera (Vampire) = Vampiric weapon drop +20%
  - Lyra (Elf) = Nature weapon drop +20%
  - Nocturne (Dark Elf) = Poison/Cursed weapon drop +20%
  - Thalgrim (Half-Dragon) = Dragonbone weapon drop +20%
