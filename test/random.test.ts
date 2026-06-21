import { describe, expect, it } from "vitest";

import { pickRandom, pickRandomStringNumber } from "../src/utils/random";

describe("pickRandom", () => {
  it("picks the first item when random returns 0", () => {
    expect(pickRandom(["alpha", "bravo", "charlie"], () => 0)).toBe("alpha");
  });

  it("picks the last item when random returns a value close to 1", () => {
    expect(pickRandom(["alpha", "bravo", "charlie"], () => 0.999)).toBe("charlie");
  });

  it("returns the only item from a single-item list", () => {
    expect(pickRandom(["only"], () => 0.5)).toBe("only");
  });

  it("throws when the list is empty", () => {
    expect(() => pickRandom([], () => 0)).toThrow("Cannot pick a random item from an empty list.");
  });

  it.each([-0.1, 1.1, Number.NaN, Number.POSITIVE_INFINITY])(
    "throws when random returns %s",
    (randomValue) => {
      expect(() => pickRandom(["alpha"], () => randomValue)).toThrow(
        "Random function must return a number from 0 to 1.",
      );
    },
  );
});

describe("pickRandomStringNumber", () => {
  it("generates the requested number of digits", () => {
    expect(pickRandomStringNumber(4, () => 0)).toBe("0000");
  });

  it("uses the provided random function", () => {
    expect(pickRandomStringNumber(3, () => 0.9)).toBe("999");
  });

  it("returns an empty string for zero digits", () => {
    expect(pickRandomStringNumber(0, () => 0.5)).toBe("");
  });

  it("safely handles a random value of 1", () => {
    expect(pickRandomStringNumber(2, () => 1)).toBe("99");
  });

  it.each([-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY])("throws when digits is %s", (digits) => {
    expect(() => pickRandomStringNumber(digits, () => 0)).toThrow(
      "Digits must be a non-negative integer.",
    );
  });

  it.each([-0.1, 1.1, Number.NaN, Number.POSITIVE_INFINITY])(
    "throws when random returns %s",
    (randomValue) => {
      expect(() => pickRandomStringNumber(2, () => randomValue)).toThrow(
        "Random function must return a number from 0 to 1.",
      );
    },
  );
});
