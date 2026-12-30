/**
 * Content sync for shipshit.games.
 *
 * Reads the activity feed from GitHub and the YouTube channel id, then writes
 * committed snapshots into apps/web/content/. Builds read only those copies.
 *
 *   bun apps/web/scripts/sync-content.ts [--check] [--skip-github]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import type {
  FeaturedVideo,
  SiteMeta,
} from "../lib/content/types";
import { validateContent } from "./sync/check";
import { snapshotActivity } from "./sync/github";
import { CONTENT_DIR } from "./sync/paths";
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
  check: boolean;
  skipGithub: boolean;
}

function parseFlags(argv: string[]): Flags {
  const flags: Flags = {
    check: false,
    skipGithub: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--check") flags.check = true;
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

  const now = new Date().toISOString();
  mkdirSync(CONTENT_DIR, { recursive: true });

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

  const errors = validateContent(CONTENT_DIR);
  if (errors.length > 0) {
    console.error("sync wrote content but validation failed:");
    for (const error of errors) console.error(`  - ${error}`);
    process.exit(1);
  }
  console.log("synced");
}

await main();
