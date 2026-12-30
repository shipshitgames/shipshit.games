import Image from "next/image";

import { gameArt } from "@/lib/games/art";
import type { ShowcaseEntry } from "@/lib/games/showcase";

/** The game's drawn title. The name is its alt text. */
export function GameTitle({
  game,
  sizes,
  eager = false,
  className,
}: {
  game: ShowcaseEntry;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  const [width, height] = game.titleSize;
  return (
    <Image
      src={gameArt(game.slug, "title")}
      alt={game.title}
      width={width}
      height={height}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className={className}
    />
  );
}
