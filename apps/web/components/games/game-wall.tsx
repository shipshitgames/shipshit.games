import type { ReactNode } from "react";

import { GameCover } from "@/components/games/game-cover";
import { STATUS_LINES, type ShowcaseGame } from "@/lib/games/showcase";

const COVER_SIZES = "(min-width: 821px) 20vw, 50vw";

/** Wall of covers. The caller decides what a cover links to and what sits under it. */
export function GameWall({
  games,
  link,
  footer,
}: {
  games: ShowcaseGame[];
  link: (game: ShowcaseGame, card: ReactNode) => ReactNode;
  footer?: (game: ShowcaseGame) => ReactNode;
}) {
  return (
    <ul className="mt-10 grid grid-cols-2 gap-4.5 desk:grid-cols-5">
      {games.map((game) => (
        <li key={game.slug} data-testid="game-card" data-game-slug={game.slug}>
          {link(
            game,
            <>
              <GameCover game={game} sizes={COVER_SIZES} />
              <span className="mt-3.5 block text-lg font-bold leading-[1.3]">{game.genre}</span>
              <span className="block text-[15px] text-muted-foreground">
                {STATUS_LINES[game.status]}
              </span>
            </>,
          )}
          {footer?.(game)}
        </li>
      ))}
    </ul>
  );
}
