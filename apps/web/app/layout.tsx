import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-inter",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-oswald",
});

import { PostHogAnalytics } from "@/components/site/posthog-analytics";

import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Grain } from "@/components/site/atmosphere";
import { CommandPalette } from "@/components/site/command-palette";
import { Konami } from "@/components/site/konami";
import { jsonLdString, organizationJsonLd } from "@/lib/seo";

const description =
  "Watch Ship Shit Games build Deadrot with AI agents. Follow the 2027 lineup of download-only mobile games and iOS apps and the upcoming hosted Game Studio MCP.";

export const metadata: Metadata = {
  // `||` not `??`: the env var exists as an empty string on Vercel and
  // new URL("") throws at build time.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://shipshit.games"
  ),
  title: {
    default: "Ship Shit Games — building games with AI, in public",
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
        alt: "Ship Shit Games",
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
  icons: {
    icon: [{ url: "/icon.png", sizes: "420x420", type: "image/png" }],
    apple: [{ url: "/apple-icon.png", sizes: "420x420", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${oswald.variable}`}
      style={
        {
          "--font-body": 'var(--font-inter), system-ui, sans-serif',
          "--font-display":
            'var(--font-oswald), "Arial Narrow", "Helvetica Neue", sans-serif',
          "--font-label":
            'var(--font-oswald), "Arial Narrow", "Helvetica Neue", sans-serif',
        } as React.CSSProperties
      }
    >
      <body className="min-h-screen bg-void font-body text-ash antialiased">
        <script type="application/ld+json">
          {jsonLdString(organizationJsonLd())}
        </script>
        <Grain />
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
