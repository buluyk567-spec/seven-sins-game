/**
 * Seven Sins — Entity Contracts
 * Schema version is independent from the project and save-format versions.
 *
 * This is a small, dependency-free schema descriptor format used by validate.js.
 * Keep catalog records serializable: use condition/effect descriptors, never
 * executable functions.
 */

export const SCHEMA_VERSION = 1;

const string = (options = {}) => ({ type: "string", ...options });
const number = (options = {}) => ({ type: "number", ...options });
const integer = (options = {}) => ({ type: "integer", ...options });
const boolean = (options = {}) => ({ type: "boolean", ...options });
const array = (items, options = {}) => ({ type: "array", items, ...options });
const object = (properties, required = [], options = {}) => ({
  type: "object",
  properties,
  required,
  additionalProperties: false,
  ...options
});
const enumeration = (values, options = {}) => string({ enum: values, ...options });
const nullableString = () => string({ nullable: true, minLength: 1 });
const jsonObject = () => object({}, [], { additionalProperties: { type: "json" } });

const vector2 = object({
  x: number(),
  y: number()
}, ["x", "y"]);

const levelRange = object({
  min: integer({ min: 1 }),
  max: integer({ min: 1 })
}, ["min", "max"]);

const sinAlignment = object({
  pride: number(),
  greed: number(),
  lust: number(),
  sloth: number(),
  wrath: number(),
  envy: number(),
  gluttony: number()
}, ["pride", "greed", "lust", "sloth", "wrath", "envy", "gluttony"]);

const conditionDescriptor = object({
  type: string({ minLength: 1 }),
  params: jsonObject()
}, ["type"]);

const effectDescriptor = object({
  type: string({ minLength: 1 }),
  params: jsonObject()
}, ["type"]);

const abilityDefinition = object({
  id: string({ minLength: 1 }),
  name: string({ minLength: 1 }),
  description: string(),
  cooldownSeconds: number({ min: 0 }),
  durationSeconds: number({ min: 0 }),
  effects: array(effectDescriptor)
}, ["id", "name", "description"]);

const rewardEntry = object({
  rewardType: enumeration(["weapon", "item", "equipment", "currency", "lore"]),
  rewardId: string({ minLength: 1 }),
  quantity: integer({ min: 1 }),
  chance: number({ min: 0, max: 1 }),
  guaranteed: boolean()
}, ["rewardType", "rewardId", "guaranteed"]);

const connection = object({
  destinationRegionId: string({ minLength: 1 }),
  direction: enumeration([
    "north", "north_east", "east", "south_east",
    "south", "south_west", "west", "north_west",
    "underwater", "underground", "vertical", "portal", "other"
  ]),
  distanceKm: number({ min: 0 }),
  routeNote: string()
}, ["destinationRegionId", "direction"]);

const itemStackInstance = object({
  instanceId: string({ minLength: 1 }),
  itemDefinitionId: string({ minLength: 1 }),
  quantity: integer({ min: 1 })
}, ["instanceId", "itemDefinitionId", "quantity"]);

const weaponInstance = object({
  instanceId: string({ minLength: 1 }),
  weaponDefinitionId: string({ minLength: 1 }),
  upgradeLevel: integer({ min: 0 })
}, ["instanceId", "weaponDefinitionId"]);

const equipmentInstance = object({
  instanceId: string({ minLength: 1 }),
  equipmentDefinitionId: string({ minLength: 1 }),
  upgradeLevel: integer({ min: 0 })
}, ["instanceId", "equipmentDefinitionId"]);

const equipmentAssignment = object({
  slotId: string({ minLength: 1 }),
  instanceType: enumeration(["weapon", "equipment"]),
  instanceId: string({ minLength: 1 })
}, ["slotId", "instanceType", "instanceId"]);

