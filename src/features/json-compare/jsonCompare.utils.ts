import type { JsonValue, JsonObject } from "../../types/json.types";
import type { JsonDifference } from "./jsonCompare.types";

function isJsonObject(value: JsonValue): value is JsonObject {
  if (value === null || Array.isArray(value)) return false;
  return typeof value === "object";
}

export function compareJson(
  oldValue: JsonValue,
  newValue: JsonValue,
  path: string = "$",
): JsonDifference[] {
  if (isJsonObject(oldValue) && isJsonObject(newValue)) {
    const differences: JsonDifference[] = [];
    for (const key of Object.keys(newValue)) {
      const propertyPath = `${path}.${key}`;
      if (!Object.hasOwn(oldValue, key)) {
        differences.push({
          type: "added",
          path: propertyPath,
          newValue: newValue[key],
        });
      } else {
        const propertyDifferences = compareJson(
          oldValue[key],
          newValue[key],
          propertyPath,
        );
        differences.push(...propertyDifferences);
      }
    }

    for (const key of Object.keys(oldValue)) {
      if (!Object.hasOwn(newValue, key)) {
        differences.push({
          type: "removed",
          path: `${path}.${key}`,
          oldValue: oldValue[key],
        });
      }
    }
    return differences;
  }
  if (Array.isArray(oldValue) && Array.isArray(newValue)) {
    const oldLength = oldValue.length;
    const newLength = newValue.length;
    const maxLength = Math.max(oldLength, newLength);
    const differences: JsonDifference[] = [];
    for (let i = 0; i < maxLength; i++) {
      const elementPath = `${path}[${i}]`;
      if (i < oldLength && i < newLength) {
        const elementDifferences = compareJson(
          oldValue[i],
          newValue[i],
          elementPath,
        );
        differences.push(...elementDifferences);
      } else if (i < oldLength) {
        differences.push({
          type: "removed",
          path: elementPath,
          oldValue: oldValue[i],
        });
      } else {
        differences.push({
          type: "added",
          path: elementPath,
          newValue: newValue[i],
        });
      }
    }
    return differences;
  }
  if (oldValue === newValue) return [];

  return [
    {
      type: "modified",
      path,
      oldValue,
      newValue,
    },
  ];
}
