import { Hero } from "@/components/home/sections/hero";
import { ProofStrip } from "@/components/home/sections/proof-strip";
import { ReleaseSlate } from "@/components/home/sections/release-slate";
import { BuildLoop } from "@/components/home/sections/build-loop";
import { Deadrot } from "@/components/home/sections/deadrot";
import { Newsletter } from "@/components/home/sections/newsletter";

export const revalidate = 3600;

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
