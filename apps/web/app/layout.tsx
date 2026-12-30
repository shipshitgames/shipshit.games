import type { Metadata } from "next";

import { fontVariables } from "@/app/fonts";
import { CommandPalette } from "@/components/site/command-palette";
import { Konami } from "@/components/site/konami";
import { PostHogAnalytics } from "@/components/site/posthog-analytics";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { themeCss } from "@/lib/games/theme-css";
import { jsonLdString, organizationJsonLd } from "@/lib/seo";

import "./globals.css";

const description =
  "Ship Shit Games makes iPhone games in public: the world of Deadrot and the puzzles Neat Nook and Bus Jitters.";

export const metadata: Metadata = {
  // `||` not `??`: the env var exists as an empty string on Vercel and
  // new URL("") throws at build time.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://shipshit.games"
  ),
  title: {
    default: "Ship Shit Games: Deadrot, Neat Nook and Bus Jitters",
    template: "%s — Ship Shit Games",
  },
  description,
  openGraph: {
    title: "Ship Shit Games",
    description,
    url: "https://shipshit.games",
    siteName: "Ship Shit Games",
    type: "website",
    images: [
      {
        url: "/images/og/shipshit-games.jpg",
        width: 1200,
        height: 630,
        alt: "Ship Shit Games with the covers of Deadrot, Neat Nook and Bus Jitters",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ship Shit Games",
    description,
    images: ["/images/og/shipshit-games.jpg"],
  },
};

const THEME_CSS = themeCss();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={fontVariables}>
      <head>
        <style>{THEME_CSS}</style>
      </head>
      <body className="theme-fade min-h-screen antialiased">
        <script type="application/ld+json">
          {jsonLdString(organizationJsonLd())}
        </script>
        <SiteHeader />
        {children}
        <SiteFooter />
        <CommandPalette />
        <Konami />
        {process.env.VERCEL ? <PostHogAnalytics /> : null}
      </body>
    </html>
  );
}
