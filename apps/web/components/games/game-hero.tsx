import type { CSSProperties, ReactNode } from "react";
import { getImageProps } from "next/image";

import { GameTitle } from "@/components/games/game-title";
import { gameArt } from "@/lib/games/art";
import type { ShowcaseEntry } from "@/lib/games/showcase";

/** Portrait cover on phones, wide art from 450px. Only the visible one loads. */
function HeroArt({ game, eager }: { game: ShowcaseEntry; eager: boolean }) {
  const shared = { alt: "", loading: eager ? "eager" : "lazy" } as const;
  const wide = getImageProps({
    ...shared,
    src: gameArt(game.slug, "hero"),
    width: 1664,
    height: 936,
    sizes: "100vw",
  });
  const portrait = getImageProps({
    ...shared,
    src: gameArt(game.slug, "cover"),
    width: 1032,
    height: 1376,
    sizes: "100vw",
    fetchPriority: eager ? "high" : undefined,
  });

  return (
    <div data-for={game.slug} className="hero-slide absolute inset-0">
      <picture>
        <source media="(min-width: 450px)" srcSet={wide.props.srcSet} sizes="100vw" />
        <img
          {...portrait.props}
          alt=""
          style={{ "--cover-y": game.coverY, "--hero-y": game.heroY, "--hero-x": game.heroX } as CSSProperties}
          className="h-[508px] w-full object-cover relative max-desk:mask-b-from-80% min-[450px]:max-desk:top-(--hero-y) object-[50%_var(--cover-y,0)] min-[450px]:object-[72%_0] desk:h-full desk:object-[72%_20%] desk:max-[1360px]:object-[var(--hero-x,72%)_20%]"
        />
      </picture>
    </div>
  );
}

/**
 * The full-height hero: art, drawn title, pitch, status and actions, with the
 * game strip along the bottom. The homepage passes every entry and the page theme
 * shows one; a game page passes its own game.
 */
export function GameHero<Entry extends ShowcaseEntry>({
  entries,
  eagerSlug,
  titleTag: TitleTag,
  actions,
  strip,
  children,
}: {
  entries: Entry[];
  /** The game whose art is on screen first. The others load when shown. */
  eagerSlug: string;
  titleTag: "h1" | "h2";
  actions: (game: Entry) => ReactNode;
  strip: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section
      data-hero
      className="scope-hero theme-fade relative h-[820px] overflow-hidden max-[359px]:h-[890px] bg-background text-foreground desk:h-screen desk:max-h-[1000px] desk:min-h-[760px]"
    >
      {children}
      {entries.map((game) => (
        <HeroArt key={game.slug} game={game} eager={game.slug === eagerSlug} />
      ))}
      <div aria-hidden className="hero-shade pointer-events-none absolute inset-0" />
      <div className="page-gutter absolute inset-x-0 bottom-[150px] z-10 desk:bottom-[216px]">
        {entries.map((game) => (
          <div key={game.slug} data-for={game.slug} className="max-w-[560px]">
            <TitleTag>
              <GameTitle
                game={game}
                eager={game.slug === eagerSlug}
                sizes="(min-width: 821px) 560px, 300px"
                className="mb-3.5 h-auto max-h-[150px] w-full object-contain object-[0_100%] desk:mb-5.5 desk:max-h-[330px] desk:max-w-[46vw]"
              />
            </TitleTag>
            <p className="mb-1.5 max-w-[34ch] text-xl leading-[1.55]">{game.blurb}</p>
            <p className="mb-4 text-base text-muted-foreground desk:mb-5.5">
              {game.genre}. {game.statusLine}.
            </p>
            <div className="flex flex-wrap gap-2.5">{actions(game)}</div>
          </div>
        ))}
      </div>
      {strip}
    </section>
  );
}
