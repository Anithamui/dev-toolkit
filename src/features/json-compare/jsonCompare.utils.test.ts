import { describe, expect, it } from "vitest";
import { compareJson } from "./jsonCompare.utils";

describe("compareJson", () => {
  it("should return an empty array when primitive values are equal", () => {
    const result = compareJson(10, 10);
    expect(result).toEqual([]);
  });
  it("should return a modified difference when primitive values have different types", () => {
    const result = compareJson(20, "20");
    expect(result).toEqual([
      {
        type: "modified",
        path: "$",
        oldValue: 20,
        newValue: "20",
      },
    ]);
  });

  it("should return a modified difference when primitive values of the same type are different", () => {
    const result = compareJson(10, 20);
    expect(result).toEqual([
      {
        type: "modified",
        path: "$",
        oldValue: 10,
        newValue: 20,
      },
    ]);
  });
  it("should return an empty array when both values are null", () => {
    const result = compareJson(null, null);
    expect(result).toEqual([]);
  });
  it("should use the provided path when reporting a difference", () => {
    const result = compareJson(10, 20, "$.age");
    expect(result).toEqual([
      {
        type: "modified",
        path: "$.age",
        oldValue: 10,
        newValue: 20,
      },
    ]);
  });
});
