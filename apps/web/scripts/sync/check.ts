import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import type {
  ActivitySnapshot,
  ContentManifest,
  LoreSnapshot,
  SiteMeta,
} from "../../lib/content/types";

const REQUIRED_FILES = [
  "lore.json",
  "activity-snapshot.json",
  "site-meta.json",
  "manifest.json",
] as const;

/**
 * Validate the committed content snapshot without needing the sibling repo or
 * network — this is the mode CI runs. Returns human-actionable errors.
 */
export function validateContent(contentDir: string): string[] {
  const errors: string[] = [];
  const read = <T>(file: string): T | null => {
    const full = path.join(contentDir, file);
    if (!existsSync(full)) {
      errors.push(`missing ${file} — run \`bun run sync:content\``);
      return null;
    }
    try {
      return JSON.parse(readFileSync(full, "utf8")) as T;
    } catch (error) {
      errors.push(`${file} is not valid JSON: ${(error as Error).message}`);
      return null;
    }
  };

  for (const file of REQUIRED_FILES) {
    if (!existsSync(path.join(contentDir, file))) {
      errors.push(`missing content/${file} — run \`bun run sync:content\``);
    }
  }
  if (errors.length > 0) return errors;

  const lore = read<LoreSnapshot>("lore.json");
  const activity = read<ActivitySnapshot>("activity-snapshot.json");
  const siteMeta = read<SiteMeta>("site-meta.json");
  const manifest = read<ContentManifest>("manifest.json");
  if (!lore || !activity || !siteMeta || !manifest) return errors;

  if (lore.games.length < 6) errors.push(`lore.json has only ${lore.games.length} games`);
  if (lore.factions.length !== 3) errors.push(`expected 3 factions, found ${lore.factions.length}`);
  if (lore.characters.length === 0) errors.push("lore.json has no characters");
  if (lore.bestiary.length === 0) errors.push("lore.json has no bestiary entries");

  const characterSlugs = new Set(lore.characters.map((c) => c.slug));
  const bestiarySlugs = new Set(lore.bestiary.map((b) => b.slug));
  for (const game of lore.games) {
    for (const slug of game.characterSlugs) {
      if (!characterSlugs.has(slug)) errors.push(`lore: game ${game.slug} references unknown character "${slug}"`);
    }
    for (const slug of game.enemySlugs) {
      if (!bestiarySlugs.has(slug)) errors.push(`lore: game ${game.slug} references unknown creature "${slug}"`);
    }
  }

  if (activity.events.length === 0) errors.push("activity-snapshot.json has no events");
  if (siteMeta.youtubeFeatured.length === 0) errors.push("site-meta.json has no featured videos");

  return errors;
}
