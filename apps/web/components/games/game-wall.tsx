import type { ReactNode } from "react";

import { GameCover } from "@/components/games/game-cover";
import type { ShowcaseEntry } from "@/lib/games/showcase";

/** Wall of covers: four across, two by two on phones. */
export function GameWall({
  entries,
  link,
}: {
  entries: ShowcaseEntry[];
  /** What a cover links to. */
  link: (entry: ShowcaseEntry, card: ReactNode) => ReactNode;
}) {
  return (
    <ul className="mt-10 grid grid-cols-2 gap-x-4.5 gap-y-8 desk:grid-cols-4">
      {entries.map((entry) => (
        <li key={entry.slug} data-testid="game-card" data-game-slug={entry.slug}>
          {link(
            entry,
            <>
              <GameCover game={entry} sizes="(min-width: 821px) 23vw, 50vw" />
              <span className="mt-3.5 block text-lg font-bold leading-[1.3]">{entry.genre}</span>
              <span className="block text-[15px] text-muted-foreground">{entry.statusLine}</span>
            </>,
          )}
        </li>
      ))}
    </ul>
  );
}
