import Link from "next/link";

import { Logo } from "@/components/site/logo";
import { TrackedLink } from "@/components/site/tracked-link";

const PAGES = [
  { label: "Factions", href: "/factions" },
  { label: "Build log", href: "/log" },
  { label: "Asset library", href: "/assets" },
  { label: "Game design", href: "/game-design" },
  { label: "Studio tools", href: "/mcp" },
] as const;

const LINK = "underline-offset-4 hover:text-foreground hover:underline";

/** Outbound links report which platform was opened, tagged `location: "footer"` (#32). */
export function SiteFooter() {
  return (
    <footer className="page-gutter flex flex-wrap items-center gap-x-7 gap-y-4 py-11.5 text-[15px] text-muted-foreground">
      <Logo className="mr-auto text-foreground max-desk:w-full" />
      {PAGES.map(({ label, href }) => (
        <Link key={href} href={href} className={LINK}>
          {label}
        </Link>
      ))}
      <TrackedLink
        href="https://github.com/shipshitgames"
        event="community_click"
        eventProps={{ location: "footer", platform: "github" }}
        className={LINK}
      >
        GitHub
      </TrackedLink>
      <TrackedLink
        href="https://youtube.com/@shipshitshow"
        event="channel_click"
        eventProps={{ location: "footer", platform: "youtube" }}
        className={LINK}
      >
        YouTube
      </TrackedLink>
      <Link href="/legal" className={LINK}>
        Legal
      </Link>
    </footer>
  );
}
