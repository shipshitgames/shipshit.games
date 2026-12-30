import { SectionHeading } from "@/components/site/section-heading";
import type { LoreFeature } from "@/lib/content/types";

export interface CastMember {
  slug: string;
  name: string;
  role: string;
  tagline: string;
}

function Cast({ heading, members }: { heading: string; members: CastMember[] }) {
  if (members.length === 0) return null;
  return (
    <div>
      <h3 className="font-display text-3xl uppercase leading-none">{heading}</h3>
      <dl className="mt-6 divide-y divide-border border-y border-border">
        {members.map((member) => (
          <div key={member.slug} className="py-4">
            <dt className="text-lg font-bold">
              {member.name}
              <span className="ml-2 text-[15px] font-medium text-muted-foreground">
                {member.role}
              </span>
            </dt>
            <dd className="mt-1 text-muted-foreground">{member.tagline}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** The Deadrot design behind a game: its ideas, its fighters and its enemies. */
export function GameWorld({
  features,
  fighters,
  enemies,
}: {
  features: LoreFeature[];
  fighters: CastMember[];
  enemies: CastMember[];
}) {
  return (
    <section className="page-gutter border-t border-border py-17 desk:py-24">
      <SectionHeading>The idea behind it</SectionHeading>
      <div className="mt-10 grid gap-10 desk:grid-cols-3">
        {features.map((feature) => (
          <article key={feature.title}>
            <h3 className="text-xl font-bold leading-[1.3]">{feature.title}</h3>
            <p className="mt-2 text-muted-foreground">{feature.desc}</p>
          </article>
        ))}
      </div>
      <div className="mt-16 grid gap-14 desk:grid-cols-2">
        <Cast heading="Fighters" members={fighters} />
        <Cast heading="Enemies" members={enemies} />
      </div>
    </section>
  );
}
