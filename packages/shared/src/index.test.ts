import { expect, test } from "bun:test";

import {
  DEADROT_GAMES,
  GAMES,
  GAME_SLUGS,
  STATUS_LABELS,
} from "./index";

test("every canonical art-target slug exists in the games catalogue", () => {
  for (const slug of GAME_SLUGS) {
    expect(GAMES.some((g) => g.slug === slug)).toBe(true);
  }
});

test("GAME_SLUGS is the six art-target slugs, deduped, without the gallery-only warline hub", () => {
  expect(GAME_SLUGS.length).toBe(6);
  expect(new Set(GAME_SLUGS).size).toBe(6);
  expect(GAME_SLUGS).not.toContain("warline");
});

test("GAMES lists the eleven iPhone games in gallery order", () => {
  expect(GAMES.map((game) => game.slug)).toEqual([
    "scourge-survivors",
    "brawl",
    "pactfall",
    "neat-nook",
    "bus-jitters",
    "big-forehead",
    "deadlane",
    "redline",
    "rothulk",
    "starblight",
    "warline",
  ]);
});

test("DEADROT_GAMES leaves out the standalone games", () => {
  expect(DEADROT_GAMES.length).toBe(8);
  const slugs = DEADROT_GAMES.map((game) => game.slug);
  expect(slugs).not.toContain("neat-nook");
  expect(slugs).not.toContain("bus-jitters");
  expect(slugs).not.toContain("big-forehead");
});

test("every game carries a status label and the required gallery fields", () => {
  const stringFields = ["slug", "title", "blurb", "genre", "summary"] as const;
  for (const game of GAMES) {
    expect(typeof STATUS_LABELS[game.status]).toBe("string");
    for (const field of stringFields) {
      expect(typeof game[field]).toBe("string");
      expect(game[field].length).toBeGreaterThan(0);
    }
    expect(game.highlights.length).toBeGreaterThan(0);
  }
});

test("only Deadrot games link to a browser preview, with exact links", () => {
  for (const game of GAMES) {
    // Pin the whole links. Source links once pointed at a branch that does not
    // exist, and a prefix-only assertion let the 404s ship.
    expect(game.browserPreview).toEqual(
      game.faction === undefined
        ? undefined
        : {
            playUrl: `https://deadrot.com/${game.slug}`,
            sourceUrl: `https://github.com/shipshitgames/deadrot.com/tree/master/apps/games/${game.slug}`,
          },
    );
  }
});

test("canon modes stay nested under their public gallery games", () => {
  const slugs = GAMES.map((g) => g.slug);
  expect(slugs).toContain("pactfall");
  expect(slugs).toContain("starblight");
  expect(slugs).not.toContain("bloodlane");
  expect(slugs).not.toContain("zero-day");
});

test("game slugs are unique across the catalogue", () => {
  const slugs = GAMES.map((g) => g.slug);
  expect(new Set(slugs).size).toBe(slugs.length);
});
