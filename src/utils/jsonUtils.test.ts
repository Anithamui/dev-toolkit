import { describe, it, expect } from "vitest";
import { parseJson } from "./jsonUtils";

describe("parseJson", () => {
  it("should succesfully parse a valid JSON object", () => {
    const inputJson = '{"name":"Anitha"}';
    const result = parseJson(inputJson);
    expect(result).toEqual({ success: true, data: { name: "Anitha" } });
  });
  it("should succesfully parse a valid JSON array", () => {
    const inputJson = "[1,2,3]";
    const result = parseJson(inputJson);
    expect(result).toEqual({ success: true, data: [1, 2, 3] });
  });
  it("should reject invalid JSON", () => {
    const inputJson = '{"name":}';
    const result = parseJson(inputJson);
    expect(result).toEqual({
      success: false,
      message: expect.stringContaining("Invalid JSON"),
    });
  });
  it("should reject empty input", () => {
    const inputJson = "";
    const result = parseJson(inputJson);
    expect(result).toEqual({ success: false, message: "Please enter JSON" });
  });
  it("should reject whitespace input", () => {
    const inputJson = " ";
    const result = parseJson(inputJson);
    expect(result).toEqual({ success: false, message: "Please enter JSON" });
  });
});
