import { Eyebrow } from "@/components/site/eyebrow";
import { PageSection } from "@/components/site/page-section";
import { SectionIllustration } from "@/components/site/section-illustration";

const SOLUTION_STEPS = [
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

// Hoisted so the prop is a stable element reference rather than fresh JSX each
// render (react-doctor/jsx-no-jsx-as-prop).
const ILLUSTRATION = (
  <SectionIllustration src="/images/games/pactfall.webp" objectPosition="center 48%" opacity={0.2} />
);

export function BuildLoop() {
  return (
    <PageSection
      accent="hellfire"
      id="mcp"
      className="relative scroll-mt-16 overflow-hidden border-t border-gunmetal/40 px-6 py-24"
      illustration={ILLUSTRATION}
      backdrop
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        <Eyebrow>For builders · Coming soon</Eyebrow>
        <h2 className="mt-3 max-w-4xl font-display text-4xl font-bold uppercase leading-tight tracking-tight text-bone sm:text-5xl">
          Game Studio MCP
        </h2>
        <p className="mt-5 max-w-2xl leading-relaxed text-ash">
          We’re bringing our asset and testing tools to your coding agent
          through one hosted MCP endpoint. Here’s how it will work.
        </p>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {SOLUTION_STEPS.map((step, index) => (
            <div
              key={step.title}
              className="border-l border-hellfire/60 bg-void/30 p-6"
            >
              <span className="font-display text-sm font-bold uppercase tracking-widest text-hellfire">
                0{index + 1}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold uppercase tracking-tight text-bone">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ash">{step.body}</p>
            </div>
          ))}
        </div>
        <a href="#newsletter" className="mt-8 inline-block font-bold text-hellfire hover:underline">
          Get launch updates →
        </a>
      </div>
    </PageSection>
  );
}
