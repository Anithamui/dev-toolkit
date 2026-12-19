import { describe, expect, it } from "vitest";
import { compareJson } from "./jsonCompare.utils";
import type { JsonValue } from "../../types/json.types";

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
  it("should return an empty array when both objects are empty", () => {
    const oldValue = {};
    const newValue = {};

    const result = compareJson(oldValue, newValue);
    expect(result).toEqual([]);
  });
  it("should return an empty array when objects have identical properties in different order", () => {
    const oldValue = { name: "Anitha", age: 30 };
    const newValue = { age: 30, name: "Anitha" };

    const result = compareJson(oldValue, newValue);
    expect(result).toEqual([]);
  });
  it("should return an added difference when a new property is introduced", () => {
    const oldValue = { name: "Anitha" };
    const newValue = { name: "Anitha", age: 30 };

    const result = compareJson(oldValue, newValue);
    expect(result).toEqual([
      {
        type: "added",
        path: "$.age",
        newValue: 30,
      },
    ]);
  });
  it("should return a removed difference when an existing property is removed", () => {
    const newValue = { name: "Anitha" };
    const oldValue = { name: "Anitha", age: 30 };

    const result = compareJson(oldValue, newValue);
    expect(result).toEqual([
      {
        type: "removed",
        path: "$.age",
        oldValue: 30,
      },
    ]);
  });
  it("should return a removed difference when an existing property is removedshould return a modified difference when an existing property changes from false to true", () => {
    const oldValue = { active: false };
    const newValue = { active: true };
    const result = compareJson(oldValue, newValue);
    expect(result).toEqual([
      {
        type: "modified",
        path: "$.active",
        oldValue: false,
        newValue: true,
      },
    ]);
  });
  it("should return an empty array when nested objects have identical values", () => {
    const oldValue = {
      user: {
        name: "Anitha",
        address: {
          city: "Toronto",
        },
      },
    };
    const newValue = {
      user: {
        name: "Anitha",
        address: {
          city: "Toronto",
        },
      },
    };
    const result = compareJson(oldValue, newValue);
    expect(result).toEqual([]);
  });
  it("should return added, removed and modified differences with correct nested paths", () => {
    const oldValue = {
      user: {
        name: "Anitha",
        age: 30,
        active: true,
      },
    };

    const newValue = {
      user: {
        name: "Anitha",
        age: 31,
        city: "Toronto",
      },
    };
    const result = compareJson(oldValue, newValue);
    expect(result).toEqual([
      {
        type: "modified",
        path: "$.user.age",
        oldValue: 30,
        newValue: 31,
      },
      {
        type: "added",
        path: "$.user.city",
        newValue: "Toronto",
      },
      {
        type: "removed",
        path: "$.user.active",
        oldValue: true,
      },
    ]);
  });
  it("should return a modified difference when an object is replaced by a primitive value", () => {
    const oldValue = { name: "Anitha" };
    const newValue = "Anitha";

    const result = compareJson(oldValue, newValue);
    expect(result).toEqual([
      {
        type: "modified",
        path: "$",
        oldValue: { name: "Anitha" },
        newValue: "Anitha",
      },
    ]);
  });
  it("should return an empty array when both arrays are empty", () => {
    const oldValue: JsonValue = [];
    const newValue: JsonValue = [];

    const result = compareJson(oldValue, newValue);
    expect(result).toEqual([]);
  });
  it("should return an empty array when arrays contain identical values", () => {
    const oldValue = [10, false, null, { age: 30 }, [1, 2]];
    const newValue = [10, false, null, { age: 30 }, [1, 2]];

    const result = compareJson(oldValue, newValue);
    expect(result).toEqual([]);
  });
  it("should return added differences when new elements are appended", () => {
    const oldValue = [10, 20];
    const newValue = [10, 20, 30, 40];

    const result = compareJson(oldValue, newValue);
    expect(result).toEqual([
      {
        type: "added",
        path: "$[2]",
        newValue: 30,
      },
      {
        type: "added",
        path: "$[3]",
        newValue: 40,
      },
    ]);
  });
  it("should return removed differences when elements are removed from the end", () => {
    const oldValue = [10, 20, 30, 40];
    const newValue = [10, 20];

    const result = compareJson(oldValue, newValue);
    expect(result).toEqual([
      {
        type: "removed",
        path: "$[2]",
        oldValue: 30,
      },
      {
        type: "removed",
        path: "$[3]",
        oldValue: 40,
      },
    ]);
  });
  it("should return modified and added differences when array values change and new elements are appended", () => {
    const oldValue = [false, 0, null, ""];
    const newValue = [true, 10, null, "", 50];

    const result = compareJson(oldValue, newValue);
    expect(result).toEqual([
      {
        type: "modified",
        path: "$[0]",
        oldValue: false,
        newValue: true,
      },
      {
        type: "modified",
        path: "$[1]",
        oldValue: 0,
        newValue: 10,
      },
      {
        type: "added",
        path: "$[4]",
        newValue: 50,
      },
    ]);
  });
  it("should return modified differences when array elements are reordered", () => {
    const oldValue = [10, 20];
    const newValue = [20, 10];

    const result = compareJson(oldValue, newValue);
    expect(result).toEqual([
      {
        type: "modified",
        path: "$[0]",
        oldValue: 10,
        newValue: 20,
      },
      {
        type: "modified",
        path: "$[1]",
        oldValue: 20,
        newValue: 10,
      },
    ]);
  });
  it("should return differences with correct paths for nested arrays and objects", () => {
    const oldValue = {
      users: [
        {
          name: "Anitha",
          scores: [10, 20],
        },
      ],
    };

    const newValue = {
      users: [
        {
          name: "Anitha",
          scores: [10, 25, 30],
        },
      ],
    };
    const result = compareJson(oldValue, newValue);
    expect(result).toEqual([
      {
        type: "modified",
        path: "$.users[0].scores[1]",
        oldValue: 20,
        newValue: 25,
      },
      {
        type: "added",
        path: "$.users[0].scores[2]",
        newValue: 30,
      },
    ]);
  });
  it("should return a modified difference when an array is replaced by a different value type", () => {
    const oldValue = [10, 20];
    const newValue = null;

    const result = compareJson(oldValue, newValue);
    expect(result).toEqual([
      {
        type: "modified",
        path: "$",
        oldValue: [10, 20],
        newValue: null,
      },
    ]);
  });
});
