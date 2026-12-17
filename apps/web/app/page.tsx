import type { Metadata } from "next";

import { Hero } from "@/components/home/sections/hero";
import { ProofStrip } from "@/components/home/sections/proof-strip";
import { ReleaseSlate } from "@/components/home/sections/release-slate";
import { BuildLoop } from "@/components/home/sections/build-loop";
import { Deadrot } from "@/components/home/sections/deadrot";
import { Newsletter } from "@/components/home/sections/newsletter";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Ship Shit Games — Mobile games, iOS apps and AI tools" },
  description:
    "Watch the Deadrot builds, follow our 2027 lineup of download-only mobile games and iOS apps, and explore the upcoming hosted Game Studio MCP.",
};

export default function Home() {
  return (
    <main>
      <Hero />
      <ReleaseSlate />
      <Deadrot />
      <ProofStrip />
      <BuildLoop />
      <Newsletter />
    </main>
  );
}
