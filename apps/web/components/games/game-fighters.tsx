import Image from "next/image";

import { GameFootage } from "@/components/games/game-footage";
import { SectionHeading } from "@/components/site/section-heading";
import { fighterMedia } from "@/lib/games/art";
import type { GameFighter } from "@/lib/games/showcase";

const CLIP_SIZE = { width: 640, height: 512 };

/** The playable fighters: portrait, own clip, name and one line. */
export function GameFighters({
  slug,
  heading,
  fighters,
}: {
  slug: string;
  heading: string;
  fighters: GameFighter[];
}) {
  return (
    <section
      id="fighters"
      className="page-gutter border-t border-border py-17 desk:py-24"
    >
      <SectionHeading>{heading}</SectionHeading>
      <ul className="mt-10 grid gap-8 desk:grid-cols-4 desk:gap-5">
        {fighters.map((fighter) => {
          const { portrait, video, poster } = fighterMedia(slug, fighter.slug);
          return (
            <li
              key={fighter.slug}
              className="grid grid-cols-[2fr_3fr] items-start gap-4 desk:block"
            >
              <div className="relative aspect-2/3 overflow-hidden rounded-(--card-radius)">
                <Image
                  src={portrait}
                  alt=""
                  fill
                  sizes="(min-width: 821px) 24vw, 38vw"
                  className="object-cover"
                />
              </div>
              <div>
                <GameFootage
                  title={fighter.name}
                  video={video}
                  poster={poster}
                  {...CLIP_SIZE}
                  className="rounded-(--card-radius) desk:mt-3"
                />
                <h3 className="mt-3.5 font-display text-3xl uppercase leading-none">
                  {fighter.name}
                </h3>
                <p className="mt-1.5 text-muted-foreground">{fighter.line}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
