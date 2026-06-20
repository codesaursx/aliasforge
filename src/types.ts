export type UsernameCasing = "pascal" | "camel" | "lower" | "upper";

export type UsernameSeparator = "none" | "dash" | "underscore" | "dot" | "space";

export type GenerateUsernameOptions = {
  /** Separator used between username parts. */
  separator?: UsernameSeparator;
  /** Casing style applied to the generated username. */
  casing?: UsernameCasing;
  /** Number of random digits appended to the username. */
  digits?: number;
  /** Adjective word list used when generating the username. */
  adjectives?: string[];
  /** Noun word list used when generating the username. */
  nouns?: string[];
  /** Random number generator used for deterministic username generation. */
  random?: () => number;
};
