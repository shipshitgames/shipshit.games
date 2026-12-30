import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import loreJson from "@/content/lore.json";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Eyebrow } from "@/components/site/eyebrow";
import { CharacterRoster } from "@/components/games/character-roster";
import { EnemyBestiary } from "@/components/games/enemy-bestiary";
import { GameWall } from "@/components/games/game-wall";
import { accentStyle } from "@/components/games/accent";
import { SectionHeading } from "@/components/site/section-heading";
import { getCharacters, getFaction, UNIVERSE } from "@/lib/content";
import { SHOWCASE_GAMES } from "@/lib/games/showcase";
import type { FactionEntry, LoreSnapshot } from "@/lib/content/types";

const SCOURGE_SLUG = "scourge";
const FACTION_SLUGS = ["the-pyre", "the-wardens", "the-listeners", SCOURGE_SLUG] as const;

/** Full bestiary for the enemy page; lib/content only exposes slug lookups. */
const BESTIARY = (loreJson as LoreSnapshot).bestiary;

export function generateStaticParams() {
  return FACTION_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  if (slug === SCOURGE_SLUG) {
    const description =
      "The Scourge: a host-takeover parasite with no shape of its own. Every known form in the Deadrot bestiary.";
    return {
      title: "The Scourge - Threat Dossier",
      description,
      openGraph: {
        title: "The Scourge - Ship Shit Games",
        description,
        url: "https://shipshit.games/factions/scourge",
      },
      twitter: { card: "summary_large_image", title: "The Scourge - Ship Shit Games", description },
    };
  }

  const faction = getFaction(slug);
  if (!faction) return {};

  return {
    title: `${faction.name} Faction Dossier`,
    description: faction.tagline,
    openGraph: {
      title: `${faction.name} - Ship Shit Games`,
      description: faction.tagline,
      url: `https://shipshit.games/factions/${faction.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${faction.name} - Ship Shit Games`,
      description: faction.tagline,
    },
  };
}

function Paragraphs({ text, className }: { text: string; className?: string }) {
  return (
    <>
      {text.split("\n\n").map((paragraph) => (
        <p key={paragraph.slice(0, 40)} className={className}>
          {paragraph}
        </p>
      ))}
    </>
  );
}

function FactionHero({
  slug,
  eyebrow,
  name,
  tagline,
  overview,
  aside,
}: {
  slug: string;
  eyebrow: string;
  name: string;
  tagline: string;
  overview: string;
  aside?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden page-gutter pb-16 pt-32">
      <div className="relative z-10">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Factions", href: "/factions" },
            { name, href: `/factions/${slug}` },
          ]}
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.5fr)] lg:items-start">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <SectionHeading as="h1" className="mt-5">
              {name}
            </SectionHeading>
            <p
              className="mt-7 max-w-2xl border-l-2 pl-4 font-display text-xl uppercase text-foreground"
              style={{ borderColor: "var(--accent)" }}
            >
              {tagline}
            </p>
            <div className="mt-6 max-w-2xl space-y-4">
              <Paragraphs text={overview} className="leading-relaxed text-muted-foreground" />
            </div>
          </div>
          {aside}
        </div>
      </div>
    </section>
  );
}

function GamesList({ faction }: { faction: FactionEntry }) {
  const games = SHOWCASE_GAMES.filter((game) => faction.gameSlugs.includes(game.slug));
  if (games.length === 0) return null;

  return (
    <section className="page-gutter py-20">
      <SectionHeading>Where they fight</SectionHeading>
      <GameWall
        games={games}
        link={(game, card) => (
          <Link href={`/games/${game.slug}`} className="group block">
            {card}
          </Link>
        )}
      />
    </section>
  );
}

function ScourgePage() {
  return (
    <main style={accentStyle("toxic")}>
      <FactionHero
        slug={SCOURGE_SLUG}
        eyebrow="The enemy — one mind, every body"
        name="The Scourge"
        tagline="It doesn't want to kill you. It wants to wear you."
        overview={UNIVERSE.premise}
        aside={
          <aside className="rounded-md border border-border bg-card/90 p-6">
            <Eyebrow>How the war is fought</Eyebrow>
            <div className="mt-4 space-y-5">
              {UNIVERSE.pillars.map((pillar) => (
                <div key={pillar.title} className="border-l border-toxic/50 pl-4">
                  <h2 className="text-base font-bold text-foreground">
                    {pillar.title}
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </aside>
        }
      />

      <EnemyBestiary
        creatures={BESTIARY}
        eyebrow="The bestiary"
        title="Every known form of the rot."
      />

      <section className="page-gutter py-20">
        <div className="rounded-md border border-border bg-card p-8">
          <Eyebrow>Fight back</Eyebrow>
          <SectionHeading className="mt-3">
            Pick a doctrine and hold the lane.
          </SectionHeading>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/factions"
              className="inline-flex items-center gap-2 text-xs font-bold text-toxic transition-colors hover:text-foreground"
            >
              The factions
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              href="/games"
              className="inline-flex items-center gap-2 text-xs font-bold text-toxic transition-colors hover:text-foreground"
            >
              The games
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default async function FactionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === SCOURGE_SLUG) return <ScourgePage />;

  const faction = getFaction(slug);
  if (!faction) notFound();

  const characters = getCharacters(faction.characterSlugs);

  return (
    <main style={accentStyle(faction.accent)}>
      <FactionHero
        slug={faction.slug}
        eyebrow={faction.doctrine}
        name={faction.name}
        tagline={faction.tagline}
        overview={faction.overview}
        aside={
          <aside className="space-y-6">
            <div className="rounded-md border border-border bg-card/90 p-6">
              <Eyebrow>Playstyle</Eyebrow>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{faction.playstyle}</p>
            </div>
            <div className="rounded-md border border-border bg-card/90 p-6">
              <Eyebrow>Crest</Eyebrow>
              <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">{faction.crestMotif}</p>
            </div>
          </aside>
        }
      />

      <section className="page-gutter py-20">
        <div>
          <Eyebrow>The rivalry, the Pact</Eyebrow>
          <blockquote
            className="mt-6 max-w-4xl space-y-4 border-l-2 bg-background/40 p-6 text-lg leading-relaxed text-foreground"
            style={{ borderColor: "var(--accent)" }}
          >
            <Paragraphs text={faction.rivalry} />
          </blockquote>
        </div>
      </section>

      <CharacterRoster
        characters={characters}
        accent={faction.accent}
        eyebrow="Roster"
        title={`Operators of ${faction.name}.`}
      />

      <GamesList faction={faction} />
    </main>
  );
}
