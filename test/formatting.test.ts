import { describe, expect, it } from "vitest";

import { formatUsernameParts } from "../src/utils/formatting";

describe("formatUsernameParts", () => {
  it.each([
    ["none", "happyriver42"],
    ["dash", "happy-river-42"],
    ["underscore", "happy_river_42"],
    ["dot", "happy.river.42"],
    ["space", "happy river 42"],
  ] as const)("joins parts with the %s separator", (separator, expected) => {
    expect(formatUsernameParts(["happy", "river", "42"], { casing: "lower", separator })).toBe(
      expected,
    );
  });

  it.each([
    ["pascal", "HappyRiver42"],
    ["camel", "happyRiver42"],
    ["lower", "happyriver42"],
    ["upper", "HAPPYRIVER42"],
  ] as const)("applies %s casing", (casing, expected) => {
    expect(formatUsernameParts(["happy", "river", "42"], { casing, separator: "none" })).toBe(
      expected,
    );
  });

  it("returns an empty string when no parts are provided", () => {
    expect(formatUsernameParts([], { casing: "lower", separator: "dash" })).toBe("");
  });
});
