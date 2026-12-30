import type { CSSProperties } from "react";

import type { AccentToken } from "@/lib/content/types";

/** Hex values mirrored from app/theme.css — needed where CSS vars can't reach (OG images). */
export const ACCENT_HEX: Record<AccentToken, string> = {
  blood: "#c1121f",
  hellfire: "#ff6a00",
  toxic: "#8bdc1f",
  rust: "#a35a33",
  bone: "#e9e3d6",
};

/** The two dark tokens are too dim for text on the dark pages, so they get lighter stand-ins. */
const READABLE: Partial<Record<AccentToken, string>> = {
  blood: "var(--color-blood-hot)",
  rust: "color-mix(in srgb, var(--color-rust) 70%, white)",
};

/** CSS colour of an accent, readable as text, e.g. `var(--color-hellfire)`. */
export function accentVar(accent: AccentToken): string {
  return READABLE[accent] ?? `var(--color-${accent})`;
}

/**
 * Inline style that themes a subtree: `--accent` for borders/glows and
 * `--page-accent` so Eyebrow picks it up too.
 */
export function accentStyle(accent: AccentToken): CSSProperties {
  return {
    "--accent": accentVar(accent),
    "--page-accent": accentVar(accent),
  } as CSSProperties;
}
