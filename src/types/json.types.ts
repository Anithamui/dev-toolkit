export type JsonObject = { [key: string]: JsonValue };

export type JsonValue =
  | number
  | string
  | boolean
  | null
  | Array<JsonValue>
  | JsonObject;
