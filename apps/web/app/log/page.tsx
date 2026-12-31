import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { SectionHeading } from "@/components/site/section-heading";
import { Eyebrow } from "@/components/site/eyebrow";
import { EventRow } from "@/components/log/event-feed";
import { groupEventsByDay, utcDay } from "@/components/log/event-feed-utils";
import { fetchActivity } from "@/lib/github";
import { STUDIO_SHARE_IMAGE } from "@/lib/share-image";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Build Log",
  description:
    "The raw shipping record of Ship Shit Games: merged PRs and commits across the studio and DEADROT repos, straight from GitHub.",
  openGraph: {
    title: "Ship Shit Games Build Log",
    description:
      "Merged PRs and commits across shipshit.games and deadrot.com — the studio terminal, in public.",
    url: "https://shipshit.games/log",
    images: [STUDIO_SHARE_IMAGE],
  },
};

export default async function LogPage() {
  const { data, live } = await fetchActivity();
  const days = groupEventsByDay(data.events);
  const prCount = data.events.filter((e) => e.type === "pr_merged").length;

  return (
    <main>
      <section className="relative overflow-hidden page-gutter pb-12 pt-32">
        <div className="relative z-10 max-w-5xl">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Build log", href: "/log" },
            ]}
          />
          <div className="mt-8">
            <Eyebrow>Build log</Eyebrow>
            <SectionHeading as="h1" className="mt-5 max-w-3xl">
              Every ship leaves a trail.
            </SectionHeading>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Merged pull requests and commits across the studio and DEADROT
              repos — the unedited record of the build, pulled from GitHub.
            </p>
            <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-sm text-muted-foreground">
              <span>
                <span className="font-bold text-foreground">{data.events.length}</span> events
              </span>
              <span className="text-muted-foreground">/</span>
              <span>
                <span className="font-bold text-accent">{data.stats.mergedPrsTotal}</span>{" "}
                PRs merged all-time
              </span>
              <span className="text-muted-foreground">/</span>
              <span>
                <span className="font-bold text-foreground">{prCount}</span> merges in this window
              </span>
            </p>
            {!live ? (
              <p
                data-testid="snapshot-notice"
                className="mt-3 font-mono text-xs text-muted-foreground"
              >
                snapshot from {utcDay(data.generatedAt)} — live feed resumes on next sync
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <section className="page-gutter py-14">
        <div className="max-w-5xl">
          <div className="border overflow-hidden rounded-md bg-background">
            <div className="flex items-center gap-2 border-b border-border/60 bg-card px-4 py-2.5 font-mono text-xs text-muted-foreground">
              <span aria-hidden className="size-2 rounded-full bg-blood" />
              <span aria-hidden className="size-2 rounded-full bg-accent" />
              <span aria-hidden className="size-2 rounded-full bg-border" />
              <span className="ml-2 uppercase tracking-widest">
                shipshitgames · activity feed
              </span>
            </div>
            {days.map((group) => (
              <section key={group.day} aria-label={`Activity on ${group.day}`}>
                <h2
                  data-testid="log-day"
                  className="border-b border-border/60 bg-card/60 px-4 py-2 text-sm font-bold text-accent"
                >
                  {group.day}
                </h2>
                <ul>
                  {group.events.map((event) => (
                    <EventRow
                      key={
                        event.type === "pr_merged"
                          ? `pr-${event.repo}-${event.number}`
                          : `commit-${event.repo}-${event.sha}`
                      }
                      event={event}
                    />
                  ))}
                </ul>
              </section>
            ))}
            <p className="px-4 py-3 font-mono text-xs text-muted-foreground">
              <span className="text-accent">$</span> end of window — full history lives
              on{" "}
              <a
                href="https://github.com/shipshitgames"
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground underline decoration-border underline-offset-2 transition-colors hover:text-foreground"
              >
                github.com/shipshitgames
              </a>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
