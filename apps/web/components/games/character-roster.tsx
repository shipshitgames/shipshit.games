import type { CSSProperties } from "react";
import Image from "next/image";

import { SectionHeading } from "@/components/site/section-heading";
import { Eyebrow } from "@/components/site/eyebrow";
import { accentStyle, accentVar } from "@/components/games/accent";
import type { AccentToken, CharacterEntry } from "@/lib/content/types";

/**
 * Character card grid. Defaults to the detail-page "Playable operators"
 * framing; faction pages reuse it with their own eyebrow/title.
 * Renders nothing when the roster is empty.
 */
export function CharacterRoster({
  characters,
  accent,
  eyebrow = "Playable operators",
  title = "Pick your way into the breach.",
}: {
  characters: CharacterEntry[];
  accent: AccentToken;
  eyebrow?: string;
  title?: string;
}) {
  if (characters.length === 0) return null;

  return (
    <section style={accentStyle(accent)} className="page-gutter py-20">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <SectionHeading className="mt-3 max-w-3xl">
          {title}
        </SectionHeading>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {characters.map((character) => (
            <article
              key={character.slug}
              style={{ "--accent": accentVar(character.accent) } as CSSProperties}
              className="group flex flex-col overflow-hidden rounded-md border border-border bg-card transition-all duration-300 hover:border-[var(--accent)] hover:shadow-[0_0_36px_-14px_var(--accent)]"
            >
              <div className="relative flex h-44 items-end justify-center overflow-hidden border-b border-border/60 bg-background">
                {character.spritePath ? (
                  <Image
                    unoptimized
                    src={character.spritePath}
                    alt={`${character.name} sprite`}
                    width={160}
                    height={160}
                    className="h-40 w-40 object-contain [image-rendering:pixelated] transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <span className="pb-16 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    No sprite synced
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-bold text-[var(--accent)]">
                  {character.role}
                </p>
                <h3 className="mt-2 font-display text-2xl uppercase leading-none text-foreground">
                  {character.name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{character.tagline}</p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {character.gameplayRead.slice(0, 3).map((read) => (
                    <li
                      key={read}
                      className="rounded-md border border-border bg-background/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                    >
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
