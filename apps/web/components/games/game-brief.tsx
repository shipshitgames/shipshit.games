import { Check } from "lucide-react";

import { GameCover } from "@/components/games/game-cover";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { SectionHeading } from "@/components/site/section-heading";
import type { ShowcaseGame } from "@/lib/games/showcase";

/** Cover, status and what the game contains. */
export function GameBrief({ game }: { game: ShowcaseGame }) {
  return (
    <section
      id="details"
      className="page-gutter grid gap-10 py-17 desk:grid-cols-[minmax(0,380px)_1fr] desk:gap-16 desk:py-24"
    >
      <GameCover
        game={game}
        sizes="(min-width: 821px) 380px, 100vw"
        className="self-start max-desk:order-last"
      />
      <div>
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Games", href: "/games" },
            { name: game.title, href: `/games/${game.slug}` },
          ]}
        />
        <SectionHeading className="mt-6">{game.statusLine}</SectionHeading>
        <p className="mt-5 max-w-[56ch] text-[19px] leading-[1.55]">{game.summary}</p>
        <ul className="mt-7 space-y-3 text-[17px]">
          {game.highlights.map((point) => (
            <li key={point} className="flex gap-3">
              <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 stroke-3" />
              {point}
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-[56ch] text-muted-foreground">
          {game.title} {game.platform === "iPhone" ? "isn’t on the App Store yet" : "isn’t out yet"}.
        </p>
      </div>
    </section>
  );
}
