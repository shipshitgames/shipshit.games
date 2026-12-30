import { test, expect, type ConsoleMessage, type Page } from "@playwright/test";
import { GAMES } from "@shipshitgames/shared";

function trackConsoleErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (msg: ConsoleMessage) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  return errors;
}

test("scourge survivors shows its four fighters, each with a clip", async ({ page }) => {
  const errors = trackConsoleErrors(page);
  const response = await page.goto("/games/scourge-survivors", { waitUntil: "domcontentloaded" });
  expect(response!.status()).toBeLessThan(400);

  await expect(page.getByRole("heading", { level: 1, name: /scourge survivors/i })).toBeVisible();
  await expect(page.getByText("Six waves, then the Ashen Crown")).toBeVisible();

  const fighters = page.locator("#fighters li");
  await expect(fighters.locator("h3")).toHaveText(["Ranger", "Bulwark", "Vector", "Patch"]);
  // Nothing loads until the reader gets there.
  await expect(fighters.locator("video[src]")).toHaveCount(0);
  await fighters.first().scrollIntoViewIfNeeded();
  await expect(fighters.first().locator("video")).toHaveAttribute(
    "src",
    "/art/games/scourge-survivors/fighters/ranger.mp4",
  );

  expect(errors, `console errors: ${errors.join(" | ")}`).toEqual([]);
});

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
  await page.goto("/games/scourge-survivors", { waitUntil: "load" });
  await page
    .locator("main video")
    .first()
    .evaluate((clip) => clip.scrollIntoView({ block: "center" }));
  await expect(page.locator("html")).toHaveAttribute("data-played", /^y+$/);
});

test("a game without a clip goes straight from the top to its details", async ({ page }) => {
  await page.goto("/games/deadlane", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#details")).toBeVisible();
  await expect(page.locator("#play")).toHaveCount(0);
});

test("the early browser version is one quiet link", async ({ page }) => {
  await page.goto("/games/warline", { waitUntil: "domcontentloaded" });
  const links = page.locator('main a[href^="https://deadrot.com"], main a[href*="github.com"]');
  await expect(links).toHaveCount(1);
  await expect(links).toHaveAttribute("href", "https://deadrot.com/warline");
  await expect(page.locator("#details").getByRole("link", { name: /early version/i })).toBeVisible();

  await page.goto("/games/neat-nook", { waitUntil: "domcontentloaded" });
  await expect(links).toHaveCount(0);
});

test("game pages carry no old browser-game content", async ({ page }) => {
  for (const { slug } of GAMES) {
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
  for (const { slug, title } of GAMES) {
    await page.goto(`/games/${slug}`, { waitUntil: "domcontentloaded" });
    await expect(page.locator("main")).toHaveAttribute("data-theme", slug);
    await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      new RegExp(`/art/games/${slug}/share\\.jpg$`),
    );
  }
});
