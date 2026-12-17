export type JsonObject = { [key: string]: JsonValue };

export type JsonValue =
  | number
  | string
  | boolean
  | null
  | Array<JsonValue>
  | JsonObject;

interface AddedDifference {
  type: "added";
  path: string;
  newValue: JsonValue;
}
interface RemovedDifference {
  type: "removed";
  path: string;
  oldValue: JsonValue;
}

interface ModifiedDifference {
  type: "modified";
  path: string;
  oldValue: JsonValue;
  newValue: JsonValue;
}

export type JsonDifference =
  | AddedDifference
  | RemovedDifference
  | ModifiedDifference;
