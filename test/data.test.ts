import { describe, expect, it } from "vitest";

import { adjectives, nouns } from "../src";

function expectUniqueLowercaseWords(words: readonly string[], expectedLength: number) {
  expect(words).toHaveLength(expectedLength);
  expect(new Set(words).size).toBe(words.length);

  for (const word of words) {
    expect(word).toMatch(/^[a-z]+$/);
  }
}

describe("data", () => {
  it("exports 200 unique lowercase adjectives", () => {
    expectUniqueLowercaseWords(adjectives, 200);
  });

  it("exports 300 unique lowercase nouns", () => {
    expectUniqueLowercaseWords(nouns, 300);
  });
});
