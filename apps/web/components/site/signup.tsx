"use client";

import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

/** The one ShipShit Dev newsletter. It covers this site and Ship Shit Show too. */
const NEWSLETTER_URL = "https://shipshitdev.substack.com/subscribe";

export function Signup({ topic }: { topic: string }) {
  return (
    <Button asChild>
      <a
        href={NEWSLETTER_URL}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackEvent("newsletter_signup", { status: "intent", topic })}
      >
        Subscribe on Substack
      </a>
    </Button>
  );
}
