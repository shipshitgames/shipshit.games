import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import type { ActivitySnapshot, SiteMeta } from "../../lib/content/types";

const REQUIRED_FILES = ["activity-snapshot.json", "site-meta.json"] as const;

/**
 * Validate the committed content snapshot without network
 * access — this is the mode CI runs. Returns human-actionable errors.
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

  const activity = read<ActivitySnapshot>("activity-snapshot.json");
  const siteMeta = read<SiteMeta>("site-meta.json");
  if (!activity || !siteMeta) return errors;

  if (activity.events.length === 0) errors.push("activity-snapshot.json has no events");
  if (siteMeta.youtubeFeatured.length === 0) errors.push("site-meta.json has no featured videos");

  return errors;
}
