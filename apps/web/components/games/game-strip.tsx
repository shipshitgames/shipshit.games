"use client";

import Image from "next/image";

import { useShowcase } from "@/components/home/showcase-provider";
import { TrackedLink } from "@/components/site/tracked-link";
import { gameArt } from "@/lib/games/art";
import type { EntrySlug, ShowcaseEntry } from "@/lib/games/showcase";
import { cn } from "@/lib/utils";

export type StripEntry = Pick<ShowcaseEntry, "slug" | "title" | "href" | "tileY">;

const STRIP =
  "page-gutter absolute inset-x-0 bottom-[18px] z-10 flex gap-2 desk:bottom-7";
const TILE =
  "pick-tile relative cursor-pointer overflow-hidden outline-offset-2 focus-visible:outline-3 focus-visible:outline-foreground has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-foreground hover:[&_img]:brightness-100";

function TileArt({ slug, tileY = "12%" }: Pick<StripEntry, "slug" | "tileY">) {
  return (
    <Image
      src={gameArt(slug, "cover")}
      alt=""
      width={1032}
      height={1376}
      sizes="(min-width: 821px) 340px, 170px"
      className="pick-art absolute -inset-x-3.5 -inset-y-1 h-[calc(100%+8px)] w-[calc(100%+28px)] max-w-none object-cover"
      style={{ objectPosition: `50% ${tileY}` }}
    />
  );
}

/** Homepage strip: radio buttons that switch the theme of the whole page. */
export function GamePicker({ entries }: { entries: StripEntry[] }) {
  const { active, select, warm } = useShowcase();
  return (
    <fieldset>
      <legend className="sr-only">Choose a game</legend>
      <div className={STRIP}>
        {entries.map(({ slug, title, tileY }) => (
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
            <TileArt slug={slug} tileY={tileY} />
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Game page strip: links to the other entries. */
export function GameLinks({ entries, current }: { entries: StripEntry[]; current: EntrySlug }) {
  return (
    <nav aria-label="Games">
      <div className={STRIP}>
        {entries.map(({ slug, title, href, tileY }) => (
          <TrackedLink
            key={slug}
            href={href}
            event="game_click"
            eventProps={{ location: "game_strip", game: slug }}
            data-pick={slug}
            aria-current={slug === current ? "page" : undefined}
            className={cn(TILE, "block")}
          >
            <span className="sr-only">{title}</span>
            <TileArt slug={slug} tileY={tileY} />
          </TrackedLink>
        ))}
      </div>
    </nav>
  );
}
