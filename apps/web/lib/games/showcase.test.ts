import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import path from "node:path";
import { GAMES } from "@shipshitgames/shared";

import { ART_WIDTHS, fighterMedia, gameArt, shareImage, sizedArt } from "./art";
import {
  GAME_SHOWCASE,
  SHOWCASE_GAMES,
  STATUS_LINES,
  STUDIO_THEME,
  footagePaths,
  type GameTheme,
} from "./showcase";
import { contrastRatio, themeCss } from "./theme-css";

const PUBLIC = path.join(import.meta.dir, "../../public");
const onDisk = (publicPath: string) => existsSync(path.join(PUBLIC, publicPath));

const themes: [string, GameTheme][] = [
  ["studio", STUDIO_THEME],
  ...Object.entries(GAME_SHOWCASE).map(([slug, game]): [string, GameTheme] => [slug, game.theme]),
];

describe("game showcase", () => {
  test("covers exactly the catalogue", () => {
    expect(Object.keys(GAME_SHOWCASE).sort()).toEqual(GAMES.map((game) => game.slug).sort());
  });

  test("five games are in development, five are prototypes, none is out", () => {
    const lines = SHOWCASE_GAMES.map((game) => STATUS_LINES[game.status]);
    expect(lines.filter((line) => line === "In development for iPhone")).toHaveLength(5);
    expect(lines.filter((line) => line === "iPhone prototype")).toHaveLength(5);
  });

  test.each(SHOWCASE_GAMES.map((game) => [game.slug, game] as const))(
    "%s has every file it needs",
    (slug, game) => {
      for (const kind of ["title", "hero", "cover"] as const) {
        const source = gameArt(slug, kind);
        for (const width of ART_WIDTHS[kind]) {
          expect(onDisk(sizedArt(source, width))).toBe(true);
        }
      }
      expect(game.coverPath).toBe(sizedArt(gameArt(slug, "cover"), 1032));
      expect(onDisk(shareImage(slug))).toBe(true);
      for (const fighter of game.fighters ?? []) {
        const media = fighterMedia(slug, fighter.slug);
        for (const width of ART_WIDTHS.fighter) {
          expect(onDisk(sizedArt(media.portrait, width))).toBe(true);
        }
        expect(onDisk(media.video)).toBe(true);
        expect(onDisk(media.poster)).toBe(true);
      }
      const { video, poster } = footagePaths(slug);
      expect(onDisk(video)).toBe(game.footage !== undefined);
      expect(onDisk(poster)).toBe(game.footage !== undefined);
    },
  );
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

  test("the stylesheet has one page rule per game", () => {
    expect(themeCss().match(/^:root:has/gm)).toHaveLength(GAMES.length);
  });
});

describe("sizedArt", () => {
  test("picks the smallest file that is wide enough", () => {
    expect(sizedArt("/art/games/brawl/cover.webp", 200)).toBe("/art/games/brawl/cover-320.webp");
    expect(sizedArt("/art/games/brawl/cover.webp", 640)).toBe("/art/games/brawl/cover-640.webp");
    expect(sizedArt("/art/games/brawl/cover.webp", 3000)).toBe(
      "/art/games/brawl/cover-1032.webp",
    );
  });

  test("leaves other images alone", () => {
    const { poster } = fighterMedia("scourge-survivors", "bulwark");
    expect(sizedArt(poster, 320)).toBe(poster);
    expect(sizedArt("/sprites/deadrot/a.webp", 640)).toBe("/sprites/deadrot/a.webp");
  });
});
