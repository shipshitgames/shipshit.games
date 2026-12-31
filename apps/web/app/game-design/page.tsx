import type { Metadata } from "next";
import { Download } from "lucide-react";
import Link from "next/link";

import { Phrasebook } from "@/components/game-design/phrasebook";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { SectionHeading } from "@/components/site/section-heading";
import { Eyebrow } from "@/components/site/eyebrow";
import { Button } from "@/components/ui/button";
import { externalLinkAttrs } from "@/lib/external-link";
import { BRIEF_FORMULA, REFERENCES, UPDATED } from "@/lib/game-design/vocabulary";
import { STUDIO_SHARE_IMAGE } from "@/lib/share-image";

const DESCRIPTION =
  "What to say when a game looks messy, feels weak or plays boring: plain sentences, the proper game design terms and a check for each.";

export const metadata: Metadata = {
  title: "Game design vocabulary",
  description: DESCRIPTION,
  openGraph: {
    title: "Game design vocabulary - Ship Shit Games",
    description: DESCRIPTION,
    url: "https://shipshit.games/game-design",
    images: [STUDIO_SHARE_IMAGE],
  },
};

export default function GameDesignPage() {
  return (
    <main>
      <section className="relative overflow-hidden page-gutter pb-16 pt-32">
        <div className="relative z-10">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Game design", href: "/game-design" },
            ]}
          />
          <Eyebrow className="mt-10">Game design vocabulary</Eyebrow>
          <SectionHeading as="h1" className="mt-5 max-w-4xl">
            Say what the game needs
          </SectionHeading>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            “Make it more fun” gets you a guess. Find what you would normally say, then give your
            agent or your team the sentence beside it.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button asChild>
              <Link href="/game-design/vocabulary.xlsx" prefetch={false} download>
                <Download aria-hidden="true" className="size-4" />
                Download the spreadsheet
              </Link>
            </Button>
            <Link
              href="/game-design/vocabulary.csv"
              prefetch={false}
              download
              className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              CSV version
            </Link>
            <p className="text-sm text-muted-foreground">
              Updated <time dateTime={UPDATED}>{UPDATED}</time>
            </p>
          </div>
        </div>
      </section>

      <section className="page-gutter py-16">
        <div>
          <SectionHeading>
            One sentence for any request
          </SectionHeading>
          <p className="mt-5 max-w-4xl text-xl leading-relaxed text-foreground sm:text-2xl">
            {BRIEF_FORMULA}
          </p>
        </div>
      </section>

      <section className="page-gutter py-16">
        <div>
          <SectionHeading className="mb-8">
            Phrasebook
          </SectionHeading>
          <Phrasebook />
        </div>
      </section>

      <section className="page-gutter py-16">
        <div>
          <SectionHeading>
            Games to look at
          </SectionHeading>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            Name a game and the one thing to take from it. Each link opens its official store page.
          </p>
          <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(REFERENCES).map(([name, { lookAt, url }]) => (
              <li key={name} className="border-t border-border py-4">
                <a
                  href={url}
                  {...externalLinkAttrs(url)}
                  className="font-bold text-foreground underline decoration-hellfire underline-offset-4 hover:text-accent"
                >
                  {name}
                </a>
                <p className="mt-1 text-sm text-muted-foreground">{lookAt}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
