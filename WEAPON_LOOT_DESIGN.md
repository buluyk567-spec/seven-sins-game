# SEVEN SINS: The Fractured Soul
## Weapon & Loot Design Specification

**Versi desain:** 3.1 — Progression & Balance Rules Approved  
**Sumber:** Konsep senjata dan loot yang diberikan pemain pada percakapan ini.  
**Status:** Spesifikasi konten terbaru; aturan progression P1–P5 sudah disetujui. Angka damage, cooldown, drop rate, level boss, dan tuning tetap perlu playtest.  
**Arsitektur:** Data senjata/loot akan diimplementasikan secara modular; dokumen ini bukan instruksi untuk membuat satu file HTML.
**World integration:** Lokasi boss mengikuti [WORLD_BUILDING.md](WORLD_BUILDING.md). Boss dapat ditemukan/didekati sejak awal; reward conditions tidak menjadi geographic access gate.

> **Catatan sinkronisasi:** Struktur campaign yang sudah disepakati mengharuskan pemain mengunjungi keenam kerajaan dalam satu playthrough. Karena itu, label progression Act 2 yang pada catatan sumber tertulis "3 kingdoms" diselaraskan menjadi "all 6 kingdoms". Rincian reward dan angka lain dipertahankan sesuai konsep yang diberikan.

> **Status balancing:** Semua angka dan efek di bawah ini adalah rancangan desain dari pemain. Dokumen ini mencatatnya, bukan menyatakan bahwa semuanya sudah seimbang atau sudah diimplementasikan.

---

═══════════════════════════════════════
⚔️ WEAPON SYSTEM v3.0 — EXPANDED SS/SSS/L
═══════════════════════════════════════

DISTRIBUSI RANK (updated):
- E: 40% drop, ~15 senjata
- D: 25%, ~12 senjata
- C: 18%, ~12 senjata
- B: 10%, ~10 senjata
- A: 5%, ~8 senjata
- S: 1.5%, ~8 senjata
- SS: 15 senjata (dari boss/locked secret)
- SSS: 10 senjata (dari side quest chain)
- L: 5 senjata (dari 5 L-Tier Bosses)

═══════════════════════════════════════
📊 BAGIAN 1 — SS WEAPONS (15 TOTAL)
═══════════════════════════════════════

─── BLADE (3) ───

1. THE FIRST BLADE (Ancient Longsword)
   DMG: 70 | +30% dmg to humans
   Passive: Genesis Strike — 5-hit combo, ignore armor (30s CD)
   Unique: Weapon punya voice, kasih lore saat wield
   Source: Void Mirror of Draven (optional Act 2)
   Boss Lvl: 45 | Reward: guaranteed

2. BAHAMUT'S LAST BREATH (Greatsword)
   DMG: 65 | Each 5th hit releases shockwave (AoE 50)
   Active: Sky Fall — jump + slam, 200 dmg AoE (60s CD)
   Source: Ancient Ash Drake (super-boss Drakemoor volcano)
   Boss Lvl: 48 | Reward: guaranteed

3. EDEN'S SCAR (Crystal Blade)
   DMG: 68 | HP regen 2%/s
   Active: Purge — dispel all debuffs + heal 30% HP (45s CD)
   Unique: Auto-revive once per day (in-game)
   Source: Corrupted Treant Prime (Elf Forest, butuh 3 treasure kingdom lain)
   Boss Lvl: 50 | Reward: guaranteed

─── BLUNT (2) ───

4. WORLDBREAKER (Warhammer)
   DMG: 75 | Every hit creates shockwave (AoE 30)
   Active: Shatter — destroy enemy armor (boss: -1 phase) (40s CD)
   Transform: Titan Mode — 2x size, 3x dmg (20s)
   Source: Anvil Prime (super-boss Dwarf deepest mine)
   Boss Lvl: 52 | Reward: guaranteed

5. HAMMER OF JUDGEMENT (Warhammer)
   DMG: 72 | +50% dmg vs undead/demon
   Active: Divine Smite — holy AoE 150 dmg (45s CD)
   Unique: Kill undead → +1 permanent max HP (max +100)
   Source: Fallen Paladin (optional boss Vampire graveyard)
   Boss Lvl: 47 | Reward: guaranteed

─── POLEARM (2) ───

6. LONGINUS (Spear)
   DMG: 68 | Reach +100%, pierce anything (incl. walls)
   Active: Gae Bolg — throw spear, hit any target in line (30s CD)
   Unique: Damage ignores ALL defense
   Source: The Pierced One (optional boss, hidden Fracture zone)
   Boss Lvl: 53 | Reward: guaranteed

