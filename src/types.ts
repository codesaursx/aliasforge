export type UsernameCasing = "pascal" | "camel" | "lower" | "upper";

export type UsernameSeparator = "none" | "dash" | "underscore" | "dot" | "space";

export type GenerateUsernameOptions = {
  /** Separator used between username parts. */
  separator?: UsernameSeparator;
  /** Casing style applied to the generated username. */
  casing?: UsernameCasing;
  /** Number of random digits appended to the username. Must be a non-negative integer. */
  digits?: number;
  /** Adjective word list used when generating the username. */
  adjectives?: readonly string[];
  /** Noun word list used when generating the username. */
  nouns?: readonly string[];
  /** Random number generator used for deterministic username generation. Must return a number from 0 to 1. */
  random?: () => number;
};
