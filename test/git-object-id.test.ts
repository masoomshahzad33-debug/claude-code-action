import { describe, expect, test } from "bun:test";
import { isValidGitObjectId } from "../src/github/operations/branch";

describe("isValidGitObjectId", () => {
  test("accepts a 40-character lowercase SHA-1 object ID", () => {
    expect(isValidGitObjectId("a".repeat(40))).toBe(true);
  });

  test("accepts a 64-character lowercase SHA-256 object ID", () => {
    expect(isValidGitObjectId("b".repeat(64))).toBe(true);
  });

  test("rejects unsupported lengths", () => {
    expect(isValidGitObjectId("a".repeat(39))).toBe(false);
    expect(isValidGitObjectId("a".repeat(41))).toBe(false);
    expect(isValidGitObjectId("a".repeat(63))).toBe(false);
    expect(isValidGitObjectId("a".repeat(65))).toBe(false);
  });

  test("rejects uppercase and non-hexadecimal characters", () => {
    expect(isValidGitObjectId("A".repeat(40))).toBe(false);
    expect(isValidGitObjectId("g".repeat(40))).toBe(false);
    expect(isValidGitObjectId("z".repeat(64))).toBe(false);
  });

  test("rejects empty, whitespace-padded, and newline-terminated values", () => {
    expect(isValidGitObjectId("")).toBe(false);
    expect(isValidGitObjectId(" " + "a".repeat(40))).toBe(false);
    expect(isValidGitObjectId("a".repeat(40) + "\n")).toBe(false);
  });
});
