/**
 * The one place that says how each game looks on the site: colours, display
 * font, button shape, drawn title and gameplay footage. The homepage, the
 * gallery, the game pages and the share images all read it. Names, pitches,
 * genres and statuses come from the shared catalogue.
 */
import { GAMES, type Game, type GameStatus } from "@shipshitgames/shared";

import { GAME_ART_ROOT } from "@/lib/games/art";
import type { GameSlug } from "@/lib/content/types";

/** Keys of the next/font variables declared in app/fonts.ts. */
export type DisplayFont =
  | "anton"
  | "bowlby"
  | "cinzel"
  | "baloo"
  | "lilita"
  | "saira-stencil"
  | "racing"
  | "bangers"
  | "michroma"
  | "black-ops";

export type ButtonShape = "square" | "slant" | "notch" | "point" | "pill";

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

export interface GameFighter {
  /** File name in the game's `fighters` folder. */
  slug: string;
  name: string;
  line: string;
}

export interface GameShowcase {
  theme: GameTheme;
  /** Pixel size of the drawn title, for its aspect ratio. */
  titleSize: readonly [width: number, height: number];
  playHeading: string;
  playBody: string;
  /** Size of `footage.mp4`. Absent for games without a clip. */
  footage?: { width: number; height: number };
  /** Playable fighters, each with a portrait and a clip. */
  fighters?: GameFighter[];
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

export const GAME_SHOWCASE: Record<GameSlug, GameShowcase> = {
  "scourge-survivors": {
    theme: STUDIO_THEME,
    titleSize: [1774, 887],
    playHeading: "471 kills in. The Crown is awake.",
    playBody: "Bulwark at wave seven, with the horde behind him and the boss in front.",
    footage: { width: 1280, height: 590 },
    fighters: [
      { slug: "ranger", name: "Ranger", line: "Aim for the head, from any distance." },
      { slug: "bulwark", name: "Bulwark", line: "Get close and blast them back." },
      { slug: "vector", name: "Vector", line: "Keep moving to fire faster." },
      { slug: "patch", name: "Patch", line: "Set them alight, then back off." },
    ],
  },
  brawl: {
    theme: {
      font: "bowlby",
      background: "#1a0f07",
      foreground: "#f6e6c8",
      muted: "#bfa27c",
      accent: "#f0a01e",
      onButton: "#1a0f07",
      panel: "#f0a01e",
      onPanel: "#1a0f07",
      shape: "square",
      tileSkew: 0,
    },
    titleSize: [1758, 872],
    playHeading: "Guard the slash. Step out of the cleave.",
    playBody:
      "Tap to jab, hold for a heavy. Swing without thinking and the rival makes you pay.",
    footage: { width: 1280, height: 640 },
  },
  pactfall: {
    theme: {
      font: "cinzel",
      background: "#141216",
      foreground: "#e9dfcd",
      muted: "#a59b8b",
      accent: "#ff6b2c",
      onButton: "#141216",
      panel: "#e9dfcd",
      onPanel: "#141216",
      shape: "point",
      tileSkew: 6,
    },
    titleSize: [1768, 885],
    playHeading: "Bring the troops, or the tower stays shut.",
    playBody:
      "A braced tower barely takes a scratch. Walk your soldiers up to it, then strike while it is open.",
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
  deadlane: {
    theme: {
      font: "saira-stencil",
      background: "#081b1d",
      foreground: "#d9efe9",
      muted: "#84aaa6",
      accent: "#2fd6c0",
      onButton: "#081b1d",
      panel: "#2fd6c0",
      onPanel: "#081b1d",
      shape: "notch",
      tileSkew: 0,
    },
    titleSize: [1766, 862],
    playHeading: "Hold the lane.",
    playBody: "Build on eight sites, upgrade your towers and keep the swarm off the gate.",
  },
  redline: {
    theme: {
      font: "racing",
      background: "#24061a",
      foreground: "#ffe6d6",
      muted: "#c98ea8",
      accent: "#ffb300",
      onButton: "#24061a",
      panel: "#c21a5b",
      onPanel: "#ffe6d6",
      shape: "slant",
      tileSkew: -16,
    },
    titleSize: [1920, 551],
    playHeading: "Stopping is not an option.",
    playBody: "Jump the barriers, roll under the gates and beat your best distance.",
  },
  rothulk: {
    theme: {
      font: "bangers",
      background: "#141c08",
      foreground: "#eef0cf",
      muted: "#a0a97a",
      accent: "#ff8a1f",
      onButton: "#141c08",
      panel: "#8dbb2a",
      onPanel: "#141c08",
      shape: "square",
      tileSkew: 4,
    },
    titleSize: [1772, 874],
    playHeading: "The way out is further in.",
    playBody: "Cross the decks, stomp the parasites and get to the core.",
  },
  starblight: {
    theme: {
      font: "michroma",
      background: "#150a24",
      foreground: "#efe2ff",
      muted: "#a48fc4",
      accent: "#ff7a2e",
      onButton: "#150a24",
      panel: "#7a35c9",
      onPanel: "#ffffff",
      shape: "notch",
      tileSkew: -7,
    },
    titleSize: [1917, 747],
    playHeading: "The sky is already burning.",
    playBody: "Dodge its fire, stay alive and take the carrier apart.",
  },
  warline: {
    theme: {
      font: "black-ops",
      background: "#0a1428",
      foreground: "#dfe8f5",
      muted: "#8398b8",
      accent: "#5aa9ff",
      onButton: "#0a1428",
      panel: "#1d4f96",
      onPanel: "#ffffff",
      shape: "square",
      tileSkew: 0,
    },
    titleSize: [1774, 887],
    playHeading: "Fifteen turns to win it.",
    playBody: "Invest in mills, raise armies and take the districts one by one.",
  },
};

export type ShowcaseGame = Game & GameShowcase & { slug: GameSlug };

/** The catalogue joined with its showcase data, in gallery order. */
export const SHOWCASE_GAMES: ShowcaseGame[] = GAMES.map((game) => {
  const slug = game.slug as GameSlug;
  return { ...game, ...GAME_SHOWCASE[slug], slug };
});

export const SHOWCASE_SLUGS: GameSlug[] = SHOWCASE_GAMES.map((game) => game.slug);

export const DEFAULT_GAME: GameSlug = "scourge-survivors";

export function getShowcaseGame(slug: string): ShowcaseGame | undefined {
  return SHOWCASE_GAMES.find((game) => game.slug === slug);
}

export function isGameSlug(value: string): value is GameSlug {
  return Object.hasOwn(GAME_SHOWCASE, value);
}

/** What the site says about how far along each iPhone game is. */
export const STATUS_LINES: Record<GameStatus, string> = {
  finished: "Finished for iPhone",
  playable: "Playable on iPhone",
  "in-dev": "In development for iPhone",
  prototype: "iPhone prototype",
  concept: "iPhone concept",
};

export function footagePaths(slug: GameSlug): { video: string; poster: string } {
  const base = `${GAME_ART_ROOT}/${slug}`;
  return { video: `${base}/footage.mp4`, poster: `${base}/footage-poster.webp` };
}
