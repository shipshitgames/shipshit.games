import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import path from "node:path";

import { ART_WIDTHS, gameArt, shareImage, sizedArt } from "./art";
import {
  SHOWCASE,
  SHOWCASE_ENTRIES,
  SHOWCASE_GAMES,
  STUDIO_THEME,
  conceptArt,
  footagePaths,
  type GameTheme,
} from "./showcase";
import { contrastRatio, themeCss } from "./theme-css";

const PUBLIC = path.join(import.meta.dir, "../../public");
const onDisk = (publicPath: string) => existsSync(path.join(PUBLIC, publicPath));

const themes: [string, GameTheme][] = [
  ["studio", STUDIO_THEME],
  ...Object.entries(SHOWCASE).map(([slug, entry]): [string, GameTheme] => [slug, entry.theme]),
];

describe("game showcase", () => {
  test("shows Deadrot as one entry, then the four games with their own page", () => {
    expect(SHOWCASE_ENTRIES.map(({ title, href, statusLine }) => [title, href, statusLine])).toEqual([
      ["Deadrot", "https://deadrot.com", "In the making for iPhone"],
      ["Neat Nook", "/games/neat-nook", "In development for iPhone"],
      ["Bus Jitters", "/games/bus-jitters", "In development for iPhone"],
      ["Big Forehead", "/games/big-forehead", "In development for iPhone"],
      ["Goliath Falls", "/games/goliath-falls", "In the making for AI Game Jam 2027"],
    ]);
  });

  test.each(SHOWCASE_ENTRIES)("$slug has every file it needs", ({ slug, footage }) => {
    for (const kind of ["title", "hero", "cover"] as const) {
      for (const width of ART_WIDTHS[kind]) {
        expect(onDisk(sizedArt(gameArt(slug, kind), width))).toBe(true);
      }
    }
    if (!footage) {
      expect(onDisk(conceptArt(slug))).toBe(true);
      return;
    }
    const { video, poster } = footagePaths(slug);
    expect(onDisk(video)).toBe(true);
    expect(onDisk(poster)).toBe(true);
  });

  test.each(SHOWCASE_GAMES.map(({ slug }) => slug))("%s has a share image", (slug) => {
    expect(onDisk(shareImage(slug))).toBe(true);
  });
});

describe("themes", () => {
  test.each(themes)("%s text meets 4.5:1", (_name, theme) => {
    const hero = theme.hero ?? theme;
    const pairs: [string, string, string][] = [
      ["text", theme.foreground, theme.background],
      ["muted text", theme.muted, theme.background],
      ["button", theme.onButton, theme.button ?? theme.accent],
      ["panel", theme.onPanel, theme.panel],
      ["hero text", hero.foreground, hero.background],
      ["hero muted text", hero.muted, hero.background],
    ];
    const failing = pairs
      .map(([name, a, b]) => `${name} ${contrastRatio(a, b).toFixed(2)}`)
      .filter((_, index) => contrastRatio(pairs[index][1], pairs[index][2]) < 4.5);
    expect(failing).toEqual([]);
  });

  test("the stylesheet has one page rule per entry", () => {
    expect(themeCss().match(/^:root:has/gm)).toHaveLength(SHOWCASE_ENTRIES.length);
  });
});

describe("sizedArt", () => {
  test("picks the smallest file that is wide enough", () => {
    expect(sizedArt("/art/games/neat-nook/cover.webp", 200)).toBe("/art/games/neat-nook/cover-320.webp");
    expect(sizedArt("/art/games/neat-nook/cover.webp", 640)).toBe("/art/games/neat-nook/cover-640.webp");
    expect(sizedArt("/art/games/neat-nook/cover.webp", 3000)).toBe(
      "/art/games/neat-nook/cover-1032.webp",
    );
  });

  test("leaves other images alone", () => {
    const { poster } = footagePaths("neat-nook");
    expect(sizedArt(poster, 320)).toBe(poster);
    expect(sizedArt("/images/a.webp", 640)).toBe("/images/a.webp");
  });
});
