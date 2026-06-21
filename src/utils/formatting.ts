import type { UsernameCasing, UsernameSeparator } from "../types";

type FormatUsernamePartsOptions = {
  casing: UsernameCasing;
  separator: UsernameSeparator;
};

const separators: Record<UsernameSeparator, string> = {
  none: "",
  dash: "-",
  underscore: "_",
  dot: ".",
  space: " ",
};

/**
 * Joins username parts with the requested separator and applies the requested casing.
 *
 * @param parts - String parts to format into a username.
 * @param options - Formatting options for casing and separator.
 * @returns The formatted username string.
 */
export function formatUsernameParts(
  parts: readonly string[],
  options: FormatUsernamePartsOptions,
): string {
  const separator = separators[options.separator];
  const value = parts.join(separator);

  switch (options.casing) {
    case "pascal":
      return parts.map((part) => capitalize(part.toLowerCase())).join(separator);
    case "camel": {
      const [firstPart, ...remainingParts] = parts;

      return [
        firstPart?.toLowerCase() ?? "",
        ...remainingParts.map((part) => capitalize(part.toLowerCase())),
      ].join(separator);
    }
    case "lower":
      return value.toLowerCase();
    case "upper":
      return value.toUpperCase();
  }
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
