/**
 * Picks a random item from the provided list.
 *
 * @param list - List of items to pick from.
 * @param random - Optional random number generator. Defaults to `Math.random`.
 * @returns A random item from the list.
 * @throws If the provided list is empty.
 */
export function pickRandom<T>(list: readonly T[], random: () => number = Math.random): T {
  if (list.length === 0) {
    throw new Error("Cannot pick a random item from an empty list.");
  }

  const index = Math.min(Math.floor(random() * list.length), list.length - 1);

  return list[index]!;
}

/**
 * Generates a random numeric string with the requested number of digits.
 *
 * @param digits - Amount of digits the generated string should contain.
 * @param random - Optional random number generator. Defaults to `Math.random`.
 * @returns A random numeric string with the requested number of digits.
 */
export function pickRandomStringNumber(digits: number, random: () => number = Math.random): string {
  return Array.from({ length: digits }, () => Math.min(Math.floor(random() * 10), 9)).join("");
}
