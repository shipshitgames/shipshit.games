/**
 * Turns the typed themes into CSS. A page picks its theme with
 * `<main data-theme="brawl">`, and `:root:has()` carries it to the header, the
 * footer and the body, so the right colours are there on the first paint.
 *
 * Two more hooks follow the same attribute:
 * - `data-for="brawl"` shows an element only in that theme.
 * - `data-pick="brawl"` sets `--picked: 1` on the matching picker tile.
 */
import {
  GAME_SHOWCASE,
  STUDIO_THEME,
  type ButtonShape,
  type GameTheme,
} from "@/lib/games/showcase";

const BUTTON_CUTS: Record<ButtonShape, string> = {
  square: "none",
  pill: "none",
  slant: "polygon(14px 0,100% 0,calc(100% - 14px) 100%,0 100%)",
  notch:
    "polygon(0 0,calc(100% - 14px) 0,100% 14px,100% 100%,14px 100%,0 calc(100% - 14px))",
  point: "polygon(0 0,calc(100% - 16px) 0,100% 50%,calc(100% - 16px) 100%,0 100%)",
};

function relativeLuminance(hex: string): number {
  const [r, g, b] = [1, 3, 5]
    .map((start) => Number.parseInt(hex.slice(start, start + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a: string, b: string): number {
  const [low, high] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
}

function themeTokens(theme: GameTheme): Record<string, string> {
  const hero = theme.hero ?? theme;
  const round = theme.shape === "pill";
  return {
    "color-scheme": relativeLuminance(theme.background) > 0.4 ? "light" : "dark",
    "--page": theme.background,
    "--page-foreground": theme.foreground,
    "--background": theme.background,
    "--foreground": theme.foreground,
    "--muted-foreground": theme.muted,
    "--accent": theme.accent,
    "--accent-foreground": theme.onButton,
    "--page-accent": theme.accent,
    "--primary": theme.button ?? theme.accent,
    "--primary-foreground": theme.onButton,
    "--panel": theme.panel,
    "--panel-foreground": theme.onPanel,
    "--hero": hero.background,
    "--hero-foreground": hero.foreground,
    "--hero-muted": hero.muted,
    "--font-display": `var(--font-${theme.font}),Impact,sans-serif`,
    "--display-style": theme.italic ? "italic" : "normal",
    "--button-cut": BUTTON_CUTS[theme.shape],
    "--button-radius": round ? "99px" : "0px",
    "--tile-radius": round ? "22px" : "0px",
    "--card-radius": round ? "26px" : "0px",
    "--tile-skew": `${theme.tileSkew}deg`,
  };
}

function rule(selector: string, tokens: Record<string, string>): string {
  const body = Object.entries(tokens)
    .map(([name, value]) => `${name}:${value}`)
    .join(";");
  return `${selector}{${body}}`;
}

export function themeCss(): string {
  return [
    rule(":root", themeTokens(STUDIO_THEME)),
    "[data-for]{display:none}",
    ...Object.entries(GAME_SHOWCASE).flatMap(([slug, { theme }]) => [
      rule(`:root:has(main[data-theme=${slug}])`, themeTokens(theme)),
      `main[data-theme=${slug}] [data-for=${slug}]{display:block;opacity:1}`,
      `main[data-theme=${slug}] [data-pick=${slug}]{--picked:1}`,
    ]),
  ].join("\n");
}
