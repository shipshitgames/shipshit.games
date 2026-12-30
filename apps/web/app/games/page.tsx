import type { Metadata } from "next";

import { GameWall } from "@/components/games/game-wall";
import { Newsletter } from "@/components/site/newsletter";
import { SectionHeading } from "@/components/site/section-heading";
import { TrackedLink } from "@/components/site/tracked-link";
import { SHOWCASE_ENTRIES } from "@/lib/games/showcase";

const DESCRIPTION =
  "The iPhone games in the works at Ship Shit Games: the world of Deadrot, Neat Nook and Bus Jitters.";
const SHARE_IMAGE = "/images/og/shipshit-games.jpg";

export const metadata: Metadata = {
  title: "Our games",
  description: DESCRIPTION,
  openGraph: {
    title: "Our games - Ship Shit Games",
    description: DESCRIPTION,
    url: "https://shipshit.games/games",
    images: [
      {
        url: SHARE_IMAGE,
        width: 1200,
        height: 630,
        alt: "Ship Shit Games with the covers of Deadrot, Neat Nook and Bus Jitters",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our games - Ship Shit Games",
    description: DESCRIPTION,
    images: [SHARE_IMAGE],
  },
};

export default function GamesPage() {
  return (
    <main>
      <section className="page-gutter pb-17 pt-32 desk:pb-24 desk:pt-40">
        <SectionHeading as="h1">Our games</SectionHeading>
        <p className="mt-5 max-w-[62ch] text-[19px] leading-[1.55]">
          Deadrot is one world with eight games in the making, all of them on deadrot.com. Neat
          Nook and Bus Jitters are puzzle games of their own. None is on the App Store yet.
        </p>
        <GameWall
          entries={SHOWCASE_ENTRIES}
          link={({ slug, href }, card) => (
            <TrackedLink
              href={href}
              event="game_click"
              eventProps={{ location: "gallery", game: slug }}
              className="group block"
            >
              {card}
            </TrackedLink>
          )}
        />
      </section>
      <Newsletter />
    </main>
  );
}
