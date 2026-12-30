import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { GAMES } from "@shipshitgames/shared";

import { SectionHeading } from "@/components/site/section-heading";
import { Eyebrow } from "@/components/site/eyebrow";
import { Button } from "@/components/ui/button";
import { AssetBrowser, type GameOption } from "@/components/assets/asset-browser";
import { VariantMatrix } from "@/components/assets/variant-matrix";
import { assetSrc, formatDimensions } from "@/components/assets/asset-meta";
import { CONTENT_MANIFEST, getAssetIndex } from "@/lib/content";

export const metadata: Metadata = {
  title: "Asset Gallery",
  description:
    "A gallery of Ship Shit Games generated thumbnails, portraits, and production-ready game assets.",
  openGraph: {
    title: "Ship Shit Games Asset Gallery",
    description:
      "Generated game thumbnails, faction portraits, and production assets from the Ship Shit Games pipeline.",
    url: "https://shipshit.games/assets",
    images: [
      {
        url: "/images/og/assets.jpg",
        width: 1200,
        height: 630,
        alt: "Ship Shit Games asset gallery",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ship Shit Games Asset Gallery",
    description:
      "Generated game thumbnails, faction portraits, and production assets from the Ship Shit Games pipeline.",
    images: ["/images/og/assets.jpg"],
  },
};

const GAME_OPTIONS: GameOption[] = GAMES.map((game) => ({
  slug: game.slug,
  title: game.title,
}));

const GAME_TITLES: Record<string, string> = Object.fromEntries(
  GAMES.map((game) => [game.slug, game.title])
);

/** The locked grading pipeline every render passes before it ships. */
const GRADE_LOCKS = [
  "110px grid",
  "DOOM palette lock",
  "ordered dither",
  "lossless WebP",
  "alpha defringe",
] as const;

export default function AssetsPage() {
  const assetIndex = getAssetIndex();
  const { counts } = CONTENT_MANIFEST;

  const covers = assetIndex.filter((entry) => entry.kind === "cover").slice(0, 6);
  const swarmRender = assetIndex.find(
    (entry) => entry.id === "entity:scourge-swarm:scourge-survivors"
  );
  const swarmRuntime = assetIndex.find(
    (entry) => entry.id === "runtime:scourge-survivors:enemy-melee"
  );

  return (
    <main>
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden page-gutter pb-20 pt-32"
      >
        <div className="relative z-10">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.78fr)_minmax(360px,1fr)] lg:items-center">
            <div>
              <Eyebrow>Assetgen showcase</Eyebrow>
              <SectionHeading as="h1" className="mt-5 max-w-4xl">
                Game art, generated for shipping.
              </SectionHeading>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {counts.sprites} production sprites across {counts.games} games, generated in
                canon. Every render is palette-locked to the DOOM ramp, indexed with its
                provenance, and registered where the Deadrot runtime can actually use it —
                {" "}{counts.assets} cataloged assets and counting.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button asChild>
                  <a href="https://docs.shipshit.games/tools/assetgen" target="_blank" rel="noreferrer">
                    Read assetgen docs
                    <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {covers.map((cover, coverIndex) => (
                <div
                  key={cover.id}
                  className="group relative aspect-[1200/630] overflow-hidden rounded-md border border-border bg-card"
                >
                  <Image
                    unoptimized
                    src={assetSrc(cover)}
                    alt={`${cover.name} generated key art`}
                    fill
                    sizes="(min-width: 1024px) 280px, 50vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                    priority={coverIndex === 0}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-void via-void/75 to-transparent p-3">
                    <p className="text-sm font-bold leading-tight text-foreground">
                      {cover.game ? (GAME_TITLES[cover.game] ?? cover.name) : cover.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: counts.assets, label: "Cataloged assets" },
              { value: counts.sprites, label: "Production sprites" },
              { value: counts.games, label: "Game fronts" },
              { value: counts.factions, label: "Factions in canon" },
            ].map((stat) => (
              <div key={stat.label} className="bg-card px-5 py-5">
                <span className="font-display text-4xl leading-none text-foreground">
                  {stat.value}
                </span>
                <span className="mt-2 block text-xs font-bold text-accent">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BROWSER ──────────────────────────────────────────────────────── */}
      <section className="page-gutter py-20">
        <div>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>The armory</Eyebrow>
              <SectionHeading className="mt-3">
                Browse every asset
              </SectionHeading>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              The full committed index: cross-game entity renders, runtime sprites,
              faction portraits, and covers. Filter by game, kind, or faction —
              click any card for pixel-perfect preview and provenance.
            </p>
          </div>

          <div className="mt-10">
            <AssetBrowser assets={assetIndex} games={GAME_OPTIONS} gameTitles={GAME_TITLES} />
          </div>
        </div>
      </section>

      {/* ── VARIANT MATRIX ───────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden page-gutter py-20"
      >
        <div className="relative z-10">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>One entity, every front</Eyebrow>
              <SectionHeading className="mt-3">
                Same canon, new camera
              </SectionHeading>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              One canon entity, re-rendered for each game&apos;s camera and art
              direction: FPS billboards for Scourge Survivors, top-down lane reads
              for Deadlane, battlefield silhouettes for Pactfall.
            </p>
          </div>

          <div className="mt-10">
            <VariantMatrix assets={assetIndex} gameTitles={GAME_TITLES} />
          </div>
        </div>
      </section>

      {/* ── PROCESS: PROMPT → RENDER → GRADE → SHIP ─────────────────────── */}
      <section className="page-gutter py-20">
        <div>
          <Eyebrow>The pipeline</Eyebrow>
          <SectionHeading className="mt-3">
            Prompt → Render → Grade → Ship
          </SectionHeading>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            The same entity, walked through the real pipeline. This is the Swarm
            Ripper — Scourge fodder — from canon prompt to registered runtime sprite.
          </p>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {/* 01 Prompt */}
            <div className="flex flex-col rounded-md border border-border bg-card p-6">
              <span className="text-sm font-bold text-accent">
                01 · Prompt
              </span>
              <h3 className="mt-3 font-display text-xl uppercase text-foreground">
                Written in canon
              </h3>
              {swarmRender?.promptBase ? (
                <blockquote className="mt-4 flex-1 rounded-md border border-border bg-background p-4 font-mono text-xs leading-relaxed text-muted-foreground">
                  “{swarmRender.promptBase}”
                </blockquote>
              ) : (
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                  Every render starts from the entity&apos;s canon prompt base —
                  faction rules, host family, palette constraints.
                </p>
              )}
              <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                prompt base · scourge-swarm
              </p>
            </div>

            {/* 02 Render */}
            <div className="flex flex-col rounded-md border border-border bg-card p-6">
              <span className="text-sm font-bold text-accent">
                02 · Render
              </span>
              <h3 className="mt-3 font-display text-xl uppercase text-foreground">
                Per-game variant
              </h3>
              {swarmRender ? (
                <div className="mt-4 flex flex-1 items-center justify-center rounded-md border border-border bg-background p-4">
                  <Image
                    src={assetSrc(swarmRender)}
                    alt="Swarm Ripper rendered for Scourge Survivors"
                    width={swarmRender.dimensions?.[0] ?? 256}
                    height={swarmRender.dimensions?.[1] ?? 256}
                    sizes="10rem"
                    unoptimized
                    className="max-h-40 [image-rendering:pixelated]"
                  />
                </div>
              ) : null}
              <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                scourge-survivors front
                {swarmRender?.dimensions
                  ? ` · ${formatDimensions(swarmRender.dimensions)}`
                  : null}
              </p>
            </div>

            {/* 03 Grade */}
            <div className="flex flex-col rounded-md border border-border bg-card p-6">
              <span className="text-sm font-bold text-accent">
                03 · Grade
              </span>
              <h3 className="mt-3 font-display text-xl uppercase text-foreground">
                Locked pipeline
              </h3>
              <ul className="mt-4 flex-1 space-y-2">
                {GRADE_LOCKS.map((lock) => (
                  <li
                    key={lock}
                    className="border-l border-accent/60 pl-3 font-mono text-xs uppercase tracking-widest text-muted-foreground"
                  >
                    {lock}
                  </li>
                ))}
              </ul>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                no anti-aliasing survives
              </p>
            </div>

            {/* 04 Ship */}
            <div className="flex flex-col rounded-md border border-border bg-card p-6">
              <span className="text-sm font-bold text-accent">
                04 · Ship
              </span>
              <h3 className="mt-3 font-display text-xl uppercase text-foreground">
                Into the runtime
              </h3>
              {swarmRuntime ? (
                <div className="mt-4 flex flex-1 items-center justify-center rounded-md border border-border bg-background p-4">
                  <Image
                    src={assetSrc(swarmRuntime)}
                    alt="Swarm Ripper runtime sprite in the Scourge Survivors build"
                    width={swarmRuntime.dimensions?.[0] ?? 256}
                    height={swarmRuntime.dimensions?.[1] ?? 256}
                    sizes="10rem"
                    unoptimized
                    className="max-h-40 [image-rendering:pixelated]"
                  />
                </div>
              ) : null}
              <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                registered in the Deadrot asset package
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
