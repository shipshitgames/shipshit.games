import { afterEach, describe, expect, test } from "bun:test";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import { validateContent } from "./check";
import type {
  ActivitySnapshot,
  ContentManifest,
  LoreSnapshot,
  SiteMeta,
} from "../../lib/content/types";

const roots: string[] = [];

function tempRoot() {
  const root = path.join(tmpdir(), `shipshit-content-${crypto.randomUUID()}`);
  roots.push(root);
  mkdirSync(path.join(root, "content"), { recursive: true });
  return root;
}

function writeJson(root: string, file: string, value: unknown) {
  writeFileSync(path.join(root, "content", file), `${JSON.stringify(value, null, 2)}\n`);
}

function writeBaseline(root: string, enemySlugs = ["husk"]) {
  const lore: LoreSnapshot = {
    games: [
      {
        slug: "scourge-survivors",
        title: "Scourge Survivors",
        tagline: "",
        genre: "",
        factionSlug: "the-pyre",
        factionName: "The Pyre",
        accent: "hellfire",
        overview: "",
        features: [],
        characterSlugs: ["ranger"],
        enemySlugs,
      },
      {
        slug: "deadlane",
        title: "Deadlane",
        tagline: "",
        genre: "",
        factionSlug: "the-wardens",
        factionName: "The Wardens",
        accent: "bone",
        overview: "",
        features: [],
        characterSlugs: [],
        enemySlugs: [],
      },
      {
        slug: "pactfall",
        title: "Pactfall",
        tagline: "",
        genre: "",
        factionSlug: null,
        factionName: "Cross-faction",
        accent: "rust",
        overview: "",
        features: [],
        characterSlugs: [],
        enemySlugs: [],
      },
      {
        slug: "starblight",
        title: "Starblight",
        tagline: "",
        genre: "",
        factionSlug: null,
        factionName: "Orbital",
        accent: "bone",
        overview: "",
        features: [],
        characterSlugs: [],
        enemySlugs: [],
      },
      {
        slug: "redline",
        title: "Redline",
        tagline: "",
        genre: "",
        factionSlug: "the-pyre",
        factionName: "The Pyre",
        accent: "hellfire",
        overview: "",
        features: [],
        characterSlugs: [],
        enemySlugs: [],
      },
      {
        slug: "rothulk",
        title: "Rothulk",
        tagline: "",
        genre: "",
        factionSlug: "scourge",
        factionName: "Scourge",
        accent: "toxic",
        overview: "",
        features: [],
        characterSlugs: [],
        enemySlugs: [],
      },
    ],
    factions: [
      {
        slug: "the-pyre",
        name: "The Pyre",
        doctrine: "",
        tagline: "",
        accent: "hellfire",
        overview: "",
        playstyle: "",
        rivalry: "",
        crestMotif: "",
        gameSlugs: [],
        characterSlugs: ["ranger"],
      },
      {
        slug: "the-wardens",
        name: "The Wardens",
        doctrine: "",
        tagline: "",
        accent: "bone",
        overview: "",
        playstyle: "",
        rivalry: "",
        crestMotif: "",
        gameSlugs: [],
        characterSlugs: [],
      },
      {
        slug: "scourge",
        name: "Scourge",
        doctrine: "",
        tagline: "",
        accent: "toxic",
        overview: "",
        playstyle: "",
        rivalry: "",
        crestMotif: "",
        gameSlugs: [],
        characterSlugs: [],
      },
    ],
    characters: [
      {
        slug: "ranger",
        name: "Ranger",
        factionSlug: "the-pyre",
        factionName: "The Pyre",
        role: "",
        tagline: "",
        accent: "hellfire",
        overview: "",
        gameplayRead: [],
        visualMotifs: [],
        appearsIn: ["scourge-survivors"],
      },
    ],
    bestiary: [
      {
        slug: "husk",
        name: "Husk",
        tier: "",
        tagline: "",
        accent: "toxic",
        overview: "",
        gameplayRead: [],
        visualMotifs: [],
        appearsIn: ["scourge-survivors"],
      },
    ],
    universe: { premise: "", pillars: [], eras: [] },
  };
  const activity: ActivitySnapshot = {
    generatedAt: "2026-06-24T00:00:00.000Z",
    events: [{ type: "commit", repo: "shipshitgames/shipshit.games", sha: "abc123", message: "test", url: "https://example.test", date: "2026-06-24" }],
    stats: { mergedPrsTotal: 1, commitsLast30d: 1 },
  };
  const siteMeta: SiteMeta = { youtubeChannelId: null, youtubeFeatured: [{ videoId: "x", title: "test", published: "today", summary: "test" }] };
  const manifest: ContentManifest = {
    generatedAt: "2026-06-24T00:00:00.000Z",
    counts: { games: lore.games.length, factions: lore.factions.length, characters: lore.characters.length, bestiary: lore.bestiary.length },
  };

  writeJson(root, "lore.json", lore);
  writeJson(root, "activity-snapshot.json", activity);
  writeJson(root, "site-meta.json", siteMeta);
  writeJson(root, "manifest.json", manifest);
}

afterEach(() => {
  while (roots.length) rmSync(roots.pop()!, { recursive: true, force: true });
});

describe("validateContent", () => {
  test("accepts a complete snapshot", () => {
    const root = tempRoot();
    writeBaseline(root);
    expect(validateContent(path.join(root, "content"))).toEqual([]);
  });

  test("rejects a game that names an unknown creature", () => {
    const root = tempRoot();
    writeBaseline(root, ["ghost"]);
    expect(validateContent(path.join(root, "content"))).toEqual([
      'lore: game scourge-survivors references unknown creature "ghost"',
    ]);
  });

  test("names a missing file", () => {
    const root = tempRoot();
    writeBaseline(root);
    rmSync(path.join(root, "content", "lore.json"));
    expect(validateContent(path.join(root, "content"))[0]).toContain("content/lore.json");
  });
});
