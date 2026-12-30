import type { Metadata } from "next";
import Link from "next/link";
import type { GameStatus } from "@shipshitgames/shared";

import { GameWall } from "@/components/games/game-wall";
import { PlayBuildLink } from "@/components/games/play-build-link";
import { Newsletter } from "@/components/site/newsletter";
import { SectionHeading } from "@/components/site/section-heading";
import { SHOWCASE_GAMES, STATUS_LINES, type ShowcaseGame } from "@/lib/games/showcase";

const DESCRIPTION =
  "The ten iPhone games in the works at Ship Shit Games, and how far along each one is.";
const SHARE_IMAGE = "/images/og/shipshit-games.jpg";

export const metadata: Metadata = {
  title: "All ten games",
  description: DESCRIPTION,
  openGraph: {
    title: "All ten games - Ship Shit Games",
    description: DESCRIPTION,
    url: "https://shipshit.games/games",
    images: [
      {
        url: SHARE_IMAGE,
        width: 1200,
        height: 630,
        alt: "Ship Shit Games and the covers of its ten games",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "All ten games - Ship Shit Games",
    description: DESCRIPTION,
    images: [SHARE_IMAGE],
  },
};

const STATUS_ORDER: GameStatus[] = ["finished", "playable", "in-dev", "prototype", "concept"];

const HEADINGS: Record<GameStatus, string> = {
  ...STATUS_LINES,
  prototype: "iPhone prototypes",
  concept: "iPhone concepts",
};

const GROUPS = STATUS_ORDER.flatMap((status) => {
  const games = SHOWCASE_GAMES.filter((game) => game.status === status);
  return games.length > 0 ? [{ status, games }] : [];
});

function BrowserPreview({ game }: { game: ShowcaseGame }) {
  if (!game.browserPreview) return null;
  return (
    <PlayBuildLink
      href={game.browserPreview.playUrl}
      game={game.slug}
      location="gallery"
      className="mt-1 inline-block py-1 text-[15px] font-bold underline underline-offset-4"
    >
      Browser preview<span className="sr-only"> of {game.title}</span>
    </PlayBuildLink>
  );
}

export default function GamesPage() {
  return (
    <main>
      <section className="page-gutter pb-17 pt-32 desk:pb-24 desk:pt-40">
        <SectionHeading as="h1">All ten games</SectionHeading>
        <p className="mt-5 max-w-[62ch] text-[19px] leading-[1.55]">
          Eight are set in the world of Deadrot. Neat Nook and Bus Jitters are puzzle games of
          their own. None is on the App Store yet. The Deadrot games began in the browser, and
          those early versions are still free to play.
        </p>
        {GROUPS.map(({ status, games }) => (
          <section key={status} aria-labelledby={`games-${status}`} className="mt-16">
            <h2 id={`games-${status}`} className="font-display text-3xl uppercase leading-none">
              {HEADINGS[status]}
            </h2>
            <GameWall
              games={games}
              link={(game, card) => (
                <Link href={`/games/${game.slug}`} className="group block">
                  {card}
                </Link>
              )}
              footer={(game) => <BrowserPreview game={game} />}
            />
          </section>
        ))}
      </section>
      <Newsletter />
    </main>
  );
}
