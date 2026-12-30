import Link from "next/link";

import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import type { FactionEntry } from "@/lib/content/types";

/** Cross-link from a game page to the faction that fields it. */
export function FactionLinkCard({ faction }: { faction: FactionEntry }) {
  return (
    <section className="page-gutter border-t border-border py-17 desk:flex desk:items-center desk:justify-between desk:gap-10 desk:py-24">
      <div>
        <SectionHeading>Fight for {faction.name}</SectionHeading>
        <p className="mt-2.5 max-w-[60ch] text-[17px] text-muted-foreground">{faction.tagline}</p>
      </div>
      <Button asChild className="mt-6 desk:mt-0">
        <Link href={`/factions/${faction.slug}`}>Faction dossier</Link>
      </Button>
    </section>
  );
}
