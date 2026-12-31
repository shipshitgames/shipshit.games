import { GameFootage } from "@/components/games/game-footage";
import { SectionHeading } from "@/components/site/section-heading";
import { TrackedLink } from "@/components/site/tracked-link";
import { Button } from "@/components/ui/button";
import { footagePaths, type ShowcaseEntry } from "@/lib/games/showcase";
import { cn } from "@/lib/utils";

/** The coloured gameplay band. */
export function GamePlay({ entries, location }: { entries: ShowcaseEntry[]; location: string }) {
  return (
    <section
      id="play"
      className="scope-panel theme-fade page-gutter bg-background py-17 text-foreground desk:py-24"
    >
      {entries.map((game) => {
        const { footage } = game;
        const portrait = footage.height > footage.width;
        const square = footage.height === footage.width;
        return (
          <div key={game.slug} data-for={game.slug}>
            <div
              className={cn(
                "desk:grid desk:items-center desk:gap-14",
                portrait && "mx-auto max-w-[980px] desk:grid-cols-[330px_1fr]",
                square && "mx-auto max-w-[1080px] desk:grid-cols-[560px_1fr]",
                !portrait && !square && "desk:grid-cols-[1.7fr_1fr]",
              )}
            >
              <div className={cn(portrait && "mx-auto w-[270px] desk:w-full")}>
                <GameFootage
                  title={game.title}
                  {...footagePaths(game.slug)}
                  {...footage}
                  className="rounded-(--card-radius) border-6 border-(--page)"
                />
              </div>
              <div className="mt-6.5 desk:mt-0">
                <SectionHeading>{game.playHeading}</SectionHeading>
                <p className="mb-6 mt-4 max-w-[44ch] text-[19px] leading-[1.55]">
                  {game.playBody}
                </p>
                <Button asChild>
                  <TrackedLink href="/youtube" event="channel_click" eventProps={{ location }}>
                    More videos
                  </TrackedLink>
                </Button>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
