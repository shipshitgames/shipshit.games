/**
 * Typed schema for the committed content snapshot in `apps/web/content/`.
 *
 * Source of truth lives in the sibling deadrotcom repo (lore data) and on
 * GitHub (activity). `scripts/sync-content.ts`
 * regenerates these files; the website only ever reads the committed copies,
 * so Vercel builds never need the sibling repo or network access.
 */

/** Accent token names that map 1:1 to `--color-*` tokens in theme.css. */
export type AccentToken = "blood" | "hellfire" | "toxic" | "rust" | "bone";

/** Slugs of games shown in the site gallery (packages/shared GAMES). */
export type GameSlug =
  | "scourge-survivors"
  | "deadlane"
  | "pactfall"
  | "starblight"
  | "redline"
  | "rothulk"
  | "warline"
  | "brawl"
  | "neat-nook"
  | "bus-jitters";

/**
 * Lore-side game slug. The lore vault also covers games the gallery does not
 * list yet (e.g. "zero-day"), and the gallery lists games without lore entries
 * (e.g. "warline") — joins happen by slug and must tolerate both directions.
 */
export type LoreGameSlug = string;

export interface LoreFeature {
  title: string;
  desc: string;
}

export interface GameLore {
  slug: LoreGameSlug;
  title: string;
  tagline: string;
  genre: string;
  /** Null for cross-faction games (e.g. pactfall's "Pyre vs Wardens"). */
  factionSlug: string | null;
  factionName: string;
  accent: AccentToken;
  overview: string;
  features: LoreFeature[];
  characterSlugs: string[];
  enemySlugs: string[];
}

export interface CharacterEntry {
  slug: string;
  name: string;
  factionSlug: string | null;
  factionName: string;
  role: string;
  tagline: string;
  accent: AccentToken;
  overview: string;
  gameplayRead: string[];
  visualMotifs: string[];
  appearsIn: LoreGameSlug[];
}

export interface BestiaryEntry {
  slug: string;
  name: string;
  tier: string;
  tagline: string;
  accent: AccentToken;
  overview: string;
  gameplayRead: string[];
  visualMotifs: string[];
  appearsIn: LoreGameSlug[];
}

export interface FactionEntry {
  slug: string;
  name: string;
  doctrine: string;
  tagline: string;
  accent: AccentToken;
  overview: string;
  playstyle: string;
  rivalry: string;
  crestMotif: string;
  gameSlugs: LoreGameSlug[];
  /** Derived: characters whose factionSlug matches. */
  characterSlugs: string[];
}

export interface UniverseLore {
  premise: string;
  pillars: LoreFeature[];
  eras: { name: string; blurb: string }[];
}

export interface LoreSnapshot {
  games: GameLore[];
  factions: FactionEntry[];
  characters: CharacterEntry[];
  bestiary: BestiaryEntry[];
  universe: UniverseLore;
}

export type ActivityEvent =
  | {
      type: "pr_merged";
      repo: string;
      number: number;
      title: string;
      url: string;
      date: string;
    }
  | {
      type: "commit";
      repo: string;
      sha: string;
      message: string;
      url: string;
      date: string;
    };

export interface ActivityStats {
  mergedPrsTotal: number;
  commitsLast30d: number;
}

export interface ActivitySnapshot {
  generatedAt: string;
  events: ActivityEvent[];
  stats: ActivityStats;
}

export interface FeaturedVideo {
  videoId: string;
  title: string;
  published: string;
  summary: string;
}

export interface SiteMeta {
  /** Resolved UC… channel id for @ShipShitShow; null when resolution failed. */
  youtubeChannelId: string | null;
  youtubeFeatured: FeaturedVideo[];
}

export interface LatestVideo {
  videoId: string;
  title: string;
  published: string;
}

export interface ContentManifest {
  generatedAt: string;
  counts: {
    games: number;
    factions: number;
    characters: number;
    bestiary: number;
  };
}
