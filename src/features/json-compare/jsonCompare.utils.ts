import type { JsonDifference, JsonValue } from "./jsonCompare.types";

export function compareJson(
  oldValue: JsonValue,
  newValue: JsonValue,
  path: string = "$",
): JsonDifference[] {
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
