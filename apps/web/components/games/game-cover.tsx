import Image from "next/image";

import { GameTitle } from "@/components/games/game-title";
import { gameArt } from "@/lib/games/art";
import type { ShowcaseEntry } from "@/lib/games/showcase";
import { cn } from "@/lib/utils";

/** Portrait cover with the drawn title on it. */
export function GameCover({
  game,
  sizes,
  className,
}: {
  game: ShowcaseEntry;
  sizes: string;
  className?: string;
}) {
  return (
    <div
      className={cn("relative aspect-3/4 overflow-hidden rounded-(--card-radius)", className)}
    >
      <Image
        src={gameArt(game.slug, "cover")}
        alt=""
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-350 group-hover:scale-105"
      />
      <GameTitle
        game={game}
        sizes={sizes}
        className="absolute bottom-[6%] left-[8%] h-auto max-h-[34%] w-[84%] object-contain object-[50%_100%]"
      />
    </div>
  );
}
