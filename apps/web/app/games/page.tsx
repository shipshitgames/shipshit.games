import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, Smartphone } from "lucide-react";
import { GAMES } from "@shipshitgames/shared";

import { Backdrop } from "@/components/site/atmosphere";
import { Eyebrow } from "@/components/site/eyebrow";
import { Button } from "@/components/ui/button";
import { GameGalleryGrid } from "@/components/games/game-gallery-grid";
import type { GalleryGame } from "@/components/games/game-card";
import { getCharacters, getGameLore } from "@/lib/content";

export const metadata: Metadata = {
  title: "Game Gallery",
  description:
    "The ten iPhone games in the works at Ship Shit Games, and how far along each one is.",
  openGraph: {
    title: "Ship Shit Games Game Gallery",
    description:
      "The ten iPhone games in the works at Ship Shit Games, and how far along each one is.",
    url: "https://shipshit.games/games",
    images: [
      {
        url: "/images/og/shipshit-games.jpg",
        width: 1200,
        height: 630,
        alt: "Ship Shit Games game gallery",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ship Shit Games Game Gallery",
    description:
      "The ten iPhone games in the works at Ship Shit Games, and how far along each one is.",
    images: ["/images/og/shipshit-games.jpg"],
  },
};

/** Join the shared gallery catalogue with committed lore (tagline, accent, roster sprites). */
function buildGalleryGames(): GalleryGame[] {
  return GAMES.map((game) => {
    const lore = getGameLore(game.slug);
    const sprites = lore
      ? getCharacters(lore.characterSlugs)
          .filter((character) => character.spritePath !== null)
          .slice(0, 3)
          .map((character) => ({ name: character.name, src: character.spritePath as string }))
      : [];

    return {
      slug: game.slug,
      title: game.title,
      status: game.status,
      genre: lore?.genre ?? game.genre,
      faction: lore?.factionName ?? game.faction,
      tagline: lore?.tagline ?? game.blurb,
      coverPath: game.coverPath,
      accent: lore?.accent ?? "blood",
      browserPreview: game.browserPreview,
      sprites,
    };
  });
}

export default function GamesPage() {
  const games = buildGalleryGames();

  return (
    <main>
      <section className="relative overflow-hidden border-b border-gunmetal/40 px-6 pb-16 pt-32">
        <Backdrop />
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(320px,0.58fr)] lg:items-end">
            <div>
              <Eyebrow>iPhone games</Eyebrow>
              <h1 className="text-glow mt-5 max-w-4xl font-display text-5xl font-bold uppercase leading-[0.9] tracking-tight text-bone sm:text-7xl">
                Ten games in the works.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ash">
                Eight are set in the world of Deadrot. Neat Nook and Bus Jitters are
                puzzle games of their own. None is on the App Store yet, so each
                card shows how far along the game is.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button asChild size="xl" className="font-display uppercase tracking-widest shadow-ember">
                  <a href="https://deadrot.com" target="_blank" rel="noreferrer">
                    Play the browser previews
                    <ExternalLink aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  asChild
                  size="xl"
                  variant="outline"
                  className="border-gunmetal font-display uppercase tracking-widest text-bone hover:border-hellfire hover:text-hellfire"
                >
                  <Link href="/factions">Meet the factions</Link>
                </Button>
              </div>
            </div>

            <div className="rounded-md border border-gunmetal bg-coal/90 p-6">
              <div className="flex items-center gap-3">
                <Smartphone className="size-5 text-hellfire" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold uppercase tracking-tight text-bone">
                  What you can play today
                </h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ash">
                The Deadrot games began in the browser. Those early versions are
                still free to play and need no account. The iPhone games are
                separate builds, so expect them to look and play differently.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <GameGalleryGrid games={games} />
        </div>
      </section>
    </main>
  );
}
