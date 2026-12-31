import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Newsletter } from "@/components/site/newsletter";
import { SectionHeading } from "@/components/site/section-heading";
import { TrackedLink } from "@/components/site/tracked-link";
import { Button } from "@/components/ui/button";
import { STUDIO_SHARE_IMAGE } from "@/lib/share-image";

const DESCRIPTION =
  "The tools we build our games with, and the hosted Game Studio MCP that will bring them to your coding agent.";

export const metadata: Metadata = {
  title: "Studio tools",
  description: DESCRIPTION,
  openGraph: {
    title: "Studio tools - Ship Shit Games",
    description: DESCRIPTION,
    url: "https://shipshit.games/mcp",
    images: [STUDIO_SHARE_IMAGE],
  },
};

const STEPS = [
  {
    title: "Connect",
    body: "Add the hosted endpoint to your coding agent and sign in. No local package or separate editor required.",
  },
  {
    title: "Build",
    body: "Ask your agent to generate sprites against your art direction, pack them into an atlas and register the assets in your manifest.",
  },
  {
    title: "Verify",
    body: "Check dimensions and formats, then run a playtest. Your agent can use screenshots and error reports to fix the build and try again.",
  },
] as const;

const TOOLS = [
  {
    platform: "docs",
    label: "Docs",
    href: "https://docs.shipshit.games",
    body: "How the asset generator and the engine work.",
  },
  {
    platform: "skills",
    label: "Skills library",
    href: "https://github.com/shipshitgames/skills",
    body: "Instructions our coding agents follow when they build games.",
  },
  {
    platform: "v0",
    label: "v0 scaffolder",
    href: "https://github.com/shipshitdev/v0",
    body: "Starts a new project with our stack.",
  },
] as const;

export default function StudioToolsPage() {
  return (
    <main>
      <section className="page-gutter pb-17 pt-32 desk:pb-24 desk:pt-40">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Studio tools", href: "/mcp" },
          ]}
        />
        <SectionHeading as="h1" className="mt-6">
          Game Studio MCP
        </SectionHeading>
        <p className="mt-5 max-w-[62ch] text-[19px] leading-[1.55]">
          Coming soon. We’re bringing our asset and testing tools to your coding agent through one
          hosted MCP endpoint. Here’s how it will work.
        </p>
        <ol className="mt-12 grid gap-10 desk:grid-cols-3">
          {STEPS.map((step) => (
            <li key={step.title}>
              <h2 className="font-display text-3xl uppercase leading-none">{step.title}</h2>
              <p className="mt-3 text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
        <Button asChild className="mt-12">
          <a href="#newsletter">Get launch updates</a>
        </Button>
      </section>
      <section className="page-gutter border-t border-border py-17 desk:py-24">
        <SectionHeading>Open today</SectionHeading>
        <ul className="mt-10 grid gap-10 desk:grid-cols-3">
          {TOOLS.map((tool) => (
            <li key={tool.platform}>
              <TrackedLink
                href={tool.href}
                event="community_click"
                eventProps={{ location: "studio_tools", platform: tool.platform }}
                className="text-xl font-bold underline underline-offset-4"
              >
                {tool.label}
              </TrackedLink>
              <p className="mt-2 text-muted-foreground">{tool.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <Newsletter />
    </main>
  );
}
