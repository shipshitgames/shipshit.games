import Image from "next/image";

import { SectionHeading } from "@/components/site/section-heading";
import { Eyebrow } from "@/components/site/eyebrow";
import { accentStyle } from "@/components/games/accent";
import type { BestiaryEntry } from "@/lib/content/types";

/**
 * Scourge threat cards — toxic accent is canon here (and only here).
 * Renders nothing when there are no creatures.
 */
export function EnemyBestiary({
  creatures,
  eyebrow = "Known threats",
  title = "What the breach sends at you.",
}: {
  creatures: BestiaryEntry[];
  eyebrow?: string;
  title?: string;
}) {
  if (creatures.length === 0) return null;

  return (
    <section style={accentStyle("toxic")} className="page-gutter py-20">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <SectionHeading className="mt-3 max-w-3xl">
          {title}
        </SectionHeading>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {creatures.map((creature) => (
            <article
              key={creature.slug}
              className="group flex flex-col overflow-hidden rounded-md border border-border bg-card transition-all duration-300 hover:border-toxic/60 hover:shadow-[0_0_36px_-14px_var(--color-toxic)]"
            >
              <div className="relative flex h-44 items-end justify-center overflow-hidden border-b border-border/60 bg-background">
                <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_100%,color-mix(in_srgb,var(--color-toxic)_10%,transparent),transparent_70%)]" />
                {creature.spritePath ? (
                  <Image
                    unoptimized
                    src={creature.spritePath}
                    alt={`${creature.name} sprite`}
                    width={160}
                    height={160}
                    className="relative h-40 w-40 object-contain [image-rendering:pixelated] transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <span className="relative pb-16 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    No sprite synced
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-bold text-toxic">
                  {creature.tier}
                </p>
                <h3 className="mt-2 font-display text-2xl uppercase leading-none text-foreground">
                  {creature.name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{creature.tagline}</p>

                <ul className="mt-4 space-y-1.5 border-t border-border/60 pt-4">
                  {creature.gameplayRead.slice(0, 3).map((read) => (
                    <li key={read} className="flex gap-2 font-mono text-[11px] leading-relaxed text-muted-foreground">
                      <span aria-hidden="true" className="text-toxic">
                        ▸
                      </span>
                      {read}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
