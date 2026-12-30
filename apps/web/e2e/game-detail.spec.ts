import { test, expect } from "@playwright/test";

import { SHOWCASE_GAMES } from "../lib/games/showcase";

test("a clip is loaded before it is played, whichever observer fires first", async ({ page }) => {
  // Loading after play() cancels the play, which left clips standing still.
  await page.addInitScript(() => {
    // Hold back the observer that loads early, so the one that plays goes first.
    const Observer = window.IntersectionObserver;
    window.IntersectionObserver = class extends Observer {
      constructor(callback: IntersectionObserverCallback, options?: IntersectionObserverInit) {
        const isLoader = options?.rootMargin !== undefined;
        super(
          (entries, observer) =>
            isLoader
              ? void setTimeout(() => callback(entries, observer), 500)
              : callback(entries, observer),
          options,
        );
      }
    };
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      const { played = "" } = document.documentElement.dataset;
      document.documentElement.dataset.played = played + (this.hasAttribute("src") ? "y" : "n");
      return play.call(this);
    };
  });
  await page.goto("/games/neat-nook", { waitUntil: "load" });
  await page
    .locator("main video")
    .first()
    .evaluate((clip) => clip.scrollIntoView({ block: "center" }));
  await expect(page.locator("html")).toHaveAttribute("data-played", /^y+$/);
});

test("game pages carry no old browser-game content", async ({ page }) => {
  for (const { slug } of SHOWCASE_GAMES) {
    await page.goto(`/games/${slug}`, { waitUntil: "domcontentloaded" });
    await expect(page.locator("main")).not.toContainText(
      /breach.boss|backlog|browser board|watch the build|the idea behind it|vampire|doom/i,
    );
    await expect(
      page.locator('main img[src*="/sprites/"], main img[src*="/images/"], main img[src*="ytimg"]'),
    ).toHaveCount(0);
  }
});

test("every game page has its own theme, title and share image", async ({ page }) => {
  for (const { slug, title } of SHOWCASE_GAMES) {
    await page.goto(`/games/${slug}`, { waitUntil: "domcontentloaded" });
    await expect(page.locator("main")).toHaveAttribute("data-theme", slug);
    await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      new RegExp(`/art/games/${slug}/share\\.jpg$`),
    );
  }
});
