import type { Metadata } from "next";
import Link from "next/link";

import { GameHero } from "@/components/games/game-hero";
import { GamePlay } from "@/components/games/game-play";
import { GamePicker } from "@/components/games/game-strip";
import { GameWall } from "@/components/games/game-wall";
import { ShowcaseLink, ShowcaseProvider } from "@/components/home/showcase-provider";
import { Newsletter } from "@/components/site/newsletter";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { DEFAULT_GAME, SHOWCASE_GAMES, type ShowcaseGame } from "@/lib/games/showcase";

const DESCRIPTION =
  "Ten iPhone games in the works, from the horde shooter Scourge Survivors to the puzzles Neat Nook and Bus Jitters. Watch them played and hear when they ship.";

export const metadata: Metadata = {
  title: { absolute: "Ship Shit Games: ten iPhone games in the works" },
  description: DESCRIPTION,
};

const STRIP_GAMES = SHOWCASE_GAMES.map(({ slug, title }) => ({ slug, title }));

function heroActions(game: ShowcaseGame) {
  return (
    <>
      {game.footage ? (
        <Button asChild>
          <a href="#play">Watch it played</a>
        </Button>
      ) : null}
      <Button asChild variant={game.footage ? "inverse" : "default"}>
        <Link href={`/games/${game.slug}`}>
          Game page<span className="sr-only">: {game.title}</span>
        </Link>
      </Button>
    </>
  );
}

export default function Home() {
  return (
    <ShowcaseProvider>
      <h1 className="sr-only">Ship Shit Games</h1>
      <GameHero
        games={SHOWCASE_GAMES}
        eagerSlug={DEFAULT_GAME}
        titleTag="h2"
        actions={heroActions}
        strip={<GamePicker games={STRIP_GAMES} />}
      />
      <GamePlay games={SHOWCASE_GAMES} location="home_hero" />
      {/* Old links to homepage sections (/#releases, /#deadrot) land here. */}
      <span id="releases" />
      <span id="deadrot" />
      <section id="games" className="page-gutter py-17 desk:py-24">
        <SectionHeading>All ten games</SectionHeading>
        <GameWall
          games={SHOWCASE_GAMES}
          link={(game, card) => (
            <ShowcaseLink slug={game.slug} className="group block">
              {card}
            </ShowcaseLink>
          )}
        />
      </section>
      <Newsletter />
    </ShowcaseProvider>
  );
}
