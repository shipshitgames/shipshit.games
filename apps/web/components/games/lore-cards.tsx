import type { CSSProperties } from "react";
import Image from "next/image";

import { SectionHeading } from "@/components/site/section-heading";
import { Eyebrow } from "@/components/site/eyebrow";
import { accentVar } from "@/components/games/accent";
import { characterArt } from "@/lib/games/faction-art";
import type { AccentToken } from "@/lib/content/types";
import { cn } from "@/lib/utils";

interface LoreCard {
  slug: string;
  name: string;
  tagline: string;
  gameplayRead: string[];
  accent: AccentToken;
}

/**
 * Characters or creatures from the story files. The ones with approved art come
 * first with their picture; the rest are text only.
 */
export function LoreCards<T extends LoreCard>({
  entries,
  label,
  eyebrow,
  title,
}: {
  entries: T[];
  label: (entry: T) => string;
  eyebrow: string;
  title: string;
}) {
  if (entries.length === 0) return null;
  const pictured = entries.filter((entry) => characterArt(entry.slug));
  const others = entries.filter((entry) => !characterArt(entry.slug));
  // A single picture sits beside its text instead of leaving a hole in a row.
  const isSingle = pictured.length === 1;

  return (
    <section className="page-gutter py-20">
      <Eyebrow>{eyebrow}</Eyebrow>
      <SectionHeading className="mt-3 max-w-3xl">{title}</SectionHeading>
      {[pictured, others].map((group) =>
        group.length === 0 ? null : (
          <ul
            key={group === pictured ? "pictured" : "others"}
            className={cn(
              "mt-5 grid gap-5 first-of-type:mt-10",
              group === others && "sm:grid-cols-2 lg:grid-cols-3",
              group === pictured && !isSingle && "grid-cols-2 lg:grid-cols-4",
            )}
          >
            {group.map((entry) => {
              const art = characterArt(entry.slug);
              return (
                <li
                  key={entry.slug}
                  style={{ "--accent": accentVar(entry.accent) } as CSSProperties}
                  className={cn(
                    "flex min-w-0 flex-col overflow-hidden rounded-md border border-border bg-card",
                    art && isSingle && "sm:flex-row",
                  )}
                >
                  {art ? (
                    <Image
                      src={art.src}
                      alt={art.alt}
                      width={640}
                      height={art.height}
                      sizes="(min-width: 1024px) 320px, 50vw"
                      className={cn("h-auto w-full", isSingle && "sm:w-72")}
                    />
                  ) : null}
                  <div className={cn("p-4 sm:p-5", art && isSingle && "sm:self-center sm:p-8")}>
                    <p className="text-xs font-bold text-[var(--accent)]">{label(entry)}</p>
                    <h3 className="mt-2 font-display text-2xl uppercase leading-none text-foreground">
                      {entry.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {entry.tagline}
                    </p>
                    <ul className="mt-4 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted-foreground marker:text-[var(--accent)]">
                      {entry.gameplayRead.slice(0, 3).map((read) => (
                        <li key={read}>{read}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        ),
      )}
    </section>
  );
}