const inventoryState = object({
  itemStacks: array(itemStackInstance),
  weaponInstances: array(weaponInstance),
  equipmentInstances: array(equipmentInstance),
  equipmentAssignments: array(equipmentAssignment)
}, ["itemStacks", "weaponInstances", "equipmentInstances", "equipmentAssignments"]);

const bossPhase = object({
  id: string({ minLength: 1 }),
  name: string({ minLength: 1 }),
  description: string(),
  transitionConditions: array(conditionDescriptor),
  abilityIds: array(string({ minLength: 1 }))
}, ["id", "name"]);

const dialogChoice = object({
  id: string({ minLength: 1 }),
  text: string({ minLength: 1 }),
  nextNodeId: nullableString(),
  requiredActiveSinId: nullableString(),
  conditionMode: enumeration(["all", "any"]),
  conditions: array(conditionDescriptor),
  effects: array(effectDescriptor),
  moralCompassDelta: number(),
  isCritical: boolean(),
  timerSeconds: number({ min: 0 })
}, ["id", "text"]);

const dialogNode = object({
  id: string({ minLength: 1 }),
  speakerType: enumeration(["npc", "companion", "player", "sin_voice", "narrator", "other"]),
  speakerId: nullableString(),
  text: string({ minLength: 1 }),
  portraitId: nullableString(),
  expressionId: nullableString(),
  nextNodeId: nullableString(),
  conditionMode: enumeration(["all", "any"]),
  conditions: array(conditionDescriptor),
  effects: array(effectDescriptor),
  choices: array(dialogChoice)
}, ["id", "speakerType", "text"]);

const questObjective = object({
  id: string({ minLength: 1 }),
  title: string({ minLength: 1 }),
  description: string(),
  objectiveType: string({ minLength: 1 }),
  targetId: nullableString(),
  targetCount: integer({ min: 1 }),
  optional: boolean()
}, ["id", "title", "objectiveType"]);

const questStateObjective = object({
  objectiveId: string({ minLength: 1 }),
  progress: number({ min: 0 }),
  completed: boolean()
}, ["objectiveId", "progress", "completed"]);

const regionProgressState = object({
  regionId: string({ minLength: 1 }),
  visited: boolean(),
  visitedSubAreaIds: array(string({ minLength: 1 })),
  openedChestIds: array(string({ minLength: 1 })),
  defeatedBossIds: array(string({ minLength: 1 })),
  activatedWaypointIds: array(string({ minLength: 1 })),
  deathCount: integer({ min: 0 })
}, ["regionId", "visited"]);

const terrainChange = object({
  id: string({ minLength: 1 }),
  regionId: string({ minLength: 1 }),
  subAreaId: nullableString(),
  x: number(),
  y: number(),
  changeType: enumeration(["placed", "broken", "replaced"]),
  tileDefinitionId: nullableString()
}, ["id", "regionId", "x", "y", "changeType"]);

const bossLearningAssist = object({
  bossId: string({ minLength: 1 }),
  stacks: integer({ min: 0, max: 5 })
}, ["bossId", "stacks"]);

const deathCountByRegion = object({
  regionId: string({ minLength: 1 }),
  count: integer({ min: 0 })
}, ["regionId", "count"]);

const droppedGoldRecovery = object({
  id: string({ minLength: 1 }),
  amount: number({ min: 0 }),
  regionId: string({ minLength: 1 }),
  subAreaId: nullableString(),
  position: vector2
}, ["id", "amount", "regionId", "position"]);

const playerLocation = object({
  regionId: string({ minLength: 1 }),
  subAreaId: nullableString(),
  x: number(),
  y: number(),
  facing: enumeration(["left", "right"])
}, ["regionId", "x", "y"]);

const playerVitals = object({
  hp: object({
    current: number({ min: 0 }),
    max: number({ min: 0 })
  }, ["current", "max"]),
  mp: object({
    current: number({ min: 0 }),
    max: number({ min: 0 })
  }, ["current", "max"])
}, ["hp", "mp"]);

