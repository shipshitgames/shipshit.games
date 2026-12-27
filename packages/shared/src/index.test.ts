import { expect, test } from "bun:test";

import {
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

test("GAMES is the data-driven public gallery catalogue", () => {
  expect(GAMES.length).toBe(7);
  expect(GAMES.map((game) => game.slug)).toEqual([
    "scourge-survivors",
    "deadlane",
    "pactfall",
    "starblight",
    "redline",
    "rothulk",
    "warline",
  ]);
});

test("every game carries a status label and the required gallery fields", () => {
  const stringFields = [
    "slug",
    "title",
    "blurb",
    "faction",
    "genre",
    "courseAngle",
    "summary",
    "coverPath",
    "deadrotUrl",
    "playUrl",
    "demoUrl",
    "readinessIssueUrl",
    "repoUrl",
  ] as const;
  for (const game of GAMES) {
    expect(typeof STATUS_LABELS[game.status]).toBe("string");
    for (const field of stringFields) {
      expect(typeof game[field]).toBe("string");
      expect((game[field] as string).length).toBeGreaterThan(0);
    }
    expect(Array.isArray(game.proofPoints)).toBe(true);
    expect(game.proofPoints.length).toBeGreaterThan(0);
    const demoUrl = game.demoUrl as string;
    // Pin the whole source link, not just its host. These once pointed at a
    // `develop` branch that deadrot.com does not have, so every card in the
    // gallery linked to a 404 while a prefix-only assertion stayed green.
    expect(game.repoUrl).toBe(
      `https://github.com/shipshitgames/deadrot.com/tree/master/apps/games/${game.slug}`,
    );
    expect(demoUrl).toStartWith("https://");
    expect(game.playUrl).toStartWith("https://deadrot.com/");
    expect(game.readinessIssueUrl).toStartWith("https://github.com/shipshitgames/deadrot.com/issues/");
    expect(() => new URL(demoUrl)).not.toThrow();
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
