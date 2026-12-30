"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";

import { PALETTE_OPEN_EVENT } from "@/components/site/command-palette";
import { Logo } from "@/components/site/logo";
import { TrackedLink } from "@/components/site/tracked-link";
import { Button } from "@/components/ui/button";

const LINK = "text-[15px] font-bold underline-offset-6 hover:underline aria-[current=page]:underline";

function NavLinks({ pathname, className = LINK }: { pathname: string; className?: string }) {
  const current = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined;
  return (
    <>
      <Link href="/games" aria-current={current("/games")} className={className}>
        Games
      </Link>
      <TrackedLink
        href="https://deadrot.com"
        event="community_click"
        eventProps={{ location: "header", platform: "deadrot" }}
        className={className}
      >
        Deadrot
      </TrackedLink>
      <Link href="/youtube" aria-current={current("/youtube")} className={className}>
        Videos
      </Link>
      <Link href="/mcp" aria-current={current("/mcp")} className={className}>
        Studio
      </Link>
    </>
  );
}

/** Sits on top of the hero in the colours of the page theme. */
export function SiteHeader() {
  const pathname = usePathname();
  // The path the menu was opened on: following a link closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenOn(null);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="scope-hero absolute inset-x-0 top-0 z-40 text-foreground">
      <div className="page-gutter flex h-[72px] items-center gap-2 min-[380px]:gap-3 desk:gap-8.5">
        <Link href="/" aria-label="Ship Shit Games home" className="mr-auto">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8.5 desk:flex">
          <NavLinks pathname={pathname} />
        </nav>
        <Button asChild size="sm">
          <Link href="/#newsletter">Get news</Link>
        </Button>
        <button
          type="button"
          onClick={() => setOpenOn(open ? null : pathname)}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label="Menu"
          className="-mr-2.5 grid size-11 cursor-pointer place-items-center desk:hidden"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      {open ? (
        <nav
          id="site-menu"
          aria-label="Menu"
          className="page-gutter flex flex-col border-y border-foreground/20 bg-background py-3 desk:hidden"
        >
          <NavLinks pathname={pathname} className="py-3 text-lg font-bold" />
          <button
            type="button"
            onClick={() => {
              setOpenOn(null);
              window.dispatchEvent(new Event(PALETTE_OPEN_EVENT));
            }}
            className="flex cursor-pointer items-center gap-2 py-3 text-lg font-bold"
          >
            <Search aria-hidden="true" className="size-5" />
            Search
          </button>
        </nav>
      ) : null}
    </header>
  );
}