export const ENTITY_SCHEMAS = Object.freeze({
  SinDefinition: object({
    id: string({ minLength: 1 }),
    name: string({ minLength: 1 }),
    auraColor: string({ minLength: 1 }),
    skillName: string({ minLength: 1 }),
    gameplayIdentity: string({ minLength: 1 }),
    description: string()
  }, ["id", "name", "auraColor", "skillName", "gameplayIdentity"]),

  KingdomDefinition: object({
    id: string({ minLength: 1 }),
    name: string({ minLength: 1 }),
    primaryRace: string({ minLength: 1 }),
    regionIds: array(string({ minLength: 1 })),
    description: string()
  }, ["id", "name", "primaryRace", "regionIds"]),

  ConditionDescriptor: conditionDescriptor,
  EffectDescriptor: effectDescriptor,
  AbilityDefinition: abilityDefinition,

  WeaponDefinition: object({
    id: string({ minLength: 1 }),
    name: string({ minLength: 1 }),
    category: enumeration(["blade", "blunt", "polearm", "ranged", "magic", "exotic"]),
    weaponType: string({ minLength: 1 }),
    rank: enumeration(["E", "D", "C", "B", "A", "S", "SS", "SSS", "L"]),
    baseDamage: number({ min: 0 }),
    attackRate: number({ min: 0 }),
    range: number({ min: 0 }),
    description: string(),
    passives: array(abilityDefinition),
    activeSkills: array(abilityDefinition),
    transforms: array(abilityDefinition),
    curses: array(abilityDefinition),
    uniqueProperties: array(string({ minLength: 1 })),
    lootTableIds: array(string({ minLength: 1 }))
  }, ["id", "name", "category", "weaponType", "rank", "baseDamage"]),

  ItemDefinition: object({
    id: string({ minLength: 1 }),
    name: string({ minLength: 1 }),
    category: enumeration(["consumable", "currency", "lore", "key_item", "material"]),
    description: string(),
    rarity: enumeration(["common", "uncommon", "rare", "epic", "legendary"]),
    stackable: boolean(),
    maxStack: integer({ min: 1 }),
    effects: array(effectDescriptor),
    lootTableIds: array(string({ minLength: 1 }))
  }, ["id", "name", "category"]),

  EquipmentDefinition: object({
    id: string({ minLength: 1 }),
    name: string({ minLength: 1 }),
    equipmentType: enumeration(["armor", "accessory"]),
    slotId: string({ minLength: 1 }),
    rank: enumeration(["E", "D", "C", "B", "A", "S", "SS", "SSS", "L"]),
    description: string(),
    statModifiers: object({}, [], { additionalProperties: number() }),
    effects: array(effectDescriptor),
    lootTableIds: array(string({ minLength: 1 }))
  }, ["id", "name", "equipmentType", "slotId"]),

  LootTableDefinition: object({
    id: string({ minLength: 1 }),
    name: string({ minLength: 1 }),
    sourceType: enumeration([
      "common_chest", "hidden_chest", "secret_vault",
      "boss_drop", "legendary_relic", "quest_reward", "world_drop", "other"
    ]),
    weaponRankPool: array(object({
      rank: enumeration(["E", "D", "C", "B", "A", "S", "SS", "SSS", "L"]),
      chance: number({ min: 0, max: 1 })
    }, ["rank", "chance"])),
    noDropChance: number({ min: 0, max: 1 }),
    signatureRewards: array(rewardEntry),
    bonusRewards: array(rewardEntry),
    usesFallbackRankPool: boolean()
  }, ["id", "name", "sourceType"]),

  EnemyDefinition: object({
    id: string({ minLength: 1 }),
    name: string({ minLength: 1 }),
    level: integer({ min: 1 }),
    baseStats: object({
      hp: number({ min: 0 }),
      damage: number({ min: 0 }),
      defense: number({ min: 0 }),
      speed: number({ min: 0 })
    }, ["hp", "damage"]),
    aiStates: array(enumeration([
      "idle", "patrol", "detect_player", "approach",
      "attack", "recover", "stunned", "debuffed", "defeated"
    ])),
    dropTableId: nullableString(),
    spawnSubAreaIds: array(string({ minLength: 1 })),
    experienceReward: number({ min: 0 }),
    tags: array(string({ minLength: 1 }))
  }, ["id", "name", "level", "baseStats"]),

  BossDefinition: object({
    id: string({ minLength: 1 }),
    name: string({ minLength: 1 }),
    tier: enumeration(["world", "kingdom", "the_five", "draven"]),
    level: integer({ min: 1 }),
    baseStats: object({
      hp: number({ min: 0 }),
      damage: number({ min: 0 }),
      defense: number({ min: 0 }),
      speed: number({ min: 0 })
    }, ["hp", "damage"]),
    phases: array(bossPhase, { minItems: 1 }),
    weaknesses: array(string({ minLength: 1 })),
    location: object({
      regionId: string({ minLength: 1 }),
      subAreaId: nullableString(),
      landmarkName: nullableString()
    }, ["regionId"]),
    discoveryHints: array(string()),
    lootTableId: nullableString(),
    rewardRequirements: array(conditionDescriptor),
    isOptional: boolean()
  }, ["id", "name", "tier", "baseStats", "phases", "location"]),

  RegionDefinition: object({
    id: string({ minLength: 1 }),
    name: string({ minLength: 1 }),
    classification: enumeration(["kingdom", "wilderness", "hub", "subregion", "special"]),
    kingdomId: nullableString(),
    parentRegionId: nullableString(),
    recommendedLevelRange: levelRange,
    dangerRating: integer({ min: 1, max: 5 }),
    biomeTags: array(string({ minLength: 1 })),
    subAreaIds: array(string({ minLength: 1 })),
    connections: array(connection),
    musicId: nullableString(),
    ambienceId: nullableString()
  }, ["id", "name", "classification", "kingdomId", "recommendedLevelRange"]),

  SubAreaDefinition: object({
    id: string({ minLength: 1 }),
    name: string({ minLength: 1 }),
    regionId: string({ minLength: 1 }),
    recommendedLevelRange: levelRange,
    dangerRating: integer({ min: 1, max: 5 }),
    chunkIds: array(string({ minLength: 1 })),
    description: string()
  }, ["id", "name", "regionId"]),

  ChunkDefinition: object({
    id: string({ minLength: 1 }),
    regionId: string({ minLength: 1 }),
    subAreaId: nullableString(),
    gridPosition: vector2,
    sizeInTiles: object({
      width: integer({ min: 1 }),
      height: integer({ min: 1 })
    }, ["width", "height"]),
    assetIds: array(string({ minLength: 1 })),
    neighborChunkIds: array(string({ minLength: 1 }))
  }, ["id", "regionId", "gridPosition", "sizeInTiles"]),

  WaypointDefinition: object({
    id: string({ minLength: 1 }),
    name: string({ minLength: 1 }),
    regionId: string({ minLength: 1 }),
    subAreaId: nullableString(),
    position: vector2,
    isFastTravelPoint: boolean()
  }, ["id", "name", "regionId", "position"]),

  ChestDefinition: object({
    id: string({ minLength: 1 }),
    name: string({ minLength: 1 }),
    regionId: string({ minLength: 1 }),
    subAreaId: nullableString(),
    position: vector2,
    chestType: enumeration(["common_chest", "hidden_chest", "secret_vault", "boss_drop", "legendary_relic"]),
    chestRarity: enumeration(["common", "uncommon", "rare", "epic", "legendary"]),
    lootTableId: string({ minLength: 1 }),
    isUnique: boolean()
  }, ["id", "name", "regionId", "position", "chestType", "lootTableId"]),

  NPCDefinition: object({
    id: string({ minLength: 1 }),
    name: string({ minLength: 1 }),
    role: string(),
    regionId: string({ minLength: 1 }),
    subAreaId: nullableString(),
    defaultDisposition: enumeration(["hostile", "neutral", "friendly", "loyal"]),
    dialogIds: array(string({ minLength: 1 })),
    questIds: array(string({ minLength: 1 })),
    tags: array(string({ minLength: 1 }))
  }, ["id", "name", "regionId"]),

  CompanionDefinition: object({
    id: string({ minLength: 1 }),
    name: string({ minLength: 1 }),
    race: string({ minLength: 1 }),
    role: string({ minLength: 1 }),
    homeRegionId: string({ minLength: 1 }),
    homeSubAreaId: nullableString(),
    recruitmentQuestId: string({ minLength: 1 }),
    abilityIds: array(string({ minLength: 1 })),
    personalDialogIds: array(string({ minLength: 1 })),
    canBetray: boolean()
  }, ["id", "name", "race", "role", "homeRegionId", "recruitmentQuestId"]),

  DialogDefinition: object({
    id: string({ minLength: 1 }),
    name: string({ minLength: 1 }),
    startNodeId: string({ minLength: 1 }),
    nodes: array(dialogNode, { minItems: 1 })
  }, ["id", "name", "startNodeId", "nodes"]),

  QuestDefinition: object({
    id: string({ minLength: 1 }),
    name: string({ minLength: 1 }),
    questType: enumeration(["main", "side", "kingdom", "companion", "world"]),
    description: string(),
    giverNpcId: nullableString(),
    prerequisiteQuestIds: array(string({ minLength: 1 })),
    startConditionMode: enumeration(["all", "any"]),
    startConditions: array(conditionDescriptor),
    objectives: array(questObjective, { minItems: 1 }),
    completionConditionMode: enumeration(["all", "any"]),
    completionConditions: array(conditionDescriptor),
    rewards: array(rewardEntry),
    completionEffects: array(effectDescriptor),
    isOptional: boolean()
  }, ["id", "name", "questType", "objectives"]),

  EndingDefinition: object({
    id: string({ minLength: 1 }),
    name: string({ minLength: 1 }),
    endingType: enumeration(["good", "evil", "true"]),
    requirementMode: enumeration(["all", "any"]),
    requirements: array(conditionDescriptor),
    sequenceSceneIds: array(string({ minLength: 1 })),
    epilogueText: string()
  }, ["id", "name", "endingType", "requirementMode", "requirements"]),

  CraftingRecipeDefinition: object({
    id: string({ minLength: 1 }),
    name: string({ minLength: 1 }),
    workstationId: nullableString(),
    ingredients: array(object({
      itemDefinitionId: string({ minLength: 1 }),
      quantity: integer({ min: 1 })
    }, ["itemDefinitionId", "quantity"]), { minItems: 1 }),
    outputs: array(object({
      outputType: enumeration(["item", "equipment", "weapon"]),
      outputId: string({ minLength: 1 }),
      quantity: integer({ min: 1 })
    }, ["outputType", "outputId", "quantity"]), { minItems: 1 }),
    conditions: array(conditionDescriptor)
  }, ["id", "name", "ingredients", "outputs"]),

  TerrainTileDefinition: object({
    id: string({ minLength: 1 }),
    name: string({ minLength: 1 }),
    category: string({ minLength: 1 }),
    breakable: boolean(),
    placeable: boolean(),
    hardness: number({ min: 0 }),
    drops: array(rewardEntry)
  }, ["id", "name", "category", "breakable", "placeable"]),

  PlayerState: object({
    playerId: string({ minLength: 1 }),
    level: integer({ min: 1 }),
    experience: number({ min: 0 }),
    vitals: playerVitals,
    hunger: number({ min: 0 }),
    currencies: object({
      gold: number({ min: 0 }),
      soulShard: number({ min: 0 }),
      voidCrystal: number({ min: 0 }),
      runeFragment: number({ min: 0 }),
      memoryEcho: number({ min: 0 })
    }, ["gold"]),
    sinAlignment,
    activeSinId: string({ minLength: 1 }),
    moralCompass: number(),
    location: playerLocation,
    inventory: inventoryState
  }, ["playerId", "level", "experience", "vitals", "currencies", "sinAlignment", "activeSinId", "moralCompass", "location", "inventory"]),

  NPCState: object({
    npcId: string({ minLength: 1 }),
    disposition: enumeration(["hostile", "neutral", "friendly", "loyal"]),
    flags: jsonObject()
  }, ["npcId", "disposition"]),

  CompanionState: object({
    companionId: string({ minLength: 1 }),
    recruited: boolean(),
    active: boolean(),
    disposition: enumeration(["hostile", "neutral", "friendly", "loyal"]),
    personalQuestCompleted: boolean(),
    flags: jsonObject()
  }, ["companionId", "recruited", "active", "disposition"]),

  QuestState: object({
    questId: string({ minLength: 1 }),
    status: enumeration(["not_started", "active", "completed"]),
    objectiveProgress: array(questStateObjective),
    flags: jsonObject()
  }, ["questId", "status"]),

  WorldState: object({
    worldSeed: nullableString(),
    regionProgress: array(regionProgressState),
    terrainChanges: array(terrainChange),
    npcStates: array({ type: "object", additionalProperties: { type: "json" } }),
    companionStates: array({ type: "object", additionalProperties: { type: "json" } }),
    questStates: array({ type: "object", additionalProperties: { type: "json" } }),
    storyFlags: jsonObject(),
    pendingGoldRecovery: { ...droppedGoldRecovery, nullable: true },
    deathCountByRegion: array(deathCountByRegion),
    bossLearningAssists: array(bossLearningAssist),
    unlockedLoreItemIds: array(string({ minLength: 1 }))
  }, ["regionProgress", "storyFlags"]),

  SaveDocument: object({
    saveFormatVersion: integer({ min: 1 }),
    schemaVersion: integer({ min: 1 }),
    slotId: string({ minLength: 1 }),
    createdAt: string({ minLength: 1 }),
    updatedAt: string({ minLength: 1 }),
    playtimeSeconds: number({ min: 0 }),
    player: { type: "object", additionalProperties: { type: "json" } },
    world: { type: "object", additionalProperties: { type: "json" } }
  }, ["saveFormatVersion", "schemaVersion", "slotId", "createdAt", "updatedAt", "player", "world"])
});

