/**
 * Where the game art lives and which widths exist on disk. The files come from
 * `scripts/game-media.ts`; the image loader picks between them, so the site
 * serves sensible sizes without an image optimization service.
 */

export const GAME_ART_ROOT = "/art/games";

export type ArtKind = "title" | "hero" | "cover" | "fighter";

/** Ascending. Each width is a file, e.g. `cover-640.webp`. */
export const ART_WIDTHS: Record<ArtKind, readonly number[]> = {
  title: [480, 1120],
  hero: [1280, 1664],
  cover: [320, 640, 1032],
  fighter: [320, 640],
};

/** The source to give next/image. The loader turns it into a file with `sizedArt`. */
export function gameArt(slug: string, kind: Exclude<ArtKind, "fighter">): string {
  return `${GAME_ART_ROOT}/${slug}/${kind}.webp`;
}

/** Portrait, clip and poster of one fighter. Replace a file to replace what the page shows. */
export function fighterMedia(slug: string, fighter: string) {
  const base = `${GAME_ART_ROOT}/${slug}/fighters/${fighter}`;
  return { portrait: `${base}.webp`, video: `${base}.mp4`, poster: `${base}-poster.webp` };
}

export function shareImage(slug: string): string {
  return `${GAME_ART_ROOT}/${slug}/share.jpg`;
}

const ART_PATH = new RegExp(`^(${GAME_ART_ROOT}/[^/]+/(?:(title|hero|cover)|fighters/[a-z]+))\\.webp$`);

/** The smallest prepared file that covers `width`, or the widest. Other images pass through. */
export function sizedArt(src: string, width: number): string {
  const match = ART_PATH.exec(src);
  if (!match) return src;
  const widths = ART_WIDTHS[(match[2] as ArtKind | undefined) ?? "fighter"];
  const fit = widths.find((candidate) => candidate >= width) ?? widths.at(-1);
  return `${match[1]}-${fit}.webp`;
}
