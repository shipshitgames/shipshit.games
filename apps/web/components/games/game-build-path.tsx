import Link from "next/link";
import { BookOpen, Check, Code2, ExternalLink, Gamepad2 } from "lucide-react";
import type { Game } from "@shipshitgames/shared";

import { Eyebrow } from "@/components/site/eyebrow";
import { Button } from "@/components/ui/button";
import { accentStyle } from "@/components/games/accent";
import { PlayBuildLink } from "@/components/games/play-build-link";
import { StatusBadge } from "@/components/games/status-badge";
import type { AccentToken } from "@/lib/content/types";

const SKILLS_URL = "https://github.com/shipshitgames/skills";

export function GameBuildPath({
  game,
  accent,
}: {
  game: Game;
  accent: AccentToken;
}) {
  return (
    <section style={accentStyle(accent)} className="border-b border-gunmetal/40 px-6 py-20">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,0.62fr)]">
        <div>
          <Eyebrow>Where it stands</Eyebrow>
          <h2 className="mt-3 max-w-3xl font-display text-4xl font-bold uppercase tracking-tight text-bone sm:text-5xl">
            In the works for iPhone.
          </h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-ash">
            {game.title} isn’t on the App Store yet.
            {game.browserPreview
              ? " An earlier browser version is free to play. It’s a separate build, so the iPhone game looks and plays differently."
              : " Subscribe to the newsletter to hear when you can try it."}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {game.browserPreview ? (
              <>
                <Button asChild size="lg" className="font-display uppercase tracking-widest shadow-ember">
                  <PlayBuildLink
                    href={game.browserPreview.playUrl}
                    game={game.slug}
                    location="game_build_path"
                  >
                    <Gamepad2 aria-hidden="true" />
                    Play it in the browser
                  </PlayBuildLink>
                </Button>
                <Button asChild size="lg" variant="outline" className="font-display uppercase tracking-widest">
                  <a href={game.browserPreview.sourceUrl} target="_blank" rel="noreferrer">
                    <Code2 aria-hidden="true" />
                    Browser source
                  </a>
                </Button>
              </>
            ) : (
              <Button asChild size="lg" className="font-display uppercase tracking-widest shadow-ember">
                <Link href="/#newsletter">Get the newsletter</Link>
              </Button>
            )}
          </div>
        </div>

        <aside className="rounded-md border border-gunmetal bg-coal p-6">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={game.status} />
            <span className="font-display text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              In the iPhone game
            </span>
          </div>

          <ul className="mt-6 space-y-3">
            {game.highlights.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-relaxed text-ash">
                <Check className="mt-0.5 size-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 grid gap-2 sm:grid-cols-2">
            <Button asChild size="sm" variant="outline" className="font-display uppercase tracking-widest">
              <a href={SKILLS_URL} target="_blank" rel="noreferrer">
                <BookOpen aria-hidden="true" />
                Skills library
              </a>
            </Button>
            <Button asChild size="sm" variant="outline" className="font-display uppercase tracking-widest">
              <Link href="/youtube">
                <ExternalLink aria-hidden="true" />
                Ship Shit Show
              </Link>
            </Button>
          </div>
        </aside>
      </div>
    </section>
  );
}
