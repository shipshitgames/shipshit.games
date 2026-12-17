import { Eyebrow } from "@/components/site/eyebrow";
import { PageSection } from "@/components/site/page-section";
import { SectionIllustration } from "@/components/site/section-illustration";
import { Signup } from "@/components/site/signup";

// Hoisted so the prop is a stable element reference rather than fresh JSX each
// render (react-doctor/jsx-no-jsx-as-prop).
const ILLUSTRATION = (
  <SectionIllustration src="/images/games/rothulk.webp" objectPosition="center 42%" opacity={0.2} />
);

export function Newsletter() {
  return (
    <PageSection
      accent="hellfire"
      id="newsletter"
      className="relative scroll-mt-16 overflow-hidden border-t border-gunmetal/40 px-6 py-24"
      illustration={ILLUSTRATION}
    >
      <div className="relative z-10 mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:items-start">
        <div>
          <Eyebrow>Build log</Eyebrow>
          <h2 className="mt-3 max-w-3xl font-display text-4xl font-bold uppercase tracking-tight text-bone sm:text-5xl">
            Follow the next release.
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ash">
            Get gameplay clips, download links and notes on what broke and
            how we fixed it. We’ll also announce iOS betas and the hosted MCP
            here when they’re ready.
          </p>
        </div>
        <div className="lg:pt-2">
          <Signup
            cta="Subscribe"
            publicationName="Ship Shit Games build log"
            topic="newsletter"
            successText="You're in. First devlog incoming."
          />
        </div>
      </div>
    </PageSection>
  );
}
