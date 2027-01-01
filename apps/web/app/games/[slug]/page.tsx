import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { GameBrief } from "@/components/games/game-brief";
import { GameHero } from "@/components/games/game-hero";
import { GamePlay } from "@/components/games/game-play";
import { GameLinks } from "@/components/games/game-strip";
import { Newsletter } from "@/components/site/newsletter";
import { Button } from "@/components/ui/button";
import { shareImage } from "@/lib/games/art";
import { SHOWCASE_ENTRIES, SHOWCASE_GAMES, getShowcaseGame } from "@/lib/games/showcase";
import { jsonLdString, videoGameJsonLd } from "@/lib/seo";

const STRIP = SHOWCASE_ENTRIES.map(({ slug, title, href, tileY }) => ({
  slug,
  title,
  href,
  tileY,
}));

export function generateStaticParams() {
  return SHOWCASE_GAMES.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const game = getShowcaseGame(slug);
  if (!game) return {};

  const kind = `${game.genre.toLowerCase()} for ${game.platform === "iPhone" ? "iPhone" : "the browser"}`;
  const title = `${game.title} - Ship Shit Games`;
  const description = `${game.blurb} ${game.summary}`;
  const image = {
    url: shareImage(slug),
    width: 1200,
    height: 630,
    alt: `${game.title}: ${kind}`,
    type: "image/jpeg",
  };

  return {
    title: `${game.title}, ${kind}`,
    description,
    openGraph: {
      title,
      description,
      url: `https://shipshit.games/games/${game.slug}`,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = getShowcaseGame(slug);
  if (!game) notFound();

  return (
    <main data-theme={game.slug}>
      <script type="application/ld+json">{jsonLdString(videoGameJsonLd(game))}</script>
      <GameHero
        entries={[game]}
        eagerSlug={game.slug}
        titleTag="h1"
        actions={() => (
          <Button asChild>
            <a href="#play">{game.footage ? "Watch it played" : "See the concept art"}</a>
          </Button>
        )}
        strip={<GameLinks entries={STRIP} current={game.slug} />}
      />
      <GamePlay entries={[game]} location="game_play" />
      <GameBrief game={game} />
      <Newsletter />
    </main>
  );
}