// Reuse the exact state contracts inside WorldState and SaveDocument.
ENTITY_SCHEMAS.WorldState.properties.npcStates.items = ENTITY_SCHEMAS.NPCState;
ENTITY_SCHEMAS.WorldState.properties.companionStates.items = ENTITY_SCHEMAS.CompanionState;
ENTITY_SCHEMAS.WorldState.properties.questStates.items = ENTITY_SCHEMAS.QuestState;
ENTITY_SCHEMAS.SaveDocument.properties.player = ENTITY_SCHEMAS.PlayerState;
ENTITY_SCHEMAS.SaveDocument.properties.world = ENTITY_SCHEMAS.WorldState;

export const DATASET_COLLECTIONS = Object.freeze({
  sins: "SinDefinition",
  kingdoms: "KingdomDefinition",
  weapons: "WeaponDefinition",
  items: "ItemDefinition",
  equipment: "EquipmentDefinition",
  lootTables: "LootTableDefinition",
  enemies: "EnemyDefinition",
  bosses: "BossDefinition",
  regions: "RegionDefinition",
  subAreas: "SubAreaDefinition",
  chunks: "ChunkDefinition",
  waypoints: "WaypointDefinition",
  chests: "ChestDefinition",
  npcs: "NPCDefinition",
  companions: "CompanionDefinition",
  dialogs: "DialogDefinition",
  quests: "QuestDefinition",
  endings: "EndingDefinition",
  recipes: "CraftingRecipeDefinition",
  terrainTiles: "TerrainTileDefinition",
  playerStates: "PlayerState",
  worldStates: "WorldState",
  npcStates: "NPCState",
  companionStates: "CompanionState",
  questStates: "QuestState"
});

