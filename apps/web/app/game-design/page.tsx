import type { Metadata } from "next";
import { Download } from "lucide-react";
import Link from "next/link";

import { Phrasebook } from "@/components/game-design/phrasebook";
import { Backdrop } from "@/components/site/atmosphere";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Eyebrow } from "@/components/site/eyebrow";
import { Button } from "@/components/ui/button";
import { externalLinkAttrs } from "@/lib/external-link";
import { BRIEF_FORMULA, REFERENCES, UPDATED } from "@/lib/game-design/vocabulary";

const DESCRIPTION =
  "What to say when a game looks messy, feels weak or plays boring: plain sentences, the proper game design terms and a check for each.";

export const metadata: Metadata = {
  title: "Game design vocabulary",
  description: DESCRIPTION,
  openGraph: {
    title: "Game design vocabulary - Ship Shit Games",
    description: DESCRIPTION,
    url: "https://shipshit.games/game-design",
  },
};

export default function GameDesignPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-gunmetal/40 px-6 pb-16 pt-32">
        <Backdrop />
        <div className="relative z-10 mx-auto max-w-7xl">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Game design", href: "/game-design" },
            ]}
          />
          <Eyebrow className="mt-10">Game design vocabulary</Eyebrow>
          <h1 className="text-glow mt-5 max-w-4xl font-display text-5xl font-bold uppercase leading-[0.9] tracking-tight text-bone sm:text-7xl">
            Say what the game needs
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ash">
            “Make it more fun” gets you a guess. Find what you would normally say, then give your
            agent or your team the sentence beside it.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button asChild size="xl" className="font-display uppercase tracking-widest">
              <Link href="/game-design/vocabulary.xlsx" prefetch={false} download>
                <Download aria-hidden="true" className="size-4" />
                Download the spreadsheet
              </Link>
            </Button>
            <Link
              href="/game-design/vocabulary.csv"
              prefetch={false}
              download
              className="text-sm text-ash underline underline-offset-4 hover:text-bone"
            >
              CSV version
            </Link>
            <p className="text-sm text-ash">
              Updated <time dateTime={UPDATED}>{UPDATED}</time>
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-gunmetal/40 px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-bone">
            One sentence for any request
          </h2>
          <p className="mt-5 max-w-4xl text-xl leading-relaxed text-bone sm:text-2xl">
            {BRIEF_FORMULA}
          </p>
        </div>
      </section>

      <section className="border-b border-gunmetal/40 px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 font-display text-3xl font-bold uppercase tracking-tight text-bone">
            Phrasebook
          </h2>
          <Phrasebook />
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-bone">
            Games to look at
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ash">
            Name a game and the one thing to take from it. Each link opens its official store page.
          </p>
          <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(REFERENCES).map(([name, { lookAt, url }]) => (
              <li key={name} className="border-t border-gunmetal py-4">
                <a
                  href={url}
                  {...externalLinkAttrs(url)}
                  className="font-bold text-bone underline decoration-hellfire underline-offset-4 hover:text-hellfire"
                >
                  {name}
                </a>
                <p className="mt-1 text-sm text-ash">{lookAt}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
