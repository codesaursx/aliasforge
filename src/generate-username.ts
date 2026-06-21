import { adjectives as defaultAdjectives } from "./data/adjectives";
import { nouns as defaultNouns } from "./data/nouns";
import type { GenerateUsernameOptions } from "./types";
import { formatUsernameParts } from "./utils/formatting";
import { pickRandom, pickRandomStringNumber } from "./utils/random";

export const generateUsername = (options: GenerateUsernameOptions = {}): string => {
  const {
    separator = "none",
    casing = "pascal",
    digits = 2,
    adjectives = defaultAdjectives,
    nouns = defaultNouns,
    random,
  } = options;

  const adjective = pickRandom(adjectives, random);
  const noun = pickRandom(nouns, random);
  const number = pickRandomStringNumber(digits, random);
  const parts = number.length > 0 ? [adjective, noun, number] : [adjective, noun];

  return formatUsernameParts(parts, { separator, casing });
};
