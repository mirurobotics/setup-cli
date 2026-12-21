import * as crypto from "crypto";
import * as fs from "fs";

import table from "./checksums.json" with { type: "json" };

type LinuxAsset = "cli_Linux_x86_64.tar.gz" | "cli_Linux_arm64.tar.gz";

export class UnpinnedChecksumError extends Error {}

export class ChecksumMismatchError extends Error {}

/** Release tarball SHA-256s from checksums.json; unlisted versions are refused, so add each release's from its checksums file. */
export const CHECKSUMS: Record<string, Record<LinuxAsset, string>> = table;

/**
 * Get the pinned SHA-256 for a release tarball
 */
export const getExpected = (version: string, asset: string): string => {
  const assets: Record<string, string> = Object.hasOwn(CHECKSUMS, version)
    ? CHECKSUMS[version]
    : {};
  const expected = Object.hasOwn(assets, asset) ? assets[asset] : undefined;
  if (!expected) {
    throw new UnpinnedChecksumError(
      `no pinned checksum for Miru CLI ${version} (${asset}); pick a version that this release of mirurobotics/setup-cli lists, or upgrade the action`,
    );
  }
  return expected;
};

/**
 * Check that a downloaded release tarball has the expected SHA-256
 */
export const verify = async (path: string, expected: string): Promise<void> => {
  const content = await fs.promises.readFile(path);
  const actual = crypto.createHash("sha256").update(content).digest("hex");
  if (actual !== expected) {
    throw new ChecksumMismatchError(
      `checksum mismatch for ${path}: expected ${expected}, got ${actual}`,
    );
  }
};
