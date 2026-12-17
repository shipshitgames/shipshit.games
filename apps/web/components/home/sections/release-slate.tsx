import { Gamepad2, Smartphone } from "lucide-react";

import { Eyebrow } from "@/components/site/eyebrow";
import { PageSection } from "@/components/site/page-section";

const collections = [
  {
    title: "Mobile games",
    icon: Gamepad2,
    body: "Watch the first gameplay clips here. When a game ships, you’ll find a direct link to install it on your phone.",
  },
  {
    title: "iOS apps",
    icon: Smartphone,
    body: "Follow our work outside games. We’ll post iPhone previews, TestFlight invitations and App Store links as they become available.",
  },
];

export function ReleaseSlate() {
  return (
    <PageSection
      accent="hellfire"
      id="releases"
      className="scroll-mt-16 border-t border-gunmetal/40 px-6 py-20"
    >
      <div className="mx-auto max-w-7xl">
        <Eyebrow>2027 lineup · Download only</Eyebrow>
        <h2 className="mt-3 font-display text-4xl font-bold uppercase tracking-tight text-bone sm:text-5xl">
          Games &amp; apps
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {collections.map(({ title, icon: Icon, body }) => (
            <article key={title} className="border-l border-hellfire bg-coal p-7">
              <Icon className="size-7 text-hellfire" aria-hidden="true" />
              <h3 className="mt-5 font-display text-2xl font-bold uppercase text-bone">{title}</h3>
              <p className="mt-3 max-w-lg leading-relaxed text-ash">{body}</p>
            </article>
          ))}
        </div>
        <a href="#newsletter" className="mt-8 inline-block font-bold text-hellfire hover:underline">
          Get release announcements →
        </a>
      </div>
    </PageSection>
  );
}
