import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import type { RoadmapBoard } from "@/lib/content/types";
import {
  ROADMAP_COUNT_CATEGORIES,
  roadmapCount,
  roadmapStatusLabel,
} from "@/lib/roadmap-status";

/** Board of the browser version: counts, the open work and a link to it. */
export function GameRoadmap({ board }: { board: RoadmapBoard }) {
  return (
    <section className="page-gutter grid *:min-w-0 gap-10 border-t border-border py-17 desk:grid-cols-[0.7fr_1fr] desk:gap-14 desk:py-24">
      <div>
        <SectionHeading>The browser board</SectionHeading>
        <p className="mb-7 mt-5 max-w-[52ch] text-muted-foreground">
          This public board tracked the browser version. It doesn’t show progress on the iPhone
          game.
        </p>
        <Button asChild>
          <a href={board.url} target="_blank" rel="noreferrer">
            Open board
          </a>
        </Button>
      </div>

      <div>
        <div data-testid="roadmap-counts" className="grid grid-cols-2 gap-6 sm:grid-cols-5">
          {ROADMAP_COUNT_CATEGORIES.map(({ key, label }) => (
            <div key={key}>
              <span className="block font-display text-5xl leading-none">
                {roadmapCount(board.counts, key)}
              </span>
              <span className="mt-2 block text-[15px] font-bold text-muted-foreground">
                {label}
              </span>
            </div>
          ))}
        </div>
        {board.topItems.length > 0 ? (
          <ul className="mt-8 divide-y divide-border border-y border-border">
            {board.topItems.map((item) => (
              <li key={item.title} className="flex gap-4 py-3">
                <span className="w-24 shrink-0 font-bold">{roadmapStatusLabel(item.status)}</span>
                <span className="min-w-0 truncate text-muted-foreground">{item.title}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
