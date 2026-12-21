import * as os from "os";

export type DownloadUrlArgs = {
  version: string;
  platform: string;
  arch: string;
};

export class UnsupportedPlatformError extends Error {}

export class UnsupportedArchError extends Error {}

/**
 * Get the name of the release asset for this runner
 */
export const getAssetName = (): string =>
  formatAssetName(mapPlatform(os.platform()), mapArch(os.arch()));

/**
 * Get the download URL for the release corresponding to the given version
 */
export const getDownloadUrl = (version: string): string => {
  return formatDownloadUrl({
    version: version,
    platform: mapPlatform(os.platform()),
    arch: mapArch(os.arch()),
  });
};

/** Format the Miru CLI download URL, under its GitHub release for the version. */
export const formatDownloadUrl = (args: DownloadUrlArgs): string => {
  const { version, platform, arch } = args;
  const filename = formatAssetName(platform, arch);
  return `https://github.com/mirurobotics/cli/releases/download/${version}/${filename}`;
};

/**
 * Format the release asset name for the Miru CLI, e.g. cli_Linux_x86_64.tar.gz
 */
export const formatAssetName = (platform: string, arch: string): string =>
  `cli_${platform}_${arch}.tar.gz`;

/** Map an os.platform() value to its Miru CLI release platform. */
export const mapPlatform = (platform: string): string => {
  const mappings: Record<string, string> = {
    linux: "Linux",
  };
  const mapped = mappings[platform];
  if (!mapped) {
    const supported = Object.keys(mappings).join(", ");
    throw new UnsupportedPlatformError(
      `unsupported platform "${platform}"; the Miru CLI setup action only supports: ${supported}`,
    );
  }
  return mapped;
};

/** Map an os.arch() value to its Miru CLI release architecture. */
export const mapArch = (arch: string): string => {
  const mappings: Record<string, string> = {
    x64: "x86_64",
    arm64: "arm64",
  };
  const mapped = mappings[arch];
  if (!mapped) {
    const supported = Object.keys(mappings).join(", ");
    throw new UnsupportedArchError(
      `unsupported architecture "${arch}"; the Miru CLI setup action only supports: ${supported}`,
    );
  }
  return mapped;
};
