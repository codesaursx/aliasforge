import { describe, expect, it } from "vitest";

import { generateUsername } from "../src";

describe("generateUsername", () => {
  it("generates a username with the default options", () => {
    expect(generateUsername({})).toMatch(/^[A-Z][a-z]+[A-Z][a-z]+\d{2}$/);
  });

  it.each([
    ["none", "calmlake00"],
    ["dash", "calm-lake-00"],
    ["underscore", "calm_lake_00"],
    ["dot", "calm.lake.00"],
    ["space", "calm lake 00"],
  ] as const)("supports the %s separator", (separator, expected) => {
    expect(
      generateUsername({
        adjectives: ["calm"],
        nouns: ["lake"],
        separator,
        casing: "lower",
        digits: 2,
        random: () => 0,
      }),
    ).toBe(expected);
  });

  it.each([
    ["pascal", "CalmLake00"],
    ["camel", "calmLake00"],
    ["lower", "calmlake00"],
    ["upper", "CALMLAKE00"],
  ] as const)("supports %s casing", (casing, expected) => {
    expect(
      generateUsername({
        adjectives: ["calm"],
        nouns: ["lake"],
        separator: "none",
        casing,
        digits: 2,
        random: () => 0,
      }),
    ).toBe(expected);
  });

  it("uses custom adjective and noun lists", () => {
    expect(
      generateUsername({
        adjectives: ["quiet"],
        nouns: ["forest"],
        separator: "none",
        casing: "pascal",
        digits: 2,
        random: () => 0,
      }),
    ).toBe("QuietForest00");
  });

  it("uses the provided random function for words and digits", () => {
    expect(
      generateUsername({
        adjectives: ["first", "last"],
        nouns: ["start", "end"],
        separator: "none",
        casing: "pascal",
        digits: 3,
        random: () => 0.999,
      }),
    ).toBe("LastEnd999");
  });

  it.each([
    [0, "CalmLake"],
    [1, "CalmLake0"],
    [5, "CalmLake00000"],
  ])("generates %i trailing digits", (digits, expected) => {
    expect(
      generateUsername({
        adjectives: ["calm"],
        nouns: ["lake"],
        separator: "none",
        casing: "pascal",
        digits,
        random: () => 0,
      }),
    ).toBe(expected);
  });
});
