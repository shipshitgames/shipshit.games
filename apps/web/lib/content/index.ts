/**
 * Typed accessors over the committed content snapshot (see types.ts for the
 * sync architecture). Everything here is static JSON — safe in server and
 * client components, no network.
 */
import activitySnapshot from "@/content/activity-snapshot.json";
import loreJson from "@/content/lore.json";
import siteMetaJson from "@/content/site-meta.json";

import type {
  ActivitySnapshot,
  BestiaryEntry,
  CharacterEntry,
  FactionEntry,
  LoreSnapshot,
  SiteMeta,
} from "./types";

const lore = loreJson as LoreSnapshot;

export const SITE_META = siteMetaJson as SiteMeta;
export const UNIVERSE = lore.universe;

export function getFactions(): FactionEntry[] {
  return lore.factions;
}

export function getFaction(slug: string): FactionEntry | null {
  return lore.factions.find((f) => f.slug === slug) ?? null;
}

function getCharacter(slug: string): CharacterEntry | null {
  return lore.characters.find((c) => c.slug === slug) ?? null;
}

export function getCharacters(slugs: string[]): CharacterEntry[] {
  return slugs.map((slug) => getCharacter(slug)).filter((c): c is CharacterEntry => c !== null);
}

export function getCreature(slug: string): BestiaryEntry | null {
  return lore.bestiary.find((b) => b.slug === slug) ?? null;
}

/** Committed activity snapshot; lib/github.ts may serve a fresher copy via ISR. */
export function getActivitySnapshot(): ActivitySnapshot {
  return activitySnapshot as ActivitySnapshot;
}
