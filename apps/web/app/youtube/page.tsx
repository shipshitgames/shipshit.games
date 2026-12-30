import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, MonitorPlay, Radio, Terminal } from "lucide-react";

import { SectionHeading } from "@/components/site/section-heading";
import { Eyebrow } from "@/components/site/eyebrow";
import { TrackedLink } from "@/components/site/tracked-link";
import { Button } from "@/components/ui/button";
import { SITE_META } from "@/lib/content";
import { fetchLatestVideos } from "@/lib/youtube";

export const revalidate = 3600;

const CHANNEL_URL = "https://youtube.com/@ShipShitShow";

const FEATURED_ICONS = [Terminal, Radio] as const;
const FEATURED_LABELS = ["Latest build video", "Latest livestream"] as const;
const PUBLISHED_DATE_FORMAT = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export const metadata: Metadata = {
  title: "Ship Shit Show",
  description:
    "Watch Ship Shit Show videos and livestreams about using AI agents to build games.",
  openGraph: {
    title: "Ship Shit Show",
    description:
      "Latest Opus 4.8 game-building videos and livestreams from Ship Shit Games.",
    url: "https://shipshit.games/youtube",
    images: [
      {
        url: "/images/og/ship-shit-show.jpg",
        width: 1200,
        height: 630,
        alt: "Ship Shit Show",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ship Shit Show",
    description:
      "Latest game-building videos and livestreams from Ship Shit Games.",
    images: ["/images/og/ship-shit-show.jpg"],
  },
};

/** RSS dates are ISO; curated featured dates are already human-readable. */
function formatPublished(published: string): string {
  if (!published.includes("T")) return published;
  const date = new Date(published);
  if (Number.isNaN(date.getTime())) return published;
  return PUBLISHED_DATE_FORMAT.format(date);
}

export default async function YoutubePage() {
  const { videos: latest } = await fetchLatestVideos(6);

  return (
    <main>
      <section className="relative overflow-hidden page-gutter pb-20 pt-32">
        <div className="relative z-10">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:items-end">
            <div>
              <Eyebrow>Ship Shit Show</Eyebrow>
              <SectionHeading as="h1" className="mt-5 max-w-3xl">
                The game builds are on YouTube.
              </SectionHeading>
            </div>
            <div>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Watch us test frontier coding models against real game work:
                browser FPS builds, agent workflows, tool routing, and the messy
                parts of shipping in public.
              </p>
              <div className="mt-7">
                <Button asChild>
                  <TrackedLink
                    href={CHANNEL_URL}
                    event="channel_click"
                    eventProps={{ location: "youtube_page", action: "subscribe" }}
                  >
                    <MonitorPlay aria-hidden="true" />
                    Subscribe on YouTube
                  </TrackedLink>
                </Button>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {SITE_META.youtubeFeatured.map((video, index) => {
              const Icon = FEATURED_ICONS[index % FEATURED_ICONS.length];
              const label = FEATURED_LABELS[index % FEATURED_LABELS.length];
              const watchUrl = `https://www.youtube.com/watch?v=${video.videoId}`;
              return (
                <article
                  key={video.videoId}
                  className="rounded-md border border-border bg-card/90 p-5"
                >
                  <div className="aspect-video overflow-hidden rounded-md border border-border bg-background">
                    <iframe
                      className="h-full w-full"
                      src={`https://www.youtube.com/embed/${video.videoId}`}
                      title={video.title}
                      sandbox="allow-scripts allow-presentation allow-popups allow-popups-to-escape-sandbox"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                  <div className="mt-5 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-accent">
                    <Icon className="size-4" aria-hidden="true" />
                    <span>{label}</span>
                    <span className="text-muted-foreground">/</span>
                    <span className="text-muted-foreground">{formatPublished(video.published)}</span>
                  </div>
                  <h2 className="mt-3 font-display text-2xl uppercase leading-tight text-foreground">
                    {video.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {video.summary}
                  </p>
                  <TrackedLink
                    href={watchUrl}
                    event="video_click"
                    eventProps={{ videoId: video.videoId, location: "youtube_featured" }}
                    className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-accent transition-colors hover:text-foreground"
                  >
                    Watch on YouTube
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </TrackedLink>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="page-gutter py-16">
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Fresh from the channel</Eyebrow>
              <SectionHeading className="mt-3">
                Latest uploads
              </SectionHeading>
            </div>
            <TrackedLink
              href={CHANNEL_URL}
              event="channel_click"
              eventProps={{ location: "youtube_page", action: "all_videos" }}
              className="text-xs font-bold text-accent transition-colors hover:text-foreground"
            >
              All videos →
            </TrackedLink>
          </div>

          <div
            data-testid="latest-uploads"
            className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {latest.map((video) => (
              <TrackedLink
                key={video.videoId}
                href={`https://www.youtube.com/watch?v=${video.videoId}`}
                event="video_click"
                eventProps={{ videoId: video.videoId, location: "youtube_latest" }}
                className="group overflow-hidden rounded-md border border-border bg-card transition-colors duration-300 hover:border-accent"
              >
                <div className="relative aspect-video overflow-hidden bg-background">
                  <Image
                    unoptimized
                    src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`}
                    alt={`${video.title} thumbnail`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="font-mono text-xs text-muted-foreground">
                    {formatPublished(video.published)}
                  </p>
                  <h3 className="mt-2 font-display text-lg uppercase leading-tight text-foreground group-hover:text-accent">
                    {video.title}
                  </h3>
                </div>
              </TrackedLink>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
