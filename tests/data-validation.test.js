import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import {
  ENTITY_SCHEMAS,
  SCHEMA_VERSION,
  SIN_IDS,
  WEAPON_CATEGORIES,
  WEAPON_RANKS
} from "../src/data/schema.js";

import {
  validateDataset,
  validateEntity
} from "../src/data/validate.js";

const makeSin = (id) => ({
  id,
  name: id[0].toUpperCase() + id.slice(1),
  auraColor: "unassigned",
  skillName: "Unassigned",
  gameplayIdentity: "To be balanced during the combat prototype."
});

const makeRegion = (overrides = {}) => ({
  id: "whispering-woods",
  name: "Whispering Woods",
  classification: "wilderness",
  kingdomId: null,
  recommendedLevelRange: { min: 1, max: 8 },
  dangerRating: 1,
  subAreaIds: ["whispering-glade"],
  connections: [],
  ...overrides
});

const makeSubArea = (overrides = {}) => ({
  id: "whispering-glade",
  name: "Whispering Glade",
  regionId: "whispering-woods",
  chunkIds: [],
  ...overrides
});

const makePlayerState = (overrides = {}) => ({
  playerId: "player-main",
  level: 1,
  experience: 0,
  vitals: {
    hp: { current: 100, max: 100 },
    mp: { current: 40, max: 40 }
  },
  hunger: 100,
  currencies: {
    gold: 0,
    soulShard: 0,
    voidCrystal: 0,
    runeFragment: 0,
    memoryEcho: 0
  },
  sinAlignment: {
    pride: 0,
    greed: 0,
    lust: 0,
    sloth: 0,
    wrath: 0,
    envy: 0,
    gluttony: 0
  },
  activeSinId: "pride",
  moralCompass: 0,
  location: {
    regionId: "whispering-woods",
    subAreaId: "whispering-glade",
    x: 7500,
    y: 3200,
    facing: "right"
  },
  inventory: {
    itemStacks: [],
    weaponInstances: [],
    equipmentInstances: [],
    equipmentAssignments: []
  },
  ...overrides
});

test("schema version and canonical constants are exposed", () => {
  assert.equal(SCHEMA_VERSION, 1);
  assert.deepEqual(SIN_IDS, ["pride", "greed", "lust", "sloth", "wrath", "envy", "gluttony"]);
  assert.deepEqual(WEAPON_RANKS, ["E", "D", "C", "B", "A", "S", "SS", "SSS", "L"]);
  assert.deepEqual(WEAPON_CATEGORIES, ["blade", "blunt", "polearm", "ranged", "magic", "exotic"]);
});

test("contracts are registered for the main game entity groups", () => {
  [
    "PlayerState",
    "SinDefinition",
    "WeaponDefinition",
    "ItemDefinition",
    "EquipmentDefinition",
    "EnemyDefinition",
    "BossDefinition",
    "CompanionDefinition",
    "RegionDefinition",
    "SubAreaDefinition",
    "ChunkDefinition",
    "WaypointDefinition",
    "ChestDefinition",
    "NPCDefinition",
    "DialogDefinition",
    "QuestDefinition",
    "EndingDefinition",
    "WorldState",
    "SaveDocument"
  ].forEach(entityType => {
    assert.ok(ENTITY_SCHEMAS[entityType], "Missing schema for " + entityType);
  });
});

test("a valid weapon definition passes", () => {
  const result = validateEntity("WeaponDefinition", {
    id: "weapon-test-blade",
    name: "Test Blade",
    category: "blade",
    weaponType: "longsword",
    rank: "A",
    baseDamage: 42,
    passives: [],
    activeSkills: [],
    transforms: [],
    curses: [],
    uniqueProperties: [],
    lootTableIds: []
  });

  assert.equal(result.valid, true, JSON.stringify(result.errors));
});

