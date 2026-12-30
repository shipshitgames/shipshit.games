/**
 * Content sync for shipshit.games.
 *
 * Reads the Deadrot lore dataset from the sibling deadrotcom repo and the
 * activity feed from GitHub, then writes committed snapshots into
 * apps/web/content/. Vercel builds read only the committed copies, never the
 * sibling repo.
 *
 *   bun apps/web/scripts/sync-content.ts [--lore-data <path>] [--check] [--skip-github]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import type {
  ContentManifest,
  FeaturedVideo,
  SiteMeta,
} from "../lib/content/types";
import { validateContent } from "./sync/check";
import { snapshotActivity } from "./sync/github";
import { transformLore, type RawLoreData } from "./sync/lore";
import { CONTENT_DIR, defaultLoreDataPath } from "./sync/paths";
import { resolveChannelId } from "./sync/youtube";

const DEFAULT_FEATURED: FeaturedVideo[] = [
  {
    videoId: "49IkgeGr1kE",
    title: "Opus 4.8: We Built a Browser FPS in 45 Minutes With One Prompt",
    published: "June 4, 2026",
    summary: "One prompt, one playable browser FPS — the build that set the studio's pace.",
  },
  {
    videoId: "p-WXHu2gU2s",
    title: "[LIVE] Claude Opus 4.8 Masterclass: Everything You Need to Know",
    published: "June 3, 2026",
    summary: "Live masterclass on the agent workflows behind the studio.",
  },
];

interface Flags {
  loreDataPath: string;
  check: boolean;
  skipGithub: boolean;
}

function parseFlags(argv: string[]): Flags {
  const flags: Flags = {
    loreDataPath: defaultLoreDataPath(),
    check: false,
    skipGithub: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--lore-data") flags.loreDataPath = path.resolve(argv[(i += 1)]);
    else if (arg === "--check") flags.check = true;
    else if (arg === "--skip-github") flags.skipGithub = true;
    else throw new Error(`unknown flag: ${arg}`);
  }
  return flags;
}

function writeJson(file: string, value: unknown): void {
  writeFileSync(path.join(CONTENT_DIR, file), `${JSON.stringify(value, null, 2)}\n`);
}

async function main(): Promise<void> {
  const flags = parseFlags(process.argv.slice(2));

  if (flags.check) {
    const errors = validateContent(CONTENT_DIR);
    if (errors.length > 0) {
      console.error(`content check failed (${errors.length} error${errors.length === 1 ? "" : "s"}):`);
      for (const error of errors) console.error(`  - ${error}`);
      process.exit(1);
    }
    console.log("content check passed");
    return;
  }

  if (!existsSync(flags.loreDataPath)) {
    throw new Error(
      `lore data not found at ${flags.loreDataPath}: sync runs locally next to the deadrotcom ` +
        "checkout; CI uses --check instead",
    );
  }

  const now = new Date().toISOString();
  mkdirSync(CONTENT_DIR, { recursive: true });

  const lore = transformLore(JSON.parse(readFileSync(flags.loreDataPath, "utf8")) as RawLoreData);

  // GitHub activity snapshot, through the local gh login.
  if (!flags.skipGithub) writeJson("activity-snapshot.json", snapshotActivity(now));

  // Site meta: keep the curated featured list, resolve the channel id once.
  const siteMetaPath = path.join(CONTENT_DIR, "site-meta.json");
  const existingMeta: Partial<SiteMeta> = existsSync(siteMetaPath)
    ? (JSON.parse(readFileSync(siteMetaPath, "utf8")) as SiteMeta)
    : {};
  const youtubeChannelId =
    existingMeta.youtubeChannelId ?? (flags.skipGithub ? null : await resolveChannelId());
  writeJson("site-meta.json", {
    youtubeChannelId,
    youtubeFeatured: existingMeta.youtubeFeatured?.length ? existingMeta.youtubeFeatured : DEFAULT_FEATURED,
  } satisfies SiteMeta);

  writeJson("lore.json", lore);
  writeJson("manifest.json", {
    generatedAt: now,
    counts: {
      games: lore.games.length,
      factions: lore.factions.length,
      characters: lore.characters.length,
      bestiary: lore.bestiary.length,
    },
  } satisfies ContentManifest);

  const errors = validateContent(CONTENT_DIR);
  if (errors.length > 0) {
    console.error("sync wrote content but validation failed:");
    for (const error of errors) console.error(`  - ${error}`);
    process.exit(1);
  }
  console.log(
    `synced: ${lore.games.length} games, ${lore.characters.length} characters, ${lore.bestiary.length} creatures`,
  );
}

await main();
