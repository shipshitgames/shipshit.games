"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

import { useShowcase } from "@/components/home/showcase-provider";
import { gameArt } from "@/lib/games/art";
import type { GameSlug } from "@/lib/content/types";
import { cn } from "@/lib/utils";

export interface StripGame {
  slug: GameSlug;
  title: string;
}

const STRIP =
  "page-gutter absolute inset-x-0 bottom-[18px] z-10 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] desk:bottom-7 desk:overflow-visible";
const TILE =
  "pick-tile relative cursor-pointer overflow-hidden outline-offset-2 focus-visible:outline-3 focus-visible:outline-foreground has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-foreground hover:[&_img]:brightness-100";

function TileArt({ slug }: { slug: GameSlug }) {
  return (
    <Image
      src={gameArt(slug, "cover")}
      alt=""
      width={1032}
      height={1376}
      sizes="190px"
      className="pick-art absolute -inset-x-3.5 -inset-y-1 h-[calc(100%+8px)] w-[calc(100%+28px)] max-w-none object-cover object-[50%_12%]"
    />
  );
}

/** Keeps the current tile in view where the strip scrolls sideways. */
function useCenteredTile(slug: GameSlug) {
  const strip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = strip.current;
    const tile = element?.querySelector<HTMLElement>(`[data-pick="${slug}"]`);
    if (!element || !tile) return;
    element.scrollTo({ left: tile.offsetLeft - (element.clientWidth - tile.clientWidth) / 2 });
  }, [slug]);
  return strip;
}

function Strip({ current, children }: { current: GameSlug; children: ReactNode }) {
  return (
    <div ref={useCenteredTile(current)} className={STRIP}>
      {children}
    </div>
  );
}

/** Homepage strip: radio buttons that switch the theme of the whole page. */
export function GamePicker({ games }: { games: StripGame[] }) {
  const { active, select, warm } = useShowcase();
  return (
    <fieldset>
      <legend className="sr-only">Choose a game</legend>
      <Strip current={active}>
        {games.map(({ slug, title }) => (
          <label
            key={slug}
            data-pick={slug}
            className={TILE}
            onPointerEnter={() => warm(slug)}
          >
            <input
              type="radio"
              name="game"
              value={slug}
              checked={slug === active}
              onChange={() => select(slug)}
              className="sr-only"
            />
            <span className="sr-only">{title}</span>
            <TileArt slug={slug} />
          </label>
        ))}
      </Strip>
    </fieldset>
  );
}

/** Game page strip: links to the other games. */
export function GameLinks({ games, current }: { games: StripGame[]; current: GameSlug }) {
  return (
    <nav aria-label="Games">
      <Strip current={current}>
        {games.map(({ slug, title }) => (
          <Link
            key={slug}
            href={`/games/${slug}`}
            data-pick={slug}
            aria-current={slug === current ? "page" : undefined}
            className={cn(TILE, "block")}
          >
            <span className="sr-only">{title}</span>
            <TileArt slug={slug} />
          </Link>
        ))}
      </Strip>
    </nav>
  );
}
