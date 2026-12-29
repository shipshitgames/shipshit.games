/**
 * Shared types and utilities for the Ship Shit Games platform.
 */
import gamesCatalog from "./games.json";

/** Shared asset-origin URL helpers for package-relative Deadrot assets. */
export * from "./assets";

/** Lifecycle status of a game in the gallery. */
export type GameStatus = "finished" | "playable" | "prototype" | "in-dev" | "concept";

/** Links to a game's frozen browser version, kept online as a free preview. */
export interface BrowserPreview {
  /** Play route on the Deadrot hub (deadrot.com/<slug>). */
  playUrl: string;
  /** Public source of the browser version. */
  sourceUrl: string;
}

/** A single iPhone game shown in the gallery. `status` describes the iPhone game. */
export interface Game {
  /** URL-safe identifier, e.g. "scourge-survivors". */
  slug: string;
  /** Display title. */
  title: string;
  /** One-line pitch. */
  blurb: string;
  /** Where the game is in its lifecycle. */
  status: GameStatus;
  /** Deadrot faction. Absent for games set outside the Deadrot universe. */
  faction?: string;
  /** Player-facing genre label. */
  genre: string;
  /** Longer gallery/detail-page summary. */
  summary: string;
  /** Cover art path in the shipshit.games web app. */
  coverPath: string;
  /** What the iPhone game contains today, shown on the detail page. */
  highlights: readonly string[];
  /** Older browser version, if one exists. */
  browserPreview?: BrowserPreview;
}

/** Human-readable labels for each status. */
export const STATUS_LABELS: Record<GameStatus, string> = {
  finished: "Finished",
  playable: "Playable",
  prototype: "Prototype",
  "in-dev": "In Dev",
  concept: "Concept",
};

interface GamesCatalog {
  gameSlugs: string[];
  games: Game[];
}

const catalog = gamesCatalog as unknown as GamesCatalog;

/**
 * Canonical asset-generation game slugs used by studio tools (assetgen,
 * desktop), sourced from games.json so every surface shares one list.
 * This is the art-target subset; the marketing gallery in GAMES may carry
 * additional non-art-target products (e.g. the warline strategy hub).
 */
export const GAME_SLUGS = catalog.gameSlugs;

/** The Ship Shit Games catalogue, in gallery order. */
export const GAMES: Game[] = catalog.games;

/** Games set in the Deadrot universe, which the studio sprite tools can render. */
export const DEADROT_GAMES: Game[] = GAMES.filter((game) => game.faction !== undefined);
