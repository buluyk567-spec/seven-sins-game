import {
  DATASET_COLLECTIONS,
  ENTITY_SCHEMAS,
  REFERENCE_RULES
} from "./schema.js";

function isPlainObject(value) {
  if (value === null || typeof value !== "object") return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function isJsonValue(value, visited = new WeakSet()) {
  if (value === null) return true;
  if (typeof value === "string" || typeof value === "boolean") return true;
  if (typeof value === "number") return Number.isFinite(value);
  if (typeof value !== "object") return false;
  if (visited.has(value)) return false;

  visited.add(value);

  if (Array.isArray(value)) {
    const valid = value.every(entry => isJsonValue(entry, visited));
    visited.delete(value);
    return valid;
  }

  if (!isPlainObject(value)) {
    visited.delete(value);
    return false;
  }

  const valid = Object.values(value).every(entry => isJsonValue(entry, visited));
  visited.delete(value);
  return valid;
}

function addError(errors, path, code, message, entityType, entityId) {
  errors.push({
    path: path || "$",
    code,
    message,
    ...(entityType ? { entityType } : {}),
    ...(entityId ? { entityId } : {})
  });
}

function validateNode(schema, value, path, errors, entityType, entityId) {
  if (value === null && schema.nullable === true) return;

  if (value === null || value === undefined) {
    addError(errors, path, "TYPE_MISMATCH", "A non-null value is required.", entityType, entityId);
    return;
  }

  if (schema.type === "json") {
    if (!isJsonValue(value)) {
      addError(errors, path, "INVALID_JSON_VALUE", "Value must be JSON-serializable.", entityType, entityId);
    }
    return;
  }

  if (schema.type === "string") {
    if (typeof value !== "string") {
      addError(errors, path, "TYPE_MISMATCH", "Expected a string.", entityType, entityId);
      return;
    }
    if (schema.minLength !== undefined && value.length < schema.minLength) {
      addError(errors, path, "STRING_TOO_SHORT", "String is shorter than the allowed minimum.", entityType, entityId);
    }
    if (schema.maxLength !== undefined && value.length > schema.maxLength) {
      addError(errors, path, "STRING_TOO_LONG", "String exceeds the allowed maximum length.", entityType, entityId);
    }
    if (schema.enum && !schema.enum.includes(value)) {
      addError(errors, path, "INVALID_ENUM", "Value is not in the allowed list: " + schema.enum.join(", ") + ".", entityType, entityId);
    }
    if (schema.pattern && !new RegExp(schema.pattern).test(value)) {
      addError(errors, path, "PATTERN_MISMATCH", "String does not match the required format.", entityType, entityId);
    }
    return;
  }

  if (schema.type === "number" || schema.type === "integer") {
    if (typeof value !== "number" || !Number.isFinite(value)) {
      addError(errors, path, "TYPE_MISMATCH", "Expected a finite number.", entityType, entityId);
      return;
    }
    if (schema.type === "integer" && !Number.isInteger(value)) {
      addError(errors, path, "INTEGER_REQUIRED", "Expected an integer value.", entityType, entityId);
    }
    if (schema.min !== undefined && value < schema.min) {
      addError(errors, path, "NUMBER_TOO_SMALL", "Value is below the allowed minimum of " + schema.min + ".", entityType, entityId);
    }
    if (schema.max !== undefined && value > schema.max) {
      addError(errors, path, "NUMBER_TOO_LARGE", "Value exceeds the allowed maximum of " + schema.max + ".", entityType, entityId);
    }
    return;
  }

  if (schema.type === "boolean") {
    if (typeof value !== "boolean") {
      addError(errors, path, "TYPE_MISMATCH", "Expected a boolean.", entityType, entityId);
    }
    return;
  }

  if (schema.type === "array") {
    if (!Array.isArray(value)) {
      addError(errors, path, "TYPE_MISMATCH", "Expected an array.", entityType, entityId);
      return;
    }
    if (schema.minItems !== undefined && value.length < schema.minItems) {
      addError(errors, path, "ARRAY_TOO_SHORT", "Array contains fewer items than required.", entityType, entityId);
    }
    if (schema.maxItems !== undefined && value.length > schema.maxItems) {
      addError(errors, path, "ARRAY_TOO_LONG", "Array contains more items than allowed.", entityType, entityId);
    }
    if (schema.uniqueItems === true) {
      const fingerprints = new Set();
      value.forEach((entry, index) => {
        const fingerprint = JSON.stringify(entry);
        if (fingerprints.has(fingerprint)) {
          addError(errors, path + "[" + index + "]", "DUPLICATE_ARRAY_ITEM", "Array items must be unique.", entityType, entityId);
        }
        fingerprints.add(fingerprint);
      });
    }
    value.forEach((entry, index) => {
      validateNode(schema.items || { type: "json" }, entry, path + "[" + index + "]", errors, entityType, entityId);
    });
    return;
  }

  if (schema.type === "object") {
    if (!isPlainObject(value)) {
      addError(errors, path, "TYPE_MISMATCH", "Expected a plain object.", entityType, entityId);
      return;
    }

    const properties = schema.properties || {};
    const required = schema.required || [];

    required.forEach(key => {
      if (!Object.prototype.hasOwnProperty.call(value, key) || value[key] === undefined) {
        addError(errors, path + "." + key, "REQUIRED_FIELD_MISSING", "Required field is missing.", entityType, entityId);
      }
    });

    Object.keys(properties).forEach(key => {
      if (Object.prototype.hasOwnProperty.call(value, key)) {
        validateNode(properties[key], value[key], path + "." + key, errors, entityType, entityId);
      }
    });

    Object.keys(value).forEach(key => {
      if (Object.prototype.hasOwnProperty.call(properties, key)) return;

      if (schema.additionalProperties === false) {
        addError(errors, path + "." + key, "UNKNOWN_FIELD", "Field is not defined by this entity schema.", entityType, entityId);
      } else if (schema.additionalProperties && typeof schema.additionalProperties === "object") {
        validateNode(schema.additionalProperties, value[key], path + "." + key, errors, entityType, entityId);
      } else if (schema.additionalProperties !== true) {
        addError(errors, path + "." + key, "UNKNOWN_FIELD", "Additional fields are not allowed.", entityType, entityId);
      } else if (!isJsonValue(value[key])) {
        addError(errors, path + "." + key, "INVALID_JSON_VALUE", "Additional field must contain JSON-compatible data.", entityType, entityId);
      }
    });
    return;
  }

  addError(errors, path, "UNKNOWN_SCHEMA_TYPE", "Unsupported schema type: " + String(schema.type), entityType, entityId);
}

function checkUniqueIds(values, path, entityType, errors) {
  const seen = new Map();

  values.forEach((value, index) => {
    if (!value) return;
    const identity = value.id || value.playerId || value.npcId || value.companionId || value.questId;
    if (typeof identity !== "string" || identity.length === 0) return;
    if (seen.has(identity)) {
      addError(
        errors,
        path + "[" + index + "]." + (value.id ? "id" : "identity"),
        "DUPLICATE_ID",
        "ID " + identity + " is already used at index " + seen.get(identity) + ".",
        entityType,
        identity
      );
    } else {
      seen.set(identity, index);
    }
  });
}

function checkUniqueValues(values, path, errors, entityType, entityId) {
  const seen = new Set();
  values.forEach((value, index) => {
    if (seen.has(value)) {
      addError(errors, path + "[" + index + "]", "DUPLICATE_REFERENCE", "Duplicate value: " + value + ".", entityType, entityId);
    }
    seen.add(value);
  });
}

function validateSpecialRules(entityType, value, errors) {
  const entityId = value && (value.id || value.playerId || value.questId);

  if (entityType === "PlayerState" && value.vitals) {
    ["hp", "mp"].forEach(resource => {
      const current = value.vitals[resource] && value.vitals[resource].current;
      const max = value.vitals[resource] && value.vitals[resource].max;
      if (typeof current === "number" && typeof max === "number" && current > max) {
        addError(
          errors,
          "vitals." + resource + ".current",
          "CURRENT_EXCEEDS_MAX",
          "Current " + resource.toUpperCase() + " cannot exceed its maximum.",
          entityType,
          entityId
        );
      }
    });

    if (value.inventory) {
      const inventory = value.inventory;
      const instanceIds = new Set();
      const instanceKinds = new Map();

      [
        ["itemStacks", "item"],
        ["weaponInstances", "weapon"],
        ["equipmentInstances", "equipment"]
      ].forEach(([collection, kind]) => {
        (inventory[collection] || []).forEach((entry, index) => {
          if (!entry || typeof entry.instanceId !== "string") return;
          if (instanceIds.has(entry.instanceId)) {
            addError(
              errors,
              "inventory." + collection + "[" + index + "].instanceId",
              "DUPLICATE_INSTANCE_ID",
              "Owned inventory instance IDs must be unique.",
              entityType,
              entityId
            );
          }
          instanceIds.add(entry.instanceId);
          instanceKinds.set(entry.instanceId, kind);
        });
      });

      const assignedSlots = new Set();
      (inventory.equipmentAssignments || []).forEach((assignment, index) => {
        if (!assignment) return;
        if (assignedSlots.has(assignment.slotId)) {
          addError(
            errors,
            "inventory.equipmentAssignments[" + index + "].slotId",
            "DUPLICATE_EQUIPMENT_SLOT",
            "Only one instance may be assigned to the same equipment slot.",
            entityType,
            entityId
          );
        }
        assignedSlots.add(assignment.slotId);

        const expectedKind = assignment.instanceType;
        const actualKind = instanceKinds.get(assignment.instanceId);
        if (!actualKind) {
          addError(
            errors,
            "inventory.equipmentAssignments[" + index + "].instanceId",
            "INSTANCE_NOT_OWNED",
            "Assigned equipment instance is not present in the player's inventory.",
            entityType,
            entityId
          );
        } else if (actualKind !== expectedKind) {
          addError(
            errors,
            "inventory.equipmentAssignments[" + index + "].instanceType",
            "INSTANCE_TYPE_MISMATCH",
            "Assignment type does not match the referenced inventory instance.",
            entityType,
            entityId
          );
        }
      });
    }
  }

  if (entityType === "CompanionState" && value.active === true && value.recruited !== true) {
    addError(
      errors,
      "active",
      "ACTIVE_COMPANION_NOT_RECRUITED",
      "A companion cannot be active in the party before being recruited.",
      entityType,
      entityId
    );
  }

  if (entityType === "RegionDefinition" && value.recommendedLevelRange) {
    const range = value.recommendedLevelRange;
    if (typeof range.min === "number" && typeof range.max === "number" && range.min > range.max) {
      addError(errors, "recommendedLevelRange", "INVALID_RANGE", "Recommended level minimum cannot exceed maximum.", entityType, entityId);
    }
  }

  if (entityType === "SubAreaDefinition" && value.recommendedLevelRange) {
    const range = value.recommendedLevelRange;
    if (typeof range.min === "number" && typeof range.max === "number" && range.min > range.max) {
      addError(errors, "recommendedLevelRange", "INVALID_RANGE", "Recommended level minimum cannot exceed maximum.", entityType, entityId);
    }
  }

  if (entityType === "LootTableDefinition" && Array.isArray(value.weaponRankPool)) {
    const seenRanks = new Set();
    value.weaponRankPool.forEach((entry, index) => {
      if (!entry || typeof entry.rank !== "string") return;
      if (seenRanks.has(entry.rank)) {
        addError(errors, "weaponRankPool[" + index + "].rank", "DUPLICATE_RANK_POOL", "A weapon rank may appear only once in a rank pool.", entityType, entityId);
      }
      seenRanks.add(entry.rank);
    });

    if (value.noDropChance !== undefined) {
      const rankChanceTotal = value.weaponRankPool.reduce(
        (total, entry) => total + (entry && typeof entry.chance === "number" ? entry.chance : 0),
        0
      );
      const combinedChance = rankChanceTotal + value.noDropChance;
      if (Math.abs(combinedChance - 1) > 0.001) {
        addError(
          errors,
          "weaponRankPool",
          "LOOT_CHANCES_MUST_TOTAL_ONE",
          "Weapon rank chances plus no-drop chance must total 1 when noDropChance is specified.",
          entityType,
          entityId
        );
      }
    }
  }

  if (entityType === "DialogDefinition" && Array.isArray(value.nodes)) {
    const nodeIds = new Set(value.nodes.map(node => node && node.id).filter(Boolean));
    const seen = new Set();

    value.nodes.forEach((node, index) => {
      if (!node) return;
      if (seen.has(node.id)) {
        addError(errors, "nodes[" + index + "].id", "DUPLICATE_NODE_ID", "Dialog node IDs must be unique within a dialog.", entityType, entityId);
      }
      seen.add(node.id);

      if (node.nextNodeId && !nodeIds.has(node.nextNodeId)) {
        addError(errors, "nodes[" + index + "].nextNodeId", "DIALOG_NODE_NOT_FOUND", "Next node does not exist in this dialog.", entityType, entityId);
      }

      (node.choices || []).forEach((choice, choiceIndex) => {
        if (choice && choice.nextNodeId && !nodeIds.has(choice.nextNodeId)) {
          addError(
            errors,
            "nodes[" + index + "].choices[" + choiceIndex + "].nextNodeId",
            "DIALOG_NODE_NOT_FOUND",
            "Choice destination does not exist in this dialog.",
            entityType,
            entityId
          );
        }
      });
    });

    if (typeof value.startNodeId === "string" && !nodeIds.has(value.startNodeId)) {
      addError(errors, "startNodeId", "DIALOG_NODE_NOT_FOUND", "Start node does not exist in this dialog.", entityType, entityId);
    }
  }

  if (entityType === "QuestDefinition" && Array.isArray(value.objectives)) {
    checkUniqueValues(
      value.objectives.map(objective => objective && objective.id).filter(Boolean),
      "objectives",
      errors,
      entityType,
      entityId
    );
  }

  if (entityType === "WorldState" && Array.isArray(value.regionProgress)) {
    checkUniqueValues(
      value.regionProgress.map(entry => entry && entry.regionId).filter(Boolean),
      "regionProgress",
      errors,
      entityType,
      entityId
    );
  }
}

function getPathMatches(root, path) {
  const segments = path.split(".");
  let matches = [{ value: root, path: "" }];

  segments.forEach(segment => {
    const isArraySegment = segment.endsWith("[]");
    const key = isArraySegment ? segment.slice(0, -2) : segment;
    const next = [];

    matches.forEach(match => {
      const container = match.value;
      if (container === null || container === undefined || !Object.prototype.hasOwnProperty.call(container, key)) return;

      const child = container[key];
      const childPath = match.path ? match.path + "." + key : key;

      if (isArraySegment) {
        if (!Array.isArray(child)) return;
        child.forEach((item, index) => {
          next.push({ value: item, path: childPath + "[" + index + "]" });
        });
      } else {
        next.push({ value: child, path: childPath });
      }
    });

    matches = next;
  });

  return matches;
}

/**
 * Validate one entity against its declared contract.
 * Returns { valid, errors } and never mutates the input.
 */
export function validateEntity(entityType, value) {
  const schema = ENTITY_SCHEMAS[entityType];
  const errors = [];

  if (!schema) {
    addError(errors, "$", "UNKNOWN_ENTITY_TYPE", "No schema is registered for entity type: " + entityType + ".");
    return { valid: false, errors };
  }

  const entityId = value && (value.id || value.playerId || value.questId);
  validateNode(schema, value, "$", errors, entityType, entityId);

  if (value && typeof value === "object") {
    validateSpecialRules(entityType, value, errors);
  }

  return { valid: errors.length === 0, errors };
}

/**
 * Validate a package of catalog collections and their cross-references.
 *
 * Expected shape:
 * {
 *   weapons: [], items: [], regions: [], subAreas: [], ...
 * }
 *
 * A reference check is performed when its target collection(s) are supplied.
 * This allows domain catalogs to be validated independently during authoring.
 */
export function validateDataset(dataset) {
  const errors = [];

  if (!isPlainObject(dataset)) {
    addError(errors, "$", "DATASET_MUST_BE_OBJECT", "Dataset must be a plain object.");
    return { valid: false, errors, summary: { collectionCount: 0, entityCount: 0 } };
  }

  const collectionsByType = {};
  const entityCountByCollection = {};
  let entityCount = 0;

  Object.entries(DATASET_COLLECTIONS).forEach(([collectionName, entityType]) => {
    if (!Object.prototype.hasOwnProperty.call(dataset, collectionName)) return;

    const values = dataset[collectionName];
    if (!Array.isArray(values)) {
      addError(errors, collectionName, "COLLECTION_MUST_BE_ARRAY", "Dataset collection must be an array.", entityType);
      return;
    }

    collectionsByType[entityType] = values;
    entityCountByCollection[collectionName] = values.length;
    entityCount += values.length;

    values.forEach((value, index) => {
      const result = validateEntity(entityType, value);
      result.errors.forEach(error => {
        errors.push({
          ...error,
          path: collectionName + "[" + index + "]" + (error.path === "$" ? "" : error.path.slice(1))
        });
      });
    });

    checkUniqueIds(values, collectionName, entityType, errors);
  });

  REFERENCE_RULES.forEach(rule => {
    const sourceCollection = Object.keys(DATASET_COLLECTIONS).find(
      collectionName => DATASET_COLLECTIONS[collectionName] === rule.entityType
    );
    if (!sourceCollection || !Array.isArray(dataset[sourceCollection])) return;

    const allTargetCollectionsProvided = rule.collections.every(
      collectionName => Array.isArray(dataset[collectionName])
    );
    if (!allTargetCollectionsProvided) return;

    const targetIds = new Set();
    rule.collections.forEach(collectionName => {
      dataset[collectionName].forEach(target => {
        if (target && typeof target.id === "string") targetIds.add(target.id);
      });
    });

    dataset[sourceCollection].forEach((source, index) => {
      if (!source || typeof source !== "object") return;
      const sourceId = source.id;
      getPathMatches(source, rule.path).forEach(match => {
        if (match.value === null && rule.nullable === true) return;
        if (match.value === undefined || match.value === null || match.value === "") return;
        if (typeof match.value !== "string") return;

        if (!targetIds.has(match.value)) {
          addError(
            errors,
            sourceCollection + "[" + index + "]." + match.path,
            "REFERENCE_NOT_FOUND",
            "Referenced ID " + match.value + " was not found in: " + rule.collections.join(", ") + ".",
            rule.entityType,
            sourceId
          );
        }
      });
    });
  });

  return {
    valid: errors.length === 0,
    errors,
    summary: {
      collectionCount: Object.keys(entityCountByCollection).length,
      entityCount,
      collections: entityCountByCollection
    }
  };
}
