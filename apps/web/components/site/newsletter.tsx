import { SectionHeading } from "@/components/site/section-heading";
import { Signup } from "@/components/site/signup";

export function Newsletter() {
  return (
    <section
      id="newsletter"
      className="scope-invert theme-fade page-gutter bg-background py-17 text-foreground desk:flex desk:items-center desk:justify-between desk:gap-10 desk:py-24"
    >
      <div>
        <SectionHeading>Know when it ships</SectionHeading>
        <p className="mt-2.5 max-w-[52ch] text-[17px]">
          One newsletter for new builds, test invitations and App Store links.
        </p>
      </div>
      <div className="mt-5.5 desk:mt-0">
        <Signup topic="newsletter" />
      </div>
    </section>
  );
}
