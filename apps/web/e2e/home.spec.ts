import { expect, test, type Page } from "@playwright/test";

/**
 * The homepage shows one game at a time and takes on its whole theme. These
 * tests hold the behaviour people rely on: the picker, links to a theme, the
 * slow rotation and what loads when.
 */
const GAMES = [
  { slug: "scourge-survivors", title: "Scourge Survivors", background: "rgb(13, 13, 15)" },
  { slug: "brawl", title: "Brawl", background: "rgb(26, 15, 7)" },
  { slug: "pactfall", title: "Pactfall", background: "rgb(20, 18, 22)" },
  { slug: "neat-nook", title: "Neat Nook", background: "rgb(255, 244, 218)" },
  { slug: "bus-jitters", title: "Bus Jitters", background: "rgb(223, 245, 255)" },
  { slug: "deadlane", title: "Deadlane", background: "rgb(8, 27, 29)" },
  { slug: "redline", title: "Redline", background: "rgb(36, 6, 26)" },
  { slug: "rothulk", title: "Rothulk", background: "rgb(20, 28, 8)" },
  { slug: "starblight", title: "Starblight", background: "rgb(21, 10, 36)" },
  { slug: "warline", title: "Warline", background: "rgb(10, 20, 40)" },
];

const main = (page: Page) => page.locator("main");
const heroTitle = (page: Page) =>
  page.locator("[data-hero]").getByRole("heading", { level: 2 });

async function ready(page: Page, path = "/") {
  await page.goto(path, { waitUntil: "domcontentloaded" });
  await expect(page.locator("body")).toHaveAttribute("data-palette-ready", "true");
}

test("home names the studio and opens on the first game", async ({ page }) => {
  await ready(page);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Ship Shit Games");
  await expect(main(page)).toHaveAttribute("data-theme", "scourge-survivors");
  await expect(heroTitle(page)).toHaveCount(1);
  await expect(heroTitle(page).getByRole("img", { name: "Scourge Survivors" })).toBeVisible();
});

test("the picker themes the whole page and puts the game in the URL", async ({ page }) => {
  await ready(page);
  // The first game is already on, so it comes last.
  for (const { slug, title, background } of [...GAMES.slice(1), GAMES[0]]) {
    await page.locator(`[data-pick="${slug}"]`).click();
    await expect(page.getByRole("radio", { name: title })).toBeChecked();
    await expect(main(page)).toHaveAttribute("data-theme", slug);
    await expect(heroTitle(page).getByRole("img", { name: title })).toBeVisible();
    await expect(page.locator("body")).toHaveCSS("background-color", background);
    expect(new URL(page.url()).hash).toBe(`#${slug}`);
  }
});

test("the picker works from the keyboard", async ({ page }) => {
  await ready(page);
  await page.getByRole("radio", { name: "Scourge Survivors" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("radio", { name: "Brawl" })).toBeFocused();
  await expect(main(page)).toHaveAttribute("data-theme", "brawl");
});

test.describe("without JavaScript bundles", () => {
  test("a link to a theme is right before the page hydrates", async ({ page }) => {
    await page.route("**/_next/static/**/*.js", (route) => route.abort());
    await page.goto("/#neat-nook", { waitUntil: "domcontentloaded" });
    await expect(main(page)).toHaveAttribute("data-theme", "neat-nook");
    await expect(page.locator("body")).toHaveCSS("background-color", "rgb(255, 244, 218)");
    await expect(heroTitle(page).getByRole("img", { name: "Neat Nook" })).toBeVisible();
  });
});

test("a linked theme survives hydration without errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  await ready(page, "/#brawl");
  await expect(main(page)).toHaveAttribute("data-theme", "brawl");
  await expect(page.getByRole("radio", { name: "Brawl" })).toBeChecked();
  expect(errors).toEqual([]);
});

test.describe("rotation", () => {
  test("turns to the next game on its own", async ({ page }) => {
    await page.clock.install();
    await ready(page);
    await page.clock.runFor(8100);
    await expect(main(page)).toHaveAttribute("data-theme", "brawl");
    expect(new URL(page.url()).hash).toBe("");
  });

  test("stops for good after a key press", async ({ page }) => {
    await page.clock.install();
    await ready(page);
    await page.keyboard.press("Shift");
    await page.clock.runFor(30_000);
    await expect(main(page)).toHaveAttribute("data-theme", "scourge-survivors");
  });

  test("waits while the reader is further down the page", async ({ page }) => {
    await page.clock.install();
    await ready(page);
    await page.evaluate(() => window.scrollTo({ top: 1200, behavior: "instant" }));
    await page.clock.runFor(30_000);
    await expect(main(page)).toHaveAttribute("data-theme", "scourge-survivors");
  });

  test("never runs for people who prefer reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.clock.install();
    await ready(page);
    await page.clock.runFor(30_000);
    await expect(main(page)).toHaveAttribute("data-theme", "scourge-survivors");
  });
});

test("a phone loads one full-size cover, two fonts and no video up front", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const requests: string[] = [];
  page.on("request", (request) => requests.push(new URL(request.url()).pathname));
  await page.goto("/", { waitUntil: "networkidle" });

  expect(requests.filter((path) => path.endsWith(".mp4"))).toEqual([]);
  expect(requests.filter((path) => /\/hero(-\d+)?\.webp$/.test(path))).toEqual([]);
  // Everything else is a thumbnail: picker tiles and the first covers of the wall.
  expect(requests.filter((path) => /\/cover-(640|1032)\.webp$/.test(path))).toEqual([
    "/art/games/scourge-survivors/cover-640.webp",
  ]);
  expect(requests.filter((path) => path.endsWith(".woff2"))).toHaveLength(2);
});

test("footage loads when the reader gets there, muted", async ({ page }) => {
  await ready(page, "/#brawl");
  const clip = page.locator('#play [data-for="brawl"] video');
  await clip.scrollIntoViewIfNeeded();
  await expect(clip).toHaveAttribute("src", "/art/games/brawl/footage.mp4");
  await expect(clip).toHaveAttribute("poster", "/art/games/brawl/footage-poster.webp");
  await expect(clip).toHaveJSProperty("muted", true);
});

test("a cover switches the page and returns to the top", async ({ page }) => {
  await ready(page);
  const cards = page.locator("#games").getByTestId("game-card");
  await expect(cards).toHaveCount(10);
  await expect(cards.filter({ hasText: "In development for iPhone" })).toHaveCount(5);
  await expect(cards.filter({ hasText: "iPhone prototype" })).toHaveCount(5);

  await page.locator('#games [data-game-slug="warline"] a').click();
  await expect(main(page)).toHaveAttribute("data-theme", "warline");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(page.getByRole("radio", { name: "Warline" })).toBeFocused();
  await expect(page.locator("[data-hero]").getByRole("link", { name: /game page/i })).toHaveAttribute(
    "href",
    "/games/warline",
  );
});

test("nothing on the page scrolls sideways on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await ready(page);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test("newsletter section links to the newsletter", async ({ page }) => {
  await ready(page);
  const newsletter = page.locator("section#newsletter");
  await expect(newsletter.getByRole("heading", { name: /know when it ships/i })).toBeVisible();
  await expect(newsletter.getByRole("link", { name: /subscribe on substack/i })).toHaveAttribute(
    "href",
    "https://shipshitdev.substack.com/subscribe",
  );
});

test("old homepage links still lead somewhere", async ({ page }) => {
  await page.goto("/#mcp");
  await page.waitForURL("**/mcp");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Game Studio MCP");
  await page.goto("/");
  for (const id of ["releases", "deadrot", "games", "newsletter"]) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});
