"use client";

import {
  createContext,
  use,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useReducer,
  type MouseEvent,
  type ReactNode,
} from "react";

import type { GameSlug } from "@/lib/content/types";
import { DEFAULT_GAME, SHOWCASE_GAMES, SHOWCASE_SLUGS, isGameSlug } from "@/lib/games/showcase";

const ROTATE_MS = 8000;
/** The page turns by itself only through the games that have footage. */
const ROTATION = SHOWCASE_GAMES.flatMap((game) => (game.footage ? [game.slug] : []));

/**
 * Runs while the HTML is parsed, before the first paint, so a link such as
 * `/#brawl` never flashes the default theme. `/#mcp` was a homepage section
 * before it became a page.
 */
const FIRST_PAINT = `(function(main,games,hash){
if(hash==="mcp")location.replace("/mcp");
else if(games.includes(hash))main.dataset.theme=hash;
})(document.currentScript.parentElement,${JSON.stringify(SHOWCASE_SLUGS)},location.hash.slice(1))`;

interface Showcase {
  active: GameSlug;
  /** Switches the page to a game, puts it in the URL and ends the rotation. */
  select: (slug: GameSlug) => void;
  /** Starts loading a game's art before it is shown. */
  warm: (slug: GameSlug) => void;
}

interface ShowcaseState {
  active: GameSlug;
  /** Any interaction ends the rotation for good. */
  touched: boolean;
  /** Set once the game has changed on screen: crossfades start from here. */
  live: boolean;
}

const ShowcaseContext = createContext<Showcase | null>(null);

export function useShowcase(): Showcase {
  const showcase = use(ShowcaseContext);
  if (!showcase) throw new Error("useShowcase needs a ShowcaseProvider");
  return showcase;
}

/** The homepage `<main>`: owns the current game, its URL and the slow rotation. */
export function ShowcaseProvider({ children }: { children: ReactNode }) {
  const main = useRef<HTMLElement>(null);
  const [{ active, touched, live }, update] = useReducer(
    (state: ShowcaseState, change: Partial<ShowcaseState>) => ({ ...state, ...change }),
    { active: DEFAULT_GAME, touched: false, live: false },
  );

  const warm = useCallback((slug: GameSlug) => {
    for (const image of main.current?.querySelectorAll<HTMLImageElement>(
      `[data-hero] [data-for="${slug}"] img`,
    ) ?? []) {
      image.loading = "eager";
    }
  }, []);

  const select = useCallback((slug: GameSlug) => {
    update({ active: slug, touched: true, live: true });
    window.history.replaceState(window.history.state, "", `#${slug}`);
  }, []);

  useLayoutEffect(() => {
    const followHash = () => {
      const slug = window.location.hash.slice(1);
      if (!isGameSlug(slug)) return;
      update({ active: slug, touched: true });
    };
    followHash();
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, []);

  useEffect(() => {
    if (touched) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => update({ touched: true });
    const events = ["pointerdown", "keydown", "wheel", "touchstart", "focusin"] as const;
    for (const event of events) window.addEventListener(event, stop, { passive: true });

    const next = ROTATION[(ROTATION.indexOf(active) + 1) % ROTATION.length];
    const isWatched = () =>
      window.scrollY < 80 &&
      !document.hidden &&
      !reducedMotion.matches &&
      !main.current?.querySelector("[data-hero]:hover");
    const preload = window.setInterval(() => isWatched() && warm(next), ROTATE_MS / 2);
    const rotate = window.setInterval(() => {
      if (!isWatched()) return;
      update({ active: next, live: true });
    }, ROTATE_MS);

    return () => {
      for (const event of events) window.removeEventListener(event, stop);
      window.clearInterval(preload);
      window.clearInterval(rotate);
    };
  }, [active, touched, warm]);

  const showcase = useMemo(() => ({ active, select, warm }), [active, select, warm]);

  return (
    <ShowcaseContext value={showcase}>
      <main
        ref={main}
        data-theme={active}
        data-live={live ? "" : undefined}
        suppressHydrationWarning
      >
        <script>{FIRST_PAINT}</script>
        {children}
      </main>
    </ShowcaseContext>
  );
}

/** Cover link on the homepage: `/#brawl`, then back up to the hero. */
export function ShowcaseLink({
  slug,
  className,
  children,
}: {
  slug: GameSlug;
  className?: string;
  children: ReactNode;
}) {
  const { select, warm } = useShowcase();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    select(slug);
    window.scrollTo({ top: 0 });
    document
      .querySelector<HTMLInputElement>(`input[name="game"][value="${slug}"]`)
      ?.focus({ preventScroll: true });
  }

  return (
    <a
      href={`#${slug}`}
      className={className}
      onClick={handleClick}
      onPointerEnter={() => warm(slug)}
    >
      {children}
    </a>
  );
}
