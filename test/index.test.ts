import { describe, expect, it } from "vitest";

import { adjectives, generateUsername, nouns } from "../src";

describe("package entry point", () => {
  it("exports the public API", () => {
    expect(generateUsername).toBeTypeOf("function");
    expect(adjectives).toHaveLength(200);
    expect(nouns).toHaveLength(300);
  });
});
