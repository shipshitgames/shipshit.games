import type { Metadata } from "next";
import { FileText, ShieldCheck } from "lucide-react";

import { SectionHeading } from "@/components/site/section-heading";
import { Eyebrow } from "@/components/site/eyebrow";

export const metadata: Metadata = {
  title: "Legal",
  description:
    "Ship Shit Games privacy, open-source, and AI-generated asset disclosures.",
};

const UPDATED = "December 27, 2026";

const SECTIONS = [
  {
    id: "ai-assets",
    title: "AI-generated asset disclosure",
    body: [
      "Ship Shit Games uses AI-assisted workflows for art, sprites, music experiments, code, copy, QA, and production planning. Human review, canon rules, and shipping constraints are part of the workflow.",
      "Studio assets may include AI-generated or AI-assisted material. Asset pages, manifests, or release notes should preserve provider, model, date, and license/provenance notes where available.",
      "Do not assume every AI-assisted asset is automatically safe for every commercial use. Check the license notes attached to an asset and the terms of the provider used to create it.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy",
    body: [
      "If you create an account at app.shipshit.games, we store your sign-in identity, name, email, and the assets you generate there.",
      "shipshit.games does not sell anything directly and does not collect payment details.",
      "Newsletter or form submissions are used for the reason you submitted them: build logs, product updates, or support. We do not sell personal contact data.",
    ],
  },
  {
    id: "open-core",
    title: "Open-source boundaries",
    body: [
      "Public repositories, docs, and packages keep their own licenses. Code marked MIT can be used under the MIT license.",
      "Deadrot canon and shipped game assets live in the sibling Deadrot repo and asset package. Studio tooling lives here; shipped runtime assets are not redistributed from this repo.",
    ],
  },
] as const;

export default function LegalPage() {
  return (
    <main>
      <section className="relative overflow-hidden page-gutter pb-16 pt-32">
        <div className="relative z-10 max-w-5xl">
          <Eyebrow>Legal and trust</Eyebrow>
          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <SectionHeading as="h1" className="max-w-4xl">
                Clear rules, in public.
              </SectionHeading>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                How the studio handles AI-assisted assets, privacy, and
                open-source boundaries.
              </p>
            </div>
            <div className="rounded-md border border-border bg-card p-5 text-sm text-muted-foreground">
              <div className="flex items-center gap-3 text-xs font-bold text-accent">
                <ShieldCheck className="size-4" aria-hidden="true" />
                Last updated
              </div>
              <p className="mt-2 text-foreground">{UPDATED}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-gutter py-16">
        <div className="grid max-w-5xl gap-5">
          {SECTIONS.map((section) => (
            <article
              key={section.id}
              id={section.id}
              className="scroll-mt-24 rounded-md border border-border bg-card p-6"
            >
              <div className="flex items-center gap-3">
                <FileText className="size-5 text-accent" aria-hidden="true" />
                <h2 className="font-display text-2xl uppercase text-foreground">
                  {section.title}
                </h2>
              </div>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
