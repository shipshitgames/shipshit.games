import type { ImageLoaderProps } from "next/image";

import { sizedArt } from "./art";

/** next/image loader: game art has prepared sizes, other images are served as they are. */
export default function gameArtLoader({ src, width }: ImageLoaderProps): string {
  return sizedArt(src, width);
}
