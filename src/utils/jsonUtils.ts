import type { JsonValue } from "../types/json.types";

type ParsedResult =
  | { success: true; data: JsonValue }
  | { success: false; message: string };

export const parseJson = (input: string): ParsedResult => {
  if (!input.trim()) return { success: false, message: "Please enter JSON" };
  try {
    const parsedValue = JSON.parse(input);
    return { success: true, data: parsedValue };
  } catch (err) {
    if (err instanceof Error) {
      return { success: false, message: `Invalid JSON: ${err.message}` };
    }
    return { success: false, message: "Invalid JSON" };
  }
};
