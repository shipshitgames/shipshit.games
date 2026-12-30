/**
 * Which approved game art stands for whom in the story. Every entry follows the
 * story files; a character or faction that is not listed gets no picture.
 */
import { fighterMedia, gameArt } from "./art";

export interface CharacterArt {
  src: string;
  alt: string;
  /** Height at the 640 px width of the prepared files. */
  height: number;
}

const fighter = (slug: string, name: string): CharacterArt => ({
  src: fighterMedia("scourge-survivors", slug).portrait,
  alt: name,
  height: 960,
});

const coverHero = (game: string, alt: string): CharacterArt => ({
  src: gameArt(game, "cover"),
  alt,
  height: 854,
});

const CHARACTER_ART: Record<string, CharacterArt> = {
  ranger: fighter("ranger", "Ranger"),
  bulwark: fighter("bulwark", "Bulwark"),
  vector: fighter("vector", "Vector"),
  patch: fighter("patch", "Patch"),
  "swarm-ripper": coverHero("scourge-survivors", "Swarm Ripper"),
};

/** The faces on the faction cards. No game hero belongs to the Listeners. */
const FACTION_ART: Record<string, CharacterArt[]> = {
  "the-pyre": ["ranger", "bulwark", "vector", "patch"].map((slug) => CHARACTER_ART[slug]),
  "the-wardens": [
    coverHero("deadlane", "Warden sentinel from Deadlane"),
    coverHero("brawl", "Ditch from Brawl"),
  ],
  scourge: [CHARACTER_ART["swarm-ripper"]],
};

export function characterArt(slug: string): CharacterArt | null {
  return CHARACTER_ART[slug] ?? null;
}

export function factionArt(slug: string): CharacterArt[] {
  return FACTION_ART[slug] ?? [];
}