7. SOUL REAPER PRIME (Scythe)
   DMG: 70 | Sweep attack — hit all in 180° arc
   Active: Harvest — kill any enemy <20% HP instantly (60s CD)
   Unique: On kill, +1 Soul stack (max 10). Each stack +3% dmg
   Source: Reaper of the Void (optional boss, Act 3)
   Boss Lvl: 51 | Reward: guaranteed

─── RANGED (3) ───

8. STARFALL BOW (Longbow)
   DMG: 60 | Arrows become meteors (AoE 40)
   Active: Meteor Rain — 10 arrows in area (45s CD)
   Unique: Arrows auto-home
   Source: Fallen Star (optional boss, Dragon Peaks)
   Boss Lvl: 46 | Reward: guaranteed

9. HEAVEN'S PIERCER (Javelin)
   DMG: 65 | Throw + chain lightning (3 targets)
   Active: Sky Judgement — call lightning from sky (40s CD)
   Unique: Recalls to hand automatically
   Source: Storm Tyrant (optional boss, Dragon Peaks)
   Boss Lvl: 49 | Reward: guaranteed

10. DEATHWHISPER (Crossbow)
     DMG: 62 | Silent, pierce 4 targets
     Active: Assassinate — invisible aim, instant kill non-boss (90s CD)
     Unique: Kill doesn't break stealth
     Source: The Silent One (optional boss, Dark Elf)
     Boss Lvl: 47 | Reward: guaranteed

─── MAGIC (2) ───

11. TEAR OF YGGDRA (Crystal Staff)
     DMG: 65 | Auto-regen MP 5/s
     Active: World Tree Blessing — heal area 50% HP + 20s regen (60s CD)
     Unique: Once per day in-game — revive all companions at 50% HP
     Source: Yggdra's Echo (optional boss, Elf Sacred Grove)
     Boss Lvl: 50 | Reward: guaranteed

12. CODEX OF THE VOID (Tome)
     DMG: 63 | Summon 3 Void creatures (15s)
     Active: Void Rift — teleport enemies to void (instant kill 1) (60s CD)
     Unique: Spell cost reduced 50%
     Source: The Hollow Sage (optional boss, Fracture zone)
     Boss Lvl: 52 | Reward: guaranteed

─── EXOTIC (3) ───

13. THE PALE KING'S CROWN (Crown — accessory/weapon)
     DMG: 60 | Intimidate — 20% chance enemies flee
     Passive: +20% dmg to humans, -30% NPC prices
     Active: Command — charm enemy 5s (45s CD)
     Source: Vampire Lord Prime (super-boss, butuh 3 blood relics)
     Boss Lvl: 51 | Reward: guaranteed

14. MIRROR OF SINS (Mirror-weapon)
     DMG: 65 | Copy last enemy attack
     Active: Reflect — copy any skill enemy used (30s CD)
     Unique: Bisa switch ke weapon form apa saja (cosmetic + stat swap)
     Source: Void Mirror of MC (optional boss, fight your 7 personalities)
     Boss Lvl: 53 | Reward: guaranteed

15. GODSLAYER'S GAUNTLET (Gauntlet)
     DMG: 68 | Fast attack (0.1s), 5% chance instakill non-boss
     Active: Godfist — 500 dmg single-target ignore defense (60s CD)
     Unique: Each kill +1 permanent dmg (max +50)
     Source: The Godslayer (optional boss, Act 3 hidden)
     Boss Lvl: 55 | Reward: guaranteed

═══════════════════════════════════════
📊 BAGIAN 2 — SSS WEAPONS (10 TOTAL)
═══════════════════════════════════════

─── BLADE (2) ───

1. THE UNMAKER (Void Blade)
   DMG: 95 | Ignore 50% defense
   Active: Unmake — target loses 1 buff + 1 skill slot (15s) (30s CD)
   Transform: True Form — Void Scythe, 3x range (15s)
   Curse: HP drain 1%/s when equipped
   Unique: Weapon punya personality, dialog dengan MC
   Source: Complete "Song of the Seven" (7/7) + defeat 7 Void Bosses

2. GENESIS EDGE (Primordial Longsword)
   DMG: 90 | HP regen 5%/s when not in combat
   Active: Rewrite — reset all cooldowns (20s CD)
   Transform: Genesis Mode — every hit spawns healing orb (15s)
   Source: "The First Smith's Memory" quest chain (5 quests, 5 kingdoms)

