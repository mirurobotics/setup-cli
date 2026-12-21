/** The latest stable Miru CLI version; update it with each release. */
export const LATEST_VERSION = "v0.12.4";

/**
 * Sanitize version to strip whitespace and ensure it has a 'v' prefix
 */
export const sanitize = (version: string): string => {
  version = version.trim();
  if (!version || version.toLowerCase() === "latest") {
    return "latest";
  }
  return `v${version.replace(/^v/i, "")}`;
};

/**
 * The specific version each alias, such as "latest" or a partial version, resolves to
 */
export const ALIASES: Record<string, string> = {
  "": LATEST_VERSION,
  latest: LATEST_VERSION,
  v0: LATEST_VERSION,
  "v0.9": "v0.9.2",
  "v0.10": "v0.10.3",
  "v0.11": "v0.11.1",
  "v0.12": LATEST_VERSION,
};

/** Resolve an alias such as "latest" to its vX.Y.Z version; return others as is. */
export const resolve = (version: string): string => {
  return Object.hasOwn(ALIASES, version) ? ALIASES[version] : version;
};
