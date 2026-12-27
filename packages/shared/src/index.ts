/**
 * Shared types and utilities for the Ship Shit Games platform.
 */
import gamesCatalog from "./games.json";

/** Shared asset-origin URL helpers for package-relative Deadrot assets. */
export * from "./assets";

/** Lifecycle status of a game in the gallery. */
export type GameStatus = "finished" | "playable" | "prototype" | "in-dev" | "concept";

/** A single open-source game shown in the gallery. */
export interface Game {
  /** URL-safe identifier, e.g. "scourge-survivors". */
  slug: string;
  /** Display title. */
  title: string;
  /** One-line pitch. */
  blurb: string;
  /** Where the game is in its lifecycle. */
  status: GameStatus;
  /** Deadrot faction or product lane. */
  faction: string;
  /** Player-facing genre label. */
  genre: string;
  /** Short course/funnel proof angle for Ship Shit Games. */
  courseAngle: string;
  /** Longer gallery/detail-page summary. */
  summary: string;
  /** Cover art path in the shipshit.games web app. */
  coverPath: string;
  /** Public Deadrot hub page or canonical game URL. */
  deadrotUrl: string;
  /** Direct play route on the Deadrot hub (deadrot.com/<slug>). */
  playUrl: string;
  /** Deadrot finished-product issue URL. */
  readinessIssueUrl: string;
  /** Specific proof bullets shown on the detail page. */
  proofPoints: readonly string[];
  /** Live playable demo, if any. */
  demoUrl?: string;
  /** Source repository. */
  repoUrl: string;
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
