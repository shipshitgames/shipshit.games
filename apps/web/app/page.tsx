import type { Metadata } from "next";
import Link from "next/link";

import { GameHero } from "@/components/games/game-hero";
import { GamePlay } from "@/components/games/game-play";
import { GamePicker } from "@/components/games/game-strip";
import { GameWall } from "@/components/games/game-wall";
import { ShowcaseLink, ShowcaseProvider } from "@/components/home/showcase-provider";
import { Newsletter } from "@/components/site/newsletter";
import { SectionHeading } from "@/components/site/section-heading";
import { TrackedLink } from "@/components/site/tracked-link";
import { Button } from "@/components/ui/button";
import { DEFAULT_ENTRY, SHOWCASE_ENTRIES, type ShowcaseEntry } from "@/lib/games/showcase";

export const metadata: Metadata = {
  title: { absolute: "Ship Shit Games: Deadrot, Neat Nook, Bus Jitters, Big Forehead and Goliath Falls" },
  description:
    "The iPhone games in the works at Ship Shit Games: the world of Deadrot, the puzzles Neat Nook and Bus Jitters, and the party game Big Forehead. Plus Goliath Falls, a giant hunt for AI Game Jam 2027.",
};

const STRIP = SHOWCASE_ENTRIES.map(({ slug, title, href, tileY }) => ({
  slug,
  title,
  href,
  tileY,
}));

function heroActions({ slug, title, href, footage }: ShowcaseEntry) {
  const watch = <a href="#play">{footage ? "Watch it played" : "See the concept art"}</a>;
  if (slug === "deadrot") {
    return (
      <>
        <Button asChild>
          <TrackedLink
            href={href}
            event="game_click"
            eventProps={{ location: "home_hero", game: slug }}
          >
            Go to deadrot.com
          </TrackedLink>
        </Button>
        <Button asChild variant="inverse">
          {watch}
        </Button>
      </>
    );
  }
  return (
    <>
      <Button asChild>{watch}</Button>
      <Button asChild variant="inverse">
        <Link href={href}>
          Game page<span className="sr-only">: {title}</span>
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
        entries={SHOWCASE_ENTRIES}
        eagerSlug={DEFAULT_ENTRY}
        titleTag="h2"
        actions={heroActions}
        strip={<GamePicker entries={STRIP} />}
      />
      <GamePlay entries={SHOWCASE_ENTRIES} location="home_hero" />
      {/* Old links to the homepage section /#releases land here. */}
      <span id="releases" />
      <section id="games" className="page-gutter py-17 desk:py-24">
        <SectionHeading>What we’re making</SectionHeading>
        <GameWall
          entries={SHOWCASE_ENTRIES}
          link={(entry, card) => (
            <ShowcaseLink slug={entry.slug} className="group block">
              {card}
            </ShowcaseLink>
          )}
        />
      </section>
      <Newsletter />
    </ShowcaseProvider>
  );
}