export const REFERENCE_RULES = Object.freeze([
  { entityType: "KingdomDefinition", path: "regionIds[]", collections: ["regions"] },
  { entityType: "WeaponDefinition", path: "lootTableIds[]", collections: ["lootTables"] },
  { entityType: "ItemDefinition", path: "lootTableIds[]", collections: ["lootTables"] },
  { entityType: "EquipmentDefinition", path: "lootTableIds[]", collections: ["lootTables"] },
  { entityType: "EnemyDefinition", path: "dropTableId", collections: ["lootTables"], nullable: true },
  { entityType: "EnemyDefinition", path: "spawnSubAreaIds[]", collections: ["subAreas"] },
  { entityType: "BossDefinition", path: "location.regionId", collections: ["regions"] },
  { entityType: "BossDefinition", path: "location.subAreaId", collections: ["subAreas"], nullable: true },
  { entityType: "BossDefinition", path: "lootTableId", collections: ["lootTables"], nullable: true },
  { entityType: "RegionDefinition", path: "kingdomId", collections: ["kingdoms"], nullable: true },
  { entityType: "RegionDefinition", path: "parentRegionId", collections: ["regions"], nullable: true },
  { entityType: "RegionDefinition", path: "subAreaIds[]", collections: ["subAreas"] },
  { entityType: "RegionDefinition", path: "connections[].destinationRegionId", collections: ["regions"] },
  { entityType: "SubAreaDefinition", path: "regionId", collections: ["regions"] },
  { entityType: "SubAreaDefinition", path: "chunkIds[]", collections: ["chunks"] },
  { entityType: "ChunkDefinition", path: "regionId", collections: ["regions"] },
  { entityType: "ChunkDefinition", path: "subAreaId", collections: ["subAreas"], nullable: true },
  { entityType: "ChunkDefinition", path: "neighborChunkIds[]", collections: ["chunks"] },
  { entityType: "WaypointDefinition", path: "regionId", collections: ["regions"] },
  { entityType: "WaypointDefinition", path: "subAreaId", collections: ["subAreas"], nullable: true },
  { entityType: "ChestDefinition", path: "regionId", collections: ["regions"] },
  { entityType: "ChestDefinition", path: "subAreaId", collections: ["subAreas"], nullable: true },
  { entityType: "ChestDefinition", path: "lootTableId", collections: ["lootTables"] },
  { entityType: "NPCDefinition", path: "regionId", collections: ["regions"] },
  { entityType: "NPCDefinition", path: "subAreaId", collections: ["subAreas"], nullable: true },
  { entityType: "NPCDefinition", path: "dialogIds[]", collections: ["dialogs"] },
  { entityType: "DialogDefinition", path: "nodes[].choices[].requiredActiveSinId", collections: ["sins"], nullable: true },
  { entityType: "NPCDefinition", path: "questIds[]", collections: ["quests"] },
  { entityType: "CompanionDefinition", path: "homeRegionId", collections: ["regions"] },
  { entityType: "CompanionDefinition", path: "homeSubAreaId", collections: ["subAreas"], nullable: true },
  { entityType: "CompanionDefinition", path: "recruitmentQuestId", collections: ["quests"] },
  { entityType: "CompanionDefinition", path: "personalDialogIds[]", collections: ["dialogs"] },
  { entityType: "QuestDefinition", path: "giverNpcId", collections: ["npcs"], nullable: true },
  { entityType: "QuestDefinition", path: "prerequisiteQuestIds[]", collections: ["quests"] },
  { entityType: "CraftingRecipeDefinition", path: "ingredients[].itemDefinitionId", collections: ["items"] },
  { entityType: "CraftingRecipeDefinition", path: "outputs[].outputId", collections: ["items", "equipment", "weapons"] },
  { entityType: "LootTableDefinition", path: "signatureRewards[].rewardId", collections: ["items", "equipment", "weapons"] },
  { entityType: "LootTableDefinition", path: "bonusRewards[].rewardId", collections: ["items", "equipment", "weapons"] },
  { entityType: "QuestDefinition", path: "rewards[].rewardId", collections: ["items", "equipment", "weapons"] },
  { entityType: "TerrainTileDefinition", path: "drops[].rewardId", collections: ["items", "equipment", "weapons"] },
  { entityType: "PlayerState", path: "activeSinId", collections: ["sins"] },
  { entityType: "PlayerState", path: "location.regionId", collections: ["regions"] },
  { entityType: "PlayerState", path: "location.subAreaId", collections: ["subAreas"], nullable: true },
  { entityType: "PlayerState", path: "inventory.itemStacks[].itemDefinitionId", collections: ["items"] },
  { entityType: "PlayerState", path: "inventory.weaponInstances[].weaponDefinitionId", collections: ["weapons"] },
  { entityType: "PlayerState", path: "inventory.equipmentInstances[].equipmentDefinitionId", collections: ["equipment"] },
  { entityType: "NPCState", path: "npcId", collections: ["npcs"] },
  { entityType: "CompanionState", path: "companionId", collections: ["companions"] },
  { entityType: "QuestState", path: "questId", collections: ["quests"] },
  { entityType: "WorldState", path: "npcStates[].npcId", collections: ["npcs"] },
  { entityType: "WorldState", path: "companionStates[].companionId", collections: ["companions"] },
  { entityType: "WorldState", path: "questStates[].questId", collections: ["quests"] },
  { entityType: "WorldState", path: "regionProgress[].regionId", collections: ["regions"] },
  { entityType: "WorldState", path: "regionProgress[].openedChestIds[]", collections: ["chests"] },
  { entityType: "WorldState", path: "regionProgress[].defeatedBossIds[]", collections: ["bosses"] },
  { entityType: "WorldState", path: "regionProgress[].activatedWaypointIds[]", collections: ["waypoints"] },
  { entityType: "WorldState", path: "regionProgress[].visitedSubAreaIds[]", collections: ["subAreas"] },
  { entityType: "WorldState", path: "terrainChanges[].regionId", collections: ["regions"] },
  { entityType: "WorldState", path: "terrainChanges[].subAreaId", collections: ["subAreas"], nullable: true },
  { entityType: "WorldState", path: "terrainChanges[].tileDefinitionId", collections: ["terrainTiles"], nullable: true },
  { entityType: "WorldState", path: "pendingGoldRecovery.regionId", collections: ["regions"] },
  { entityType: "WorldState", path: "pendingGoldRecovery.subAreaId", collections: ["subAreas"], nullable: true },
  { entityType: "WorldState", path: "deathCountByRegion[].regionId", collections: ["regions"] },
  { entityType: "WorldState", path: "bossLearningAssists[].bossId", collections: ["bosses"] },
  { entityType: "WorldState", path: "unlockedLoreItemIds[]", collections: ["items"] }
]);

export const SIN_IDS = Object.freeze([
  "pride", "greed", "lust", "sloth", "wrath", "envy", "gluttony"
]);

export const WEAPON_RANKS = Object.freeze([
  "E", "D", "C", "B", "A", "S", "SS", "SSS", "L"
]);

export const WEAPON_CATEGORIES = Object.freeze([
  "blade", "blunt", "polearm", "ranged", "magic", "exotic"
]);
