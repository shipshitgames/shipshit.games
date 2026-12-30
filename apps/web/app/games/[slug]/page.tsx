import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { FactionLinkCard } from "@/components/games/faction-link-card";
import { GameBrief } from "@/components/games/game-brief";
import { GameHero } from "@/components/games/game-hero";
import { GamePlay } from "@/components/games/game-play";
import { GameRoadmap } from "@/components/games/game-roadmap";
import { GameLinks } from "@/components/games/game-strip";
import { GameWorld } from "@/components/games/game-world";
import { PlayBuildLink } from "@/components/games/play-build-link";
import { WatchTheBuild } from "@/components/games/watch-the-build";
import { Newsletter } from "@/components/site/newsletter";
import { Button } from "@/components/ui/button";
import { getCharacters, getCreatures, getFaction, getGameLore } from "@/lib/content";
import { shareImage } from "@/lib/games/art";
import { SHOWCASE_GAMES, getShowcaseGame, type ShowcaseGame } from "@/lib/games/showcase";
import { fetchRoadmap } from "@/lib/github";
import { jsonLdString, videoGameJsonLd } from "@/lib/seo";
import { fetchLatestVideos } from "@/lib/youtube";

export const revalidate = 3600;

const STRIP_GAMES = SHOWCASE_GAMES.map(({ slug, title }) => ({ slug, title }));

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

  const title = `${game.title} - Ship Shit Games`;
  const description = `${game.blurb} ${game.summary}`;
  const image = {
    url: shareImage(slug),
    width: 1200,
    height: 630,
    alt: `${game.title}: ${game.genre.toLowerCase()} for iPhone`,
    type: "image/jpeg",
  };

  return {
    title: `${game.title}, ${game.genre.toLowerCase()} for iPhone`,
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

function heroActions(game: ShowcaseGame) {
  return (
    <>
      {game.footage ? (
        <Button asChild>
          <a href="#play">Watch it played</a>
        </Button>
      ) : null}
      {game.browserPreview ? (
        <Button asChild variant={game.footage ? "inverse" : "default"}>
          <PlayBuildLink
            href={game.browserPreview.playUrl}
            game={game.slug}
            location="game_detail"
          >
            Play the browser preview
          </PlayBuildLink>
        </Button>
      ) : null}
    </>
  );
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = getShowcaseGame(slug);
  if (!game) notFound();

  const lore = getGameLore(slug);
  const fighters = getCharacters(lore?.characterSlugs ?? []);
  const enemies = getCreatures(lore?.enemySlugs ?? []).map((creature) => ({
    ...creature,
    role: creature.tier.replace("-", " "),
  }));
  const faction = lore?.factionSlug ? getFaction(lore.factionSlug) : null;

  const [roadmap, latest] = await Promise.all([fetchRoadmap(), fetchLatestVideos(3)]);
  const board = roadmap.data.boards.find((b) => b.scope === slug) ?? null;

  return (
    <main data-theme={game.slug}>
      <script type="application/ld+json">{jsonLdString(videoGameJsonLd(game))}</script>
      <GameHero
        games={[game]}
        eagerSlug={game.slug}
        titleTag="h1"
        actions={heroActions}
        strip={<GameLinks games={STRIP_GAMES} current={game.slug} />}
      />
      <GamePlay games={[game]} location="game_play" />
      <GameBrief game={game} />
      {lore ? <GameWorld features={lore.features} fighters={fighters} enemies={enemies} /> : null}
      {board ? <GameRoadmap board={board} /> : null}
      <WatchTheBuild videos={latest.videos} />
      {faction ? <FactionLinkCard faction={faction} /> : null}
      <Newsletter />
    </main>
  );
}
