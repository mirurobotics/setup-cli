/**
 * Unit tests for release URL functions
 */
import { beforeEach, describe, expect, jest, test } from "@jest/globals";

// Mock os module before importing releases
jest.unstable_mockModule("os", () => ({
  default: {
    platform: jest.fn(),
    arch: jest.fn(),
  },
  platform: jest.fn(),
  arch: jest.fn(),
}));

const os = await import("os");
const {
  formatAssetName,
  formatDownloadUrl,
  getAssetName,
  getDownloadUrl,
  mapPlatform,
  mapArch,
  UnsupportedArchError,
  UnsupportedPlatformError,
} = await import("../src/releases.js");

describe("formatDownloadUrl", () => {
  test("formats URL with version, platform, and arch", () => {
    const url = formatDownloadUrl({
      version: "v0.9.0",
      platform: "Linux",
      arch: "x86_64",
    });
    expect(url).toBe(
      "https://github.com/mirurobotics/cli/releases/download/v0.9.0/cli_Linux_x86_64.tar.gz",
    );
  });

  test("formats URL with different version", () => {
    const url = formatDownloadUrl({
      version: "v1.0.0",
      platform: "Linux",
      arch: "arm64",
    });
    expect(url).toBe(
      "https://github.com/mirurobotics/cli/releases/download/v1.0.0/cli_Linux_arm64.tar.gz",
    );
  });
});

describe("formatAssetName", () => {
  test("formats the tarball name", () => {
    expect(formatAssetName("Linux", "arm64")).toBe("cli_Linux_arm64.tar.gz");
  });
});

describe("getAssetName", () => {
  test("maps the runner platform and architecture", () => {
    (os.platform as jest.Mock).mockReturnValue("linux");
    (os.arch as jest.Mock).mockReturnValue("x64");

    expect(getAssetName()).toBe("cli_Linux_x86_64.tar.gz");
  });

  test("throws on an unsupported platform before the architecture", () => {
    (os.platform as jest.Mock).mockReturnValue("darwin");
    (os.arch as jest.Mock).mockReturnValue("ia32");

    expect(() => getAssetName()).toThrow(UnsupportedPlatformError);
  });
});

describe("getDownloadUrl", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("gets download URL for Linux x64", () => {
    (os.platform as jest.Mock).mockReturnValue("linux");
    (os.arch as jest.Mock).mockReturnValue("x64");

    const url = getDownloadUrl("v0.9.0");
    expect(url).toBe(
      "https://github.com/mirurobotics/cli/releases/download/v0.9.0/cli_Linux_x86_64.tar.gz",
    );
  });

  test("gets download URL for Linux arm64", () => {
    (os.platform as jest.Mock).mockReturnValue("linux");
    (os.arch as jest.Mock).mockReturnValue("arm64");

    const url = getDownloadUrl("v0.9.0");
    expect(url).toBe(
      "https://github.com/mirurobotics/cli/releases/download/v0.9.0/cli_Linux_arm64.tar.gz",
    );
  });

  test("throws on unsupported platform (darwin)", () => {
    (os.platform as jest.Mock).mockReturnValue("darwin");
    (os.arch as jest.Mock).mockReturnValue("x64");

    expect(() => getDownloadUrl("v0.9.0")).toThrow(UnsupportedPlatformError);
  });

  test("throws on unsupported arch (ia32)", () => {
    (os.platform as jest.Mock).mockReturnValue("linux");
    (os.arch as jest.Mock).mockReturnValue("ia32");

    expect(() => getDownloadUrl("v0.9.0")).toThrow(UnsupportedArchError);
  });
});

describe("mapPlatform", () => {
  test("maps linux to Linux", () => {
    expect(mapPlatform("linux")).toBe("Linux");
  });

  test("throws on unknown platform (darwin)", () => {
    expect(() => mapPlatform("darwin")).toThrow(UnsupportedPlatformError);
  });

  test("throws on win32", () => {
    expect(() => mapPlatform("win32")).toThrow(UnsupportedPlatformError);
  });
});

describe("mapArch", () => {
  test("maps x64 to x86_64", () => {
    expect(mapArch("x64")).toBe("x86_64");
  });

  test("passes through arm64", () => {
    expect(mapArch("arm64")).toBe("arm64");
  });

  test("throws on unknown arch (ia32)", () => {
    expect(() => mapArch("ia32")).toThrow(UnsupportedArchError);
  });
});