test("weapon contracts reject an unknown rank", () => {
  const result = validateEntity("WeaponDefinition", {
    id: "weapon-invalid-rank",
    name: "Invalid Blade",
    category: "blade",
    weaponType: "longsword",
    rank: "X",
    baseDamage: 42
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.some(error => error.code === "INVALID_ENUM"));
});

test("fallback weapon rank pool preserves the 0.5% no-drop remainder", () => {
  const result = validateEntity("LootTableDefinition", {
    id: "loot-fallback",
    name: "General Weapon Fallback",
    sourceType: "other",
    usesFallbackRankPool: true,
    weaponRankPool: [
      { rank: "E", chance: 0.40 },
      { rank: "D", chance: 0.25 },
      { rank: "C", chance: 0.18 },
      { rank: "B", chance: 0.10 },
      { rank: "A", chance: 0.05 },
      { rank: "S", chance: 0.015 }
    ],
    noDropChance: 0.005
  });

  assert.equal(result.valid, true, JSON.stringify(result.errors));
});

test("loot rank and no-drop probabilities must total one when both are declared", () => {
  const result = validateEntity("LootTableDefinition", {
    id: "loot-invalid-total",
    name: "Invalid Probability Pool",
    sourceType: "other",
    weaponRankPool: [{ rank: "E", chance: 0.9 }],
    noDropChance: 0.2
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.some(error => error.code === "LOOT_CHANCES_MUST_TOTAL_ONE"));
});

test("player state validates without assuming an active party capacity", () => {
  const result = validateEntity("PlayerState", makePlayerState());

  assert.equal(result.valid, true, JSON.stringify(result.errors));
});

test("player current HP cannot exceed maximum HP", () => {
  const result = validateEntity("PlayerState", makePlayerState({
    vitals: {
      hp: { current: 120, max: 100 },
      mp: { current: 40, max: 40 }
    }
  }));

  assert.equal(result.valid, false);
  assert.ok(result.errors.some(error => error.code === "CURRENT_EXCEEDS_MAX"));
});

test("an un-recruited companion cannot be marked active", () => {
  const result = validateEntity("CompanionState", {
    companionId: "lyra",
    recruited: false,
    active: true,
    disposition: "neutral"
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.some(error => error.code === "ACTIVE_COMPANION_NOT_RECRUITED"));
});

test("loot reward IDs must resolve to a known catalog definition", () => {
  const result = validateDataset({
    lootTables: [
      {
        id: "loot-test",
        name: "Test Loot",
        sourceType: "boss_drop",
        signatureRewards: [
          { rewardType: "weapon", rewardId: "weapon-missing", guaranteed: true }
        ]
      }
    ],
    items: [],
    equipment: [],
    weapons: []
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.some(error => error.code === "REFERENCE_NOT_FOUND"));
});

test("player inventory equipment assignments must point to an owned instance", () => {
  const result = validateEntity("PlayerState", makePlayerState({
    inventory: {
      itemStacks: [],
      weaponInstances: [],
      equipmentInstances: [],
      equipmentAssignments: [
        { slotId: "weapon", instanceType: "weapon", instanceId: "missing-instance" }
      ]
    }
  }));

  assert.equal(result.valid, false);
  assert.ok(result.errors.some(error => error.code === "INSTANCE_NOT_OWNED"));
});

test("dialog nodes and choice destinations must exist in the same dialog", () => {
  const result = validateEntity("DialogDefinition", {
    id: "dialog-test",
    name: "Test Dialogue",
    startNodeId: "node-start",
    nodes: [
      {
        id: "node-start",
        speakerType: "narrator",
        text: "A test line.",
        choices: [
          {
            id: "choice-one",
            text: "Continue",
            nextNodeId: "node-missing"
          }
        ]
      }
    ]
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.some(error => error.code === "DIALOG_NODE_NOT_FOUND"));
});

test("dataset validation checks cross-references between region, sub-area, sin, and player", () => {
  const dataset = {
    sins: [makeSin("pride")],
    regions: [makeRegion()],
    subAreas: [makeSubArea()],
    items: [],
    weapons: [],
    equipment: [],
    playerStates: [makePlayerState()]
  };

  const result = validateDataset(dataset);
  assert.equal(result.valid, true, JSON.stringify(result.errors));
});

test("dataset validation reports a broken region connection", () => {
  const dataset = {
    regions: [
      makeRegion({
        connections: [
          { destinationRegionId: "region-does-not-exist", direction: "east" }
        ]
      })
    ],
    subAreas: [makeSubArea()]
  };

  const result = validateDataset(dataset);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some(error => error.code === "REFERENCE_NOT_FOUND"));
});

test("dataset validation reports duplicate entity IDs", () => {
  const dataset = {
    regions: [
      makeRegion(),
      makeRegion({ name: "Duplicate Region Name" })
    ]
  };

  const result = validateDataset(dataset);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some(error => error.code === "DUPLICATE_ID"));
});

test("world state validates its structured companion and NPC state arrays", () => {
  const result = validateEntity("WorldState", {
    regionProgress: [
      {
        regionId: "whispering-woods",
        visited: true,
        visitedSubAreaIds: [],
        openedChestIds: [],
        defeatedBossIds: [],
        activatedWaypointIds: [],
        deathCount: 0
      }
    ],
    terrainChanges: [],
    npcStates: [
      { npcId: "aria", disposition: "friendly", flags: {} }
    ],
    companionStates: [
      { companionId: "lyra", recruited: true, active: false, disposition: "friendly" }
    ],
    questStates: [
      { questId: "missing-hunter", status: "active", objectiveProgress: [] }
    ],
    storyFlags: {},
    pendingGoldRecovery: null,
    deathCountByRegion: [],
    bossLearningAssists: [],
    unlockedLoreItemIds: []
  });

  assert.equal(result.valid, true, JSON.stringify(result.errors));
});

test("boss learning assist stacks cannot exceed the five-stack source rule", () => {
  const result = validateEntity("WorldState", {
    regionProgress: [],
    bossLearningAssists: [{ bossId: "boss-test", stacks: 6 }],
    storyFlags: {}
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.some(error => error.code === "NUMBER_TOO_LARGE"));
});


const CATALOG_ROOT = new URL("../src/data/catalogs/", import.meta.url);

const loadCatalogJson = async (relativePath) =>
  JSON.parse(await readFile(new URL(relativePath, CATALOG_ROOT), "utf8"));

test("v0.003 populated catalogs match the manifest and validate against schema", async () => {
  const manifest = await loadCatalogJson("catalog-manifest.json");
  assert.equal(manifest.projectVersion, "v0.003");
  assert.equal(manifest.entitySchemaVersion, SCHEMA_VERSION);

  const dataset = {};
  for (const [collectionName, entry] of Object.entries(manifest.catalogs)) {
    const records = await loadCatalogJson(entry.file);
    assert.equal(records.length, entry.recordCount, collectionName + " record count");
    const targetCollection = entry.collection ?? collectionName;
    dataset[targetCollection] ??= [];
    dataset[targetCollection].push(...records);
  }

  const result = validateDataset(dataset);
  assert.equal(result.valid, true, JSON.stringify(result.errors));
  assert.equal(dataset.sins.length, 7);
  assert.equal(dataset.kingdoms.length, 6);
});

test("Sin catalog preserves the canonical GDD order and skill identities", async () => {
  const sins = await loadCatalogJson("sins/sins.json");
  assert.deepEqual(sins.map(sin => sin.id), SIN_IDS);
  assert.deepEqual(sins.map(sin => sin.skillName), [
    "Sovereign Roar",
    "Midas Touch",
    "Enthrall",
    "Eternal Rest",
    "Berserker's Wrath",
    "Mirror Copy",
    "Devour"
  ]);
  sins.forEach(sin => assert.match(sin.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/));
});

test("Kingdom catalog preserves canonical names, races, and Drakemoor territory", async () => {
  const kingdoms = await loadCatalogJson("kingdoms/kingdoms.json");
  assert.deepEqual(kingdoms.map(kingdom => kingdom.name), [
    "Sylvaen'thal",
    "Drakemoor",
    "Khazad-Dûm",
    "Nosferatum",
    "Grob'thak",
    "Umbra-Vale"
  ]);
  assert.deepEqual(kingdoms.map(kingdom => kingdom.primaryRace), [
    "Elf", "Half-Dragon", "Dwarf", "Vampire", "Goblin", "Dark Elf"
  ]);

  const drakemoor = kingdoms.find(kingdom => kingdom.id === "drakemoor");
  assert.deepEqual(drakemoor.regionIds, ["drakemoor", "dragon-peaks"]);
  kingdoms.forEach(kingdom => {
    assert.match(kingdom.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  });
});


test("Weapon catalog contains the complete SS, SSS, and L rosters with visual and acquisition notes", async () => {
  const ss = await loadCatalogJson("weapons/weapons-ss.json");
  const sss = await loadCatalogJson("weapons/weapons-sss.json");
  const l = await loadCatalogJson("weapons/weapons-l.json");

  assert.equal(ss.length, 15);
  assert.equal(sss.length, 10);
  assert.equal(l.length, 5);

  assert.deepEqual(ss.map(weapon => weapon.name), [
    "THE FIRST BLADE", "BAHAMUT'S LAST BREATH", "EDEN'S SCAR",
    "WORLDBREAKER", "HAMMER OF JUDGEMENT", "LONGINUS",
    "SOUL REAPER PRIME", "STARFALL BOW", "HEAVEN'S PIERCER",
    "DEATHWHISPER", "TEAR OF YGGDRA", "CODEX OF THE VOID",
    "THE PALE KING'S CROWN", "MIRROR OF SINS", "GODSLAYER'S GAUNTLET"
  ]);
  assert.deepEqual(sss.map(weapon => weapon.name), [
    "THE UNMAKER", "GENESIS EDGE", "TITAN'S FIST", "THE WORLD SERPENT",
    "EVENT HORIZON", "JUDGEMENT DAY", "THE FIRST SPELL",
    "HEART OF CREATION", "FRACTURE-WALKER", "THE FIRST SIN"
  ]);
  assert.deepEqual(l.map(weapon => weapon.name), [
    "EDEN'S END", "TITAN'S LAST WORD", "SPEAR OF DESTINY",
    "CODEX OF GENESIS", "THE PARADOX"
  ]);

  const all = [...ss, ...sss, ...l];
  assert.equal(new Set(all.map(weapon => weapon.id)).size, 30);
  all.forEach(weapon => {
    assert.match(weapon.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(weapon.description.includes("Visual concept (art-direction interpretation):"));
    assert.ok(weapon.description.includes("Acquisition:"));
    assert.ok(Array.isArray(weapon.passives));
    assert.ok(Array.isArray(weapon.activeSkills));
    assert.ok(Array.isArray(weapon.transforms));
    assert.ok(Array.isArray(weapon.curses));
  });
});

test("L weapons preserve six individual passives and explicit weapon-specific curses", async () => {
  const l = await loadCatalogJson("weapons/weapons-l.json");
  l.forEach(weapon => {
    assert.equal(weapon.passives.length, 6, weapon.name + " must have six passives");
    assert.ok(weapon.curses.length >= 1, weapon.name + " must define its specific curse");
    assert.ok(weapon.uniqueProperties.some(note => note.includes("Universal L rule")));
  });
});

test("P5 extreme-effect guardrails are represented in the relevant weapon descriptors", async () => {
  const [ss, sss, l] = await Promise.all([
    loadCatalogJson("weapons/weapons-ss.json"),
    loadCatalogJson("weapons/weapons-sss.json"),
    loadCatalogJson("weapons/weapons-l.json")
  ]);
  const lookup = [...ss, ...sss, ...l].map(weapon => [weapon.id, weapon]).reduce((map, [id, weapon]) => {
    map[id] = weapon;
    return map;
  }, {});

  const harvest = lookup["soul-reaper-prime"].activeSkills[0].effects[0];
  assert.equal(harvest.type, "execute_low_health_target");
  assert.equal(harvest.params.bossBehavior, "respect_encounter_rules");

  const worldSplit = lookup["titans-fist"].activeSkills[0].effects[0];
  assert.equal(worldSplit.params.affectsBreakableTilesOnly, true);

  const create = lookup["heart-of-creation"].activeSkills[0].effects[0];
  assert.ok(create.params.excludes.includes("locked_reward"));

  const rewind = lookup["the-paradox"].activeSkills[0].effects[0];
  assert.equal(rewind.params.seconds, 5);
  assert.ok(rewind.params.excludes.includes("world_progress"));
});


test("weapon base damage and rank assignments match Weapon & Loot Design v3.1", async () => {
  const [ss, sss, l] = await Promise.all([
    loadCatalogJson("weapons/weapons-ss.json"),
    loadCatalogJson("weapons/weapons-sss.json"),
    loadCatalogJson("weapons/weapons-l.json")
  ]);

  assert.ok(ss.every(weapon => weapon.rank === "SS"));
  assert.ok(sss.every(weapon => weapon.rank === "SSS"));
  assert.ok(l.every(weapon => weapon.rank === "L"));

  assert.deepEqual(ss.map(weapon => weapon.baseDamage), [
    70, 65, 68, 75, 72, 68, 70, 60, 65, 62, 65, 63, 60, 65, 68
  ]);
  assert.deepEqual(sss.map(weapon => weapon.baseDamage), [
    95, 90, 100, 92, 88, 95, 90, 85, 98, 105
  ]);
  assert.deepEqual(l.map(weapon => weapon.baseDamage), [
    150, 145, 148, 140, 155
  ]);
});