─── BLUNT (1) ───

3. TITAN'S FIST (Colossal Hammer)
   DMG: 100 | Every hit = mini-earthquake (AoE 50)
   Active: World Split — crack the ground, enemies fall (60s CD)
   Transform: Colossus Mode — 3x size, immune to knockback (20s)
   Curse: Can't run while equipped (slow walk only)
   Source: The Titan (optional super-boss, Dwarf deepest forge)

─── POLEARM (1) ───

4. THE WORLD SERPENT (Living Spear)
   DMG: 92 | Spear is alive — attacks on its own occasionally
   Active: Coil — trap enemy for 3s (30s CD)
   Unique: Can extend to hit ANY range once per 10s
   Source: Jörmungandr's Child (optional boss, ocean/serpent zone)

─── RANGED (2) ───

5. EVENT HORIZON (Bow)
   DMG: 88 | Arrow creates mini black hole (pull enemies)
   Active: Singularity — massive pull + 200 AoE (60s CD)
   Unique: Arrow can't be blocked or reflected
   Source: The Devourer (first encounter in Nosferatum catacombs; one character with a later rematch in The Scar)

6. JUDGEMENT DAY (Cannon)
   DMG: 95 | Massive AoE, 1 shot per 8s
   Active: Rain of Judgement — 20 shells in area (90s CD)
   Curse: Reload time 3s (can be interrupted)
   Source: The Judge (optional boss, Fracture zone)

─── MAGIC (2) ───

7. THE FIRST SPELL (Ancient Tome)
   DMG: 90 | Cast ANY spell in game (unlocked)
   Active: Original Magic — cast all 3 elemental spells at once (45s CD)
   Unique: MP cost 0 if MC has 7 sins balanced
   Source: The Archmage (optional boss, hidden library)

8. HEART OF CREATION (Orb)
   DMG: 85 | Auto-regen MP 10/s, +50% spell power
   Active: Create — spawn any object (wall, bridge, weapon) (60s CD)
   Unique: Can't be disarmed
   Source: The Creator (optional boss, Act 3 hidden)

─── EXOTIC (2) ───

9. FRACTURE-WALKER (Void Gauntlets)
   DMG: 98 | Teleport dash (0.1s invuln)
   Active: Blink Strike — teleport behind enemy, crit (20s CD)
   Transform: Void Form — phase through walls, immune (15s)
   Source: "Void Walker" quest chain (5 quests, Fracture zones)

