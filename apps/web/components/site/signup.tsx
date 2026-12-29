"use client";

import { ExternalLink } from "lucide-react";

import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

/** The one ShipShit Dev newsletter. It covers this site and Ship Shit Show too. */
const NEWSLETTER_URL = "https://shipshitdev.substack.com/subscribe";

export function Signup({ topic }: { topic: string }) {
  return (
    <Button asChild size="xl" className="font-display uppercase tracking-widest shadow-ember">
      <a
        href={NEWSLETTER_URL}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackEvent("newsletter_signup", { status: "intent", topic })}
      >
        Subscribe on Substack
        <ExternalLink aria-hidden="true" />
      </a>
    </Button>
  );
}
