/**
 * Picks a random item from the provided list.
 *
 * @param list - List of items to pick from.
 * @param random - Optional random number generator. Defaults to `Math.random`.
 * @returns A random item from the list.
 * @throws If the provided list is empty or the random function returns an invalid value.
 */
export function pickRandom<T>(list: readonly T[], random: () => number = Math.random): T {
  if (list.length === 0) {
    throw new Error("Cannot pick a random item from an empty list.");
  }

  const randomValue = getRandomValue(random);
  const index = Math.min(Math.floor(randomValue * list.length), list.length - 1);

  return list[index]!;
}

/**
 * Generates a random numeric string with the requested number of digits.
 *
 * @param digits - Amount of digits the generated string should contain.
 * @param random - Optional random number generator. Defaults to `Math.random`.
 * @returns A random numeric string with the requested number of digits.
 * @throws If digits is not a non-negative integer or the random function returns an invalid value.
 */
export function pickRandomStringNumber(digits: number, random: () => number = Math.random): string {
  if (!Number.isInteger(digits) || digits < 0) {
    throw new Error("Digits must be a non-negative integer.");
  }

  return Array.from({ length: digits }, () =>
    Math.min(Math.floor(getRandomValue(random) * 10), 9),
  ).join("");
}

function getRandomValue(random: () => number): number {
  const value = random();

  if (!Number.isFinite(value) || value < 0 || value > 1) {
    throw new Error("Random function must return a number from 0 to 1.");
  }

  return value;
}
