/**
 * The three things the site shows, and how each one looks: Deadrot as a whole,
 * which leads to deadrot.com, and the two games with a page of their own. The
 * homepage, the gallery, the game pages and the share images all read it. The
 * names, pitches, genres and statuses of the two games come from the shared
 * catalogue. The catalogue also holds the Deadrot games one by one; those have
 * their pages on deadrot.com and are not listed here.
 */
import { GAMES, type Game, type GameStatus } from "@shipshitgames/shared";

import { GAME_ART_ROOT } from "@/lib/games/art";

export type EntrySlug = "deadrot" | "neat-nook" | "bus-jitters";

/** Keys of the next/font variables declared in app/fonts.ts. */
export type DisplayFont = "anton" | "baloo" | "lilita";

export type ButtonShape = "slant" | "pill";

export interface GameTheme {
  font: DisplayFont;
  /** Slants the display font. */
  italic?: boolean;
  background: string;
  foreground: string;
  muted: string;
  accent: string;
  /** Button fill, when the accent is too light for its label. */
  button?: string;
  onButton: string;
  /** The gameplay band. */
  panel: string;
  onPanel: string;
  /** Hero colours, when the hero is dark and the rest of the page is light. */
  hero?: { background: string; foreground: string; muted: string };
  shape: ButtonShape;
  /** Slant of the picker tiles, in degrees. */
  tileSkew: number;
}

export interface EntryShowcase {
  theme: GameTheme;
  /** Pixel size of the drawn title, for its aspect ratio. */
  titleSize: readonly [width: number, height: number];
  /** Moves the cover up behind the hero title on phones, for faces low in the art. */
  coverY?: string;
  playHeading: string;
  playBody: string;
  /** Size of `footage.mp4`. */
  footage: { width: number; height: number };
}

/** Pages that belong to the studio rather than to one game. */
export const STUDIO_THEME: GameTheme = {
  font: "anton",
  italic: true,
  background: "#0d0d0f",
  foreground: "#efe8d9",
  muted: "#a8a196",
  accent: "#ff6a00",
  onButton: "#0d0d0f",
  panel: "#ff6a00",
  onPanel: "#0d0d0f",
  shape: "slant",
  tileSkew: -7,
};

export const SHOWCASE: Record<EntrySlug, EntryShowcase> = {
  deadrot: {
    theme: {
      font: "anton",
      italic: true,
      background: "#17020f",
      foreground: "#ffe8cc",
      muted: "#c0a0a4",
      accent: "#c3ff00",
      onButton: "#17020f",
      panel: "#ff5a14",
      onPanel: "#17020f",
      shape: "slant",
      tileSkew: -7,
    },
    titleSize: [1946, 754],
    coverY: "clamp(-50px, 345px - 91.5vw, 0px)",
    playHeading: "471 kills in. The Crown is awake.",
    playBody:
      "A last stand in one of the eight games, with the horde behind and the boss in front.",
    footage: { width: 1280, height: 590 },
  },
  "neat-nook": {
    theme: {
      font: "baloo",
      background: "#fff4da",
      foreground: "#1b2f6b",
      muted: "#5d6a93",
      accent: "#f5a800",
      onButton: "#1b2f6b",
      panel: "#2350d8",
      onPanel: "#fff4da",
      hero: { background: "#111b4a", foreground: "#fff4da", muted: "#b9c3ea" },
      shape: "pill",
      tileSkew: 0,
    },
    titleSize: [1600, 1018],
    playHeading: "Three trucks. Six bears. One tidy bedroom.",
    playBody: "Tap matching things to put them away, and keep an eye on the spare spaces.",
    footage: { width: 440, height: 956 },
  },
  "bus-jitters": {
    theme: {
      font: "lilita",
      background: "#dff5ff",
      foreground: "#12306b",
      muted: "#4b6592",
      accent: "#ff4b4b",
      button: "#dc3030",
      onButton: "#ffffff",
      panel: "#ffc915",
      onPanel: "#12306b",
      hero: { background: "#0b2f7d", foreground: "#ffffff", muted: "#c5dcff" },
      shape: "pill",
      tileSkew: 0,
    },
    titleSize: [1600, 998],
    playHeading: "So many dogs. So few bays.",
    playBody:
      "Send out the right colour, fill the seats and never let the last bay go to waste.",
    footage: { width: 414, height: 900 },
  },
};

/** What the site says about how far along each iPhone game is. */
const STATUS_LINES: Record<GameStatus, string> = {
  finished: "Finished for iPhone",
  playable: "Playable on iPhone",
  "in-dev": "In development for iPhone",
  prototype: "iPhone prototype",
  concept: "iPhone concept",
};

export interface ShowcaseEntry extends EntryShowcase {
  slug: EntrySlug;
  title: string;
  blurb: string;
  genre: string;
  statusLine: string;
  /** Where the entry leads: its page here, or its own site. */
  href: string;
}

/** An entry with a page on this site. */
export interface ShowcaseGame extends ShowcaseEntry, Pick<Game, "summary" | "highlights"> {}

const DEADROT: ShowcaseEntry = {
  ...SHOWCASE.deadrot,
  slug: "deadrot",
  title: "Deadrot",
  blurb: "The Scourge eats worlds. You hold the last roads left on this one.",
  genre: "One world, eight games",
  statusLine: "In the making for iPhone",
  href: "https://deadrot.com",
};

function gameEntry(slug: Exclude<EntrySlug, "deadrot">): ShowcaseGame {
  const game = GAMES.find((candidate) => candidate.slug === slug);
  if (!game) throw new Error(`${slug} is missing from the shared catalogue`);
  const { title, blurb, genre, summary, highlights, status } = game;
  return {
    ...SHOWCASE[slug],
    slug,
    title,
    blurb,
    genre,
    summary,
    highlights,
    statusLine: STATUS_LINES[status],
    href: `/games/${slug}`,
  };
}

/** The games with a page here. */
export const SHOWCASE_GAMES: ShowcaseGame[] = [gameEntry("neat-nook"), gameEntry("bus-jitters")];

/** Everything the site shows, in order. */
export const SHOWCASE_ENTRIES: ShowcaseEntry[] = [DEADROT, ...SHOWCASE_GAMES];

export const SHOWCASE_SLUGS: EntrySlug[] = SHOWCASE_ENTRIES.map((entry) => entry.slug);

export const DEFAULT_ENTRY: EntrySlug = "deadrot";

export function getShowcaseGame(slug: string): ShowcaseGame | undefined {
  return SHOWCASE_GAMES.find((game) => game.slug === slug);
}

export function isEntrySlug(value: string): value is EntrySlug {
  return Object.hasOwn(SHOWCASE, value);
}

export function footagePaths(slug: EntrySlug): { video: string; poster: string } {
  const base = `${GAME_ART_ROOT}/${slug}`;
  return { video: `${base}/footage.mp4`, poster: `${base}/footage-poster.webp` };
}
