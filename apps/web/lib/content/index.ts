/**
 * Typed accessors over the committed content snapshot (see types.ts for the
 * sync architecture). Everything here is static JSON — safe in server and
 * client components, no network.
 */
import activitySnapshot from "@/content/activity-snapshot.json";
import siteMetaJson from "@/content/site-meta.json";

import type { ActivitySnapshot, SiteMeta } from "./types";

export const SITE_META = siteMetaJson as SiteMeta;

/** Committed activity snapshot; lib/github.ts may serve a fresher copy via ISR. */
export function getActivitySnapshot(): ActivitySnapshot {
  return activitySnapshot as ActivitySnapshot;
}