10. THE FIRST SIN (Adam's Blade — actually Exotic)
    DMG: 105 | All 7 sin alignment bonus +10%
    Active: Original Sin — apply all 7 debuffs to enemy (60s CD)
    Transform: Seven-in-One — all 7 personality skills simultaneously (20s)
    Source: Collect 7 "Sin Essence" from 7 sin-themed bosses + forge at Void Forge

═══════════════════════════════════════
📊 BAGIAN 3 — L WEAPONS (5 TOTAL)
═══════════════════════════════════════

⚠️ BALANCE NOTE:
Masing-masing L weapon punya CURSE berat. Ada 5 L-Tier Boss bernama THE FIVE.
Warden of Eden adalah jalur L awal yang disarankan. Tidak ada senjata/rank prerequisite untuk menantang boss. The Devourer dapat ditemukan kembali kapan saja sesudah guardian/key ruang The Scar dibuka.
L ≠ auto-god-mode.

─── BLADE (1) ───

1. EDEN'S END (Sword of Unmaking)
   DMG: 150 | 6 passives: +300% dmg, +50% crit, 20% lifesteal,
                   ignore armor, reflect 20%, CC immunity
   Active: Godslayer — one-shot non-boss / 1000 dmg boss (60s CD)
   Transform: Godslayer Mode — atk spd x3 (30s, once per run)
   CURSE: HP max -20%, companions can't heal you
   Room access: Defeat the local Eden Threshold Guardian and take its key. Reward eligibility: Draven no-hit in the early Crossroads confrontation + Honor 41–60 (the agreed replacement for Moral Compass ±10). The source draft additionally lists companion survival, Song of the Seven 7/7, Troll Riddle Key, and all Elf treasure; their exact scope still needs review. None of these conditions hide the Warden's room; early victory does not forfeit eligibility.
   First-L reward: Defeat THE WARDEN OF EDEN; reward guaranteed.

─── BLUNT (1) ───

2. TITAN'S LAST WORD (Colossal Warhammer)
   DMG: 145 | 6 passives: +250% dmg, +100% knockback, +50% stun,
                   ground slam AoE 100, ignore 80% armor, immune to stagger
   Active: Final Word — 800 dmg AoE, destroys terrain (90s CD)
   Transform: World Titan — 5x size, unlimited stamina (25s, once per run)
   CURSE: Can't jump, can't dash, movement speed -40%
   Source: Defeat The Titan (L-Tier Boss, Dwarf) with TITAN'S FIST equipped

─── POLEARM (1) ───

3. SPEAR OF DESTINY (Primordial Spear)
   DMG: 148 | 6 passives: +250% dmg, reach +200%, pierce everything,
                   attack ignores time (hits before animation), 
                   +100% crit dmg, can't be disarmed
   Active: Fate Piercer — guaranteed hit on any target (60s CD)
   Transform: Absolute Reach — hit anything visible on screen (20s)
   CURSE: MC takes +50% damage (no defense)
   Source: Defeat The Unmoved (L-Tier Boss, Dwarf) with LONGINUS equipped

─── MAGIC (1) ───

4. CODEX OF GENESIS (Book of All Magic)
   DMG: 140 | 6 passives: +300% spell dmg, MP cost 0, cast time instant,
                   all spells unlocked, +5 summon slots, spell echo (cast twice)
   Active: Genesis — rewrite reality (heal full party, revive dead, 
           reset cooldowns) (once per run)
   Transform: Archmage Mode — all spells free, infinite MP (30s)
   CURSE: MC can't use physical attacks while equipped
   Source: Defeat The Nameless (L-Tier Boss, Void) with CODEX OF THE VOID equipped

─── EXOTIC (1) ───

5. THE PARADOX (Weapon of Everything)
   DMG: 155 | 6 passives: +350% dmg, +100% all stats, weapon morphs
                   to any form (per attack), immunity to all CC,
                   auto-dodge 30%, reflect 50% magic, lifesteal 30%
   Active: Paradox — rewind time 5s (undo any mistake) (90s CD)
   Transform: Apotheosis — become anything (MC becomes boss-tier for 20s, once per run)
   CURSE: MC HP drain 2%/s, sin meter fluctuates wildly (random debuff every 10s)
   Source: Win the Devourer rematch in The Scar. No other L weapon is required to enter, challenge, defeat, or receive this reward.
   Reward: THE PARADOX (guaranteed).

═══════════════════════════════════════
👑 BAGIAN 4 — THE FIVE (L-TIER BOSSES)
═══════════════════════════════════════

Biar L weapon gak bikin MC jadi tuhan tanpa tandingan, ada 5 boss 
setara L-tier yang masing-masing counter 1 L weapon.

1. THE TITAN (Blunt Counter)
   Location: Dwarf deepest forge (Act 3)
   HP: 50,000 | DMG: 400/hit | DEF: 500
   Attacks: 
   - Ground Slam (AoE 300, knockback)
   - Forge Wave (line attack 200)
   - Summon 5 Forge Golems (HP 500 each)
   - Ultimate: "Worldbreaker" — 1000 dmg in 360° (telegraph 3s)
   Weakness: Slow, vulnerable to mobility
   Reward: TITAN'S LAST WORD (L weapon)

2. THE UNMOVED (Polearm Counter)
   Location: Dwarf deepest mine (Act 3)
   HP: 45,000 | DMG: 350/hit | DEF: 800
   Attacks:
   - Impale (single-target 500)
   - Spike Wall (trap, 200/s for 3s)
   - Gravity Well (pull + 200 AoE)
   - Ultimate: "Eternal Stance" — reflect all damage for 5s
   Weakness: Can't move while attacking
   Reward: SPEAR OF DESTINY (L weapon)

3. THE NAMELESS (Magic Counter)
   Location: Void dimension (Act 3 hidden)
   HP: 40,000 | DMG: 500/spell | DEF: 0 (but immune to physical)
   Attacks:
   - Void Bolt (homing, 400)
   - Reality Tear (AoE 300 + debuff)
   - Summon 3 Void Clones (copy your attacks)
   - Ultimate: "Unmake" — delete 1 party member (revive after 30s)
   Weakness: Physical attacks work if you break his barrier (puzzle)
   Reward: CODEX OF GENESIS (L weapon)

4. THE WARDEN OF EDEN (Blade Counter)
   Location: Elf Sacred Grove (Act 3, butuh semua Elf treasure)
   HP: 55,000 | DMG: 450/hit | DEF: 400
   Attacks:
   - Genesis Slash (5-hit combo, 300 each)
   - Holy Shield (block all dmg 3s)
   - Summon 3 Eden Guardians (HP 2000 each)
   - Ultimate: "Eden's Wrath" — 1500 dmg line attack
   Weakness: Shield has 5s cooldown — attack in window
   Reward: EDEN'S END (L weapon)

5. THE DEVOURER (Exotic Counter)
   Location: Vampire underworld (Act 3, butuh semua Vampire treasure)
   HP: 60,000 | DMG: 400/hit | DEF: 600
   Attacks:
   - Devour (instant kill non-boss, 800 vs boss)
   - Consume (absorb 1 buff from player)
   - Summon 5 Devoured Souls (HP 1000 each)
   - Ultimate: "All-Consuming" — drain HP 500/s for 5s
   Weakness: Only 1 attack at a time (telegraphed)
   Reward: THE PARADOX (L weapon)

─── THE FIVE BALANCE ───
- L weapon = power setara 1 dari THE FIVE
- No boss in THE FIVE has a weapon-rank requirement to begin the fight. Local guardian/key may reveal a hidden room; counter weapons are tactical recommendations, not entry requirements.
- Warden rewards remain claimable if the player wins before the reward conditions are complete.
- The Devourer is a late story rematch but can be challenged before owning the other four L weapons; victory grants The Paradox.
- Bosses test pattern reading, preparation, and player strategy. Lower-rank weapons may deal reduced damage to final-act defenses but never zero damage solely due to rank.
- Draven Final Form = HP 100,000, DMG 600, setara 2x THE FIVE.

═══════════════════════════════════════
⚖️ BAGIAN 5 — L WEAPON CURSE SYSTEM
═══════════════════════════════════════

Setiap L weapon punya curse mekanik untuk cegah god mode:

| Weapon | Curse |
|--------|-------|
| Eden's End | HP max -20%, companion can't heal |
| Titan's Last Word | Can't jump, dash, speed -40% |
| Spear of Destiny | Take +50% damage (no defense) |
| Codex of Genesis | Can't physical attack |
| The Paradox | HP drain 2%/s, random debuff every 10s |

Additional universal L curse:
- L weapon TIDAK bisa upgrade (fixed stats)
- L weapon TIDAK bisa di-enchant
- L weapon TIDAK bisa dipakai di arena PvP (kalau ada)
- Equipping an L weapon does not directly change Honor. Sin Alignment or combat risk effects must be defined separately from the ending tracker.
- Kalau MC mati dengan L equipped, weapon "hilang" 5 menit in-game (cooldown)

═══════════════════════════════════════
📊 BAGIAN 6 — DROP TABLE UPDATE
═══════════════════════════════════════

─── SS DROP TABLE (15 weapons) ───
| Area | Boss | Weapon | Requirement |
|------|------|--------|-------------|
| Act 2 | Void Mirror of Draven | The First Blade | Optional |
| Drakemoor | Ancient Ash Drake | Bahamut's Last Breath | Volcano route |
| Elf Forest | Corrupted Treant Prime | Eden's Scar | 3 kingdom treasure |
| Dwarf Deepest | Anvil Prime | Worldbreaker | Mine route |
| Vampire Graveyard | Fallen Paladin | Hammer of Judgement | Optional |
| Fracture Zone | The Pierced One | Longinus | Hidden |
| Act 3 | Reaper of the Void | Soul Reaper Prime | Optional |
| Dragon Peaks | Fallen Star | Starfall Bow | Optional |
| Dragon Peaks | Storm Tyrant | Heaven's Piercer | Optional |
| Dark Elf | The Silent One | Deathwhisper | Optional |
| Elf Sacred Grove | Yggdra's Echo | Tear of Yggdra | Optional |
| Fracture Zone | The Hollow Sage | Codex of the Void | Optional |
| Vampire Castle | Vampire Lord Prime | The Pale King's Crown | 3 blood relics |
| Act 3 | Void Mirror of MC | Mirror of Sins | Optional |
| Act 3 | The Godslayer | Godslayer's Gauntlet | Hidden |

─── SSS DROP TABLE (10 weapons) ───
| Source | Weapon | Requirement |
|--------|--------|-------------|
| Song of Seven (7/7) + 7 Void Bosses | The Unmaker | Full quest |
| The First Smith's Memory (5 quests) | Genesis Edge | Chain |
| Dwarf Deepest | Titan's Fist | Boss |
| Serpent Zone | The World Serpent | Boss |
| Void Dimension | Event Horizon | Boss |
| Fracture Zone | Judgement Day | Boss |
| Hidden Library | The First Spell | Boss |
| Act 3 Hidden | Heart of Creation | Boss |
| Void Walker (5 quests) | Fracture-Walker | Chain |
| 7 Sin Essence + Void Forge | The First Sin | Craft |

─── L DROP TABLE (5 weapons) ───
| Boss | Weapon | Reward condition |
|------|--------|--------------|
| Warden of Eden | Eden's End | Early Draven no-hit + Honor 41–60 + source-draft conditions (companion survival, Song 7/7, Troll Key, Elf treasure; review scope); guardian/key only opens room |
| The Titan | Titan's Last Word | TITAN'S FIST equipped + defeat Titan |
| The Unmoved | Spear of Destiny | LONGINUS equipped + defeat Unmoved |
| The Nameless | Codex of Genesis | CODEX OF THE VOID equipped + defeat Nameless |
| The Devourer | The Paradox | Defeat Devourer rematch; no L weapon count prerequisite |

═══════════════════════════════════════
🎯 BAGIAN 7 — PROGRESSION PATH (REALISTIS)
═══════════════════════════════════════

Progression berikut adalah versi lama dan tidak mengunci akses boss berdasarkan rank/item. Tingkat tantangan ditentukan desain encounter.

Progression yang diharapkan (1 playthrough):

ACT 1 (Forest):
- Start E weapon
- End Act 1: 1 C weapon + 1 B weapon

ACT 2 (all 6 kingdoms — aligned with the approved campaign structure):
- Mid Act 2: 2 B weapon + 1 A weapon
- Late Act 2: 1 S weapon (legendary chest)
- Optional: 1-2 SS (kalau main super boss)

ACT 3 (Void Throne):
- Start Act 3: 2-3 SS weapon
- Mid Act 3: 1 SSS weapon (side quest)
- Late Act 3: 
  * First L weapon recommendation: EDEN'S END from THE WARDEN OF EDEN; Draven no-hit and Honor neutral-band conditions affect reward eligibility, while guardian/key opens the room.
  * Up to 4 additional L weapons from the remaining THE FIVE; The Devourer rematch may be started and won early.
  * 3-5 SSS weapons (kalau rajin)

Perfect run: 
- All 5 L weapons
- All 10 SSS weapons  
- All 15 SS weapons
- Ending: Good/Neutral/Bad berdasarkan Honor 0–100; tidak ada True Ending atau syarat jumlah companion.


═══════════════════════════════════════
⚖️ BAGIAN 8 — APPROVED L-WEAPON PROGRESSION
═══════════════════════════════════════

Aturan P1 dan P2 yang telah disetujui:

1. Guardian + physical key hanya mengungkap ruang Warden; syarat reward tidak menyembunyikan boss.
2. Draven no-hit berarti konfrontasi awal di Crossroads. Bersama Honor 41–60, syarat ini memengaruhi kelayakan reward Eden's End, bukan akses ruang.
3. Jika Warden kalah sebelum syarat reward lengkap, pemain dapat mengklaim reward setelah syarat terpenuhi atau melalui rematch.
4. Tidak ada weapon-rank gate untuk boss mana pun. Counter weapon dapat membantu, tetapi bukan kewajiban untuk mulai bertarung.
5. The Devourer rematch boleh dimulai sebelum empat L lain terkumpul dan kemenangannya memberi The Paradox secara guaranteed.

Alur koleksi L weapon:

Guardian + key lokal → THE WARDEN OF EDEN → EDEN'S END (claimable setelah syarat reward lengkap).
Encounter THE FIVE lain dapat diurutkan fleksibel. Rematch Devourer tersedia setelah guardian/key ruangnya dikalahkan dan tidak menunggu empat L lain; menang memberi THE PARADOX.

Keputusan 2026-12-07 menggantikan semua pernyataan lama yang mensyaratkan L lain untuk memulai/mengalahkan Devourer. Akses boss hanya memakai guardian/key lokal; rank memengaruhi damage secara soft dan tidak memberi imunity.

═══════════════════════════════════════
🗺️ BAGIAN 9 — APPROVED BOSS-AREA MAPPING
═══════════════════════════════════════

Pemetaan lokasi P3 yang telah disetujui:

| Nama area/lokasi | Region induk |
|---|---|
| Dragon Peaks | Drakemoor |
| Dwarf Deepest Forge / Deepest Mine | Khazad-Dûm |
| Vampire Underworld / Vampire Graveyard / Vampire Castle | Nosferatum |
| Elf Forest / Elf Sacred Grove | Sylvaen'thal |
| Dark Elf area | Umbra-Vale |
| Fracture Zone | Zona/ruang khusus yang terkait dengan Great Fracture, bukan kerajaan baru |
| Void Dimension | Dimensi khusus yang terkait dengan Great Fracture, bukan kerajaan baru |

Ocean/Serpent Zone dan Hidden Library belum dipetakan secara spesifik. Broken Sea, Sunken Isles, dan Coral Abyss adalah region open-world yang sudah ada, tetapi hubungan tepatnya dengan Serpent Zone belum ditetapkan. Hidden Library juga belum memiliki region induk. Keduanya tetap open decision, bukan kerajaan baru.

═══════════════════════════════════════
🎲 BAGIAN 10 — APPROVED LOOT ROLL PIPELINE
═══════════════════════════════════════

Aturan P4 yang telah disetujui:

Loot ditentukan melalui tiga lapisan:

LAPISAN 1 — LOOT SOURCE
- Sistem menentukan sumber reward: Common Chest, Hidden Chest, Secret Vault, Boss Drop, Legendary Relic, quest reward, atau sumber lain yang telah ditentukan.
- Jenis sumber memilih reward pool yang boleh digunakan.

LAPISAN 2 — WEAPON RANK POOL
- Untuk weapon drop acak biasa, gunakan tabel khusus berdasarkan sumber/chest:
  - Common Chest: E 70%, D 25%, C 5%.
  - Hidden Chest: D 50%, C 35%, B 15%.
  - Boss Drop umum: C 40%, B 40%, A 20%.
  - Secret Vault: B 40%, A 40%, S 20%.
  - Legendary Chest: A 50%, S 30%, SS 20%.
- Tabel rank khusus tersebut menjadi override untuk jenis sumber yang bersangkutan; jangan melakukan roll tabel rank global dan tabel chest secara berurutan untuk satu weapon drop.
- Distribusi umum E–S dari bagian awal dokumen hanya menjadi fallback untuk weapon drop yang tidak memiliki tabel sumber khusus:
  - E 40%, D 25%, C 18%, B 10%, A 5%, S 1.5%.
  - Sisa 0.5% berarti tidak ada weapon drop dari roll fallback tersebut.
- Roster SS/SSS/L yang berasal dari boss atau quest khusus tidak dimasukkan sebagai hasil random dari tabel fallback E–S.

LAPISAN 3 — SIGNATURE / GUARANTEED REWARD
- Boss atau quest yang secara eksplisit mencantumkan signature weapon reward memberikan senjata tersebut secara guaranteed saat kondisi kemenangan/prasyarat terpenuhi.
- Signature reward tidak melakukan random weapon-rank roll untuk menentukan apakah senjata utamanya keluar.
- Bonus loot lain dari encounter yang sama dapat menggunakan pool yang sesuai, selama tidak menggandakan signature reward.
- Reward quest/ending penting tidak boleh hilang akibat random roll.

CHEST RARITY (30% Common, 40% Uncommon, 20% Rare, 9% Epic, 1% Legendary):
- Jika tabel rarity chest dari konsep lama tetap digunakan, tabel tersebut hanya menentukan kualitas/rarity loot non-weapon atau kategori bonus loot.
- Tabel rarity chest tidak di-roll lagi untuk menentukan rank weapon apabila rank weapon sudah ditentukan oleh tabel khusus chest.
- Jangan mencampurkan rarity label dan weapon rank sebagai dua roll yang tidak punya definisi.

═══════════════════════════════════════
🛡️ BAGIAN 11 — APPROVED EXTREME-WEAPON RULES
═══════════════════════════════════════

Aturan P5 yang telah disetujui:

1. INSTANT KILL
   - Instant kill boleh bekerja pada musuh biasa/non-boss sesuai deskripsi senjata.
   - Boss tidak dapat dikalahkan dengan satu efek instant-kill generik. Boss mengikuti HP, phase, immunity window, dan encounter rules yang dirancang.
   - Efek execute seperti Harvest tetap dapat memberikan payoff besar sesuai syarat HP target, tetapi tidak menghapus aturan boss.

2. DEFENSE IGNORE / ARMOR PENETRATION
   - Efek ignore defense tetap memberi keuntungan damage yang signifikan.
   - Efek ini tidak melewati scripted immunity, puzzle barrier, phase gate, atau mekanik khusus encounter.
   - Boss tetap dapat menerima damage sesuai angka skill dan aturan encounter yang diuji.

3. TERRAIN DESTRUCTION
   - Efek penghancur terrain hanya berlaku pada tile/blok yang ditandai breakable.
   - Tidak dapat menghancurkan collision boundary, arena gate, landmark yang dilindungi, struktur quest penting, atau tile yang dibutuhkan untuk progression.
   - Perubahan terrain yang sah harus mengikuti world persistence rules.

4. CREATE / SPAWN OBJECT
   - Efek penciptaan objek hanya dapat membuat objek dari katalog yang diizinkan.
   - Tidak dapat membuat quest item, unique relic, boss, NPC penting, atau reward yang melewati syarat unlock.
   - Objek yang dibuat tetap mengikuti aturan placement, inventory, dan persistence.

5. TIME REWIND
   - Rewind lima detik berlaku pada state combat yang memang dicatat oleh sistem.
   - Tidak dapat mengulang quest, menggandakan loot/currency, membatalkan reward yang sudah diklaim, atau memutar balik save/world progression.
   - Sistem hanya mengembalikan state pertarungan yang aman untuk di-rewind.

6. REMOVE / DISABLE SKILL
   - Pengurangan skill slot atau penguncian skill adalah debuff sementara selama durasi yang ditentukan.
   - Tidak boleh menghapus skill permanen pemain, boss, atau NPC.
   - Boss boleh memiliki skill yang dinonaktifkan sementara hanya jika encounter design menyatakan efek tersebut dapat diterapkan.

7. BOSS DAMAGE / ONE-SHOT
   - Deskripsi angka boss damage pada weapon tetap dicatat sebagai rancangan.
   - Efek one-shot pada non-boss tidak otomatis berlaku pada boss.
   - Damage besar terhadap boss tetap diperbolehkan sesuai nilai skill yang dirancang, tetapi tidak boleh melewati phase gate atau scripted invulnerability.

Aturan ini menjaga identitas senjata tetap kuat tanpa merusak quest state, world progression, atau struktur boss encounter.

═══════════════════════════════════════

═══════════════════════════════════════
✅ CHECKLIST EXPANSION v3.1
═══════════════════════════════════════

✅ SS expanded: 3 → 15 weapons
✅ SSS expanded: 2 → 10 weapons
✅ L expanded: 1 → 5 weapons
✅ THE FIVE (L-Tier Bosses) ditambah — balance
✅ L weapon curse system (cegah god mode)
✅ Drop table lengkap per weapon
✅ Progression path realistis
✅ Weapon per class didistribusi seimbang
✅ Super-boss list diperluas (15 SS bosses + 10 SSS sources + 5 L bosses)
✅ Optional bosses jadi relevan (semua SS weapon dari optional)
✅ Draven Final Form sebagai ultimate boss (> THE FIVE)



---

## 10. Update guardian access dan Devourer — keputusan terbaru 2026-12-07

Region tetap terbuka dari awal. Ruang boss tersembunyi dapat ditemukan dengan mengalahkan guardian/anak buah yang menjaga ruang dan mengambil kuncinya. Ini gerbang encounter lokal, bukan level/Act gate. Setiap boss dengan konflik serupa harus mendapat guardian/key yang spesifik.

Untuk Warden of Eden, **Penjaga Ambang Eden** adalah nama kerja bagi minion elite yang menjatuhkan kunci ruang tersembunyi. Draven no-hit pada konfrontasi awal dan Honor 41–60 menentukan kelayakan reward, bukan akses. Jika Warden dikalahkan sebelum syarat reward lengkap, reward tetap dapat diklaim setelahnya atau melalui rematch. Tidak ada jumlah companion minimum untuk ending.

### The Devourer — satu karakter, dua pertemuan

The Devourer memakan Void Essence karena mengira ia sedang menyatukan kesadaran dunia. Encounter pertama di katakomba Nosferatum dibuka dengan mengalahkan lieutenant guardian dan mengambil key; kemenangan memberi reward SS **Event Horizon**, tetapi Devourer lolos ke The Scar. Di sana ia kembali untuk rematch pribadi setelah mengenali fragmen Aethermoor dalam jiwa MC. Ruang Scar memiliki guardian/key lokal lain. Pemain boleh memulai rematch sebelum empat L lain dimiliki; kemenangan memberi **The Paradox**. Ini satu identitas karakter dengan dua encounter state, bukan dua boss bernama sama.

