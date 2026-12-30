import { test, expect, type ConsoleMessage } from "@playwright/test";

// Public, service-free routes.
const PUBLIC_ROUTES = [
  "/",
  "/games",
  "/games/scourge-survivors",
  "/games/neat-nook",
  "/mcp",
  "/assets",
  "/youtube",
  "/legal",
  "/log",
  "/game-design",
  "/factions",
  "/factions/the-pyre",
];

for (const route of PUBLIC_ROUTES) {
  test(`public route ${route} renders without errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg: ConsoleMessage) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    const response = await page.goto(route, { waitUntil: "domcontentloaded" });
    expect(response, `no response for ${route}`).toBeTruthy();
    expect(response!.status(), `bad status for ${route}`).toBeLessThan(400);

    await expect(page).toHaveTitle(/Ship Shit Games/);
    // Real, non-empty content rendered.
    const bodyText = (await page.locator("body").innerText()).trim();
    expect(bodyText.length).toBeGreaterThan(50);

    expect(errors, `console errors on ${route}: ${errors.join(" | ")}`).toEqual([]);
  });
}

test("game gallery lists catalogue entries and links to detail pages", async ({ page }) => {
  await page.goto("/games", { waitUntil: "domcontentloaded" });

  const cards = page.getByTestId("game-card");
  await expect(cards).toHaveCount(10);

  const card = (slug: string) =>
    page.locator(`[data-testid="game-card"][data-game-slug="${slug}"]`);

  const scourge = card("scourge-survivors");
  await expect(scourge.locator('a[href="/games/scourge-survivors"]')).toBeVisible();
  await expect(scourge.getByRole("link", { name: /^browser preview/i })).toHaveAttribute(
    "href",
    "https://deadrot.com/scourge-survivors",
  );
  // The status is the claim the gallery makes about a game: assert it, or a
  // silent regression in games.json ships with a green suite.
  await expect(cards.filter({ hasText: "In development for iPhone" })).toHaveCount(5);
  await expect(cards.filter({ hasText: "iPhone prototype" })).toHaveCount(5);
  await expect(card("brawl")).toContainText("In development for iPhone");
  await expect(card("deadlane")).toContainText("iPhone prototype");
  await expect(card("neat-nook").getByRole("link", { name: /browser preview/i })).toHaveCount(0);
  await expect(page.locator('[data-game-slug="bloodlane"]')).toHaveCount(0);
  await expect(page.locator('[data-game-slug="zero-day"]')).toHaveCount(0);
});

test("game detail page renders for a known slug", async ({ page }) => {
  const response = await page.goto("/games/scourge-survivors", { waitUntil: "domcontentloaded" });
  expect(response!.status()).toBeLessThan(400);
  await expect(page.getByText(/scourge survivors/i).first()).toBeVisible();
});

test("legal page surfaces privacy and AI-asset disclosures", async ({ page }) => {
  await page.goto("/legal", { waitUntil: "domcontentloaded" });
  await expect(page.getByText(/privacy/i).first()).toBeVisible();
  await expect(page.getByText(/AI-generated asset/i).first()).toBeVisible();
});

const GAME_SLUGS = [
  "scourge-survivors",
  "brawl",
  "pactfall",
  "neat-nook",
  "bus-jitters",
  "deadlane",
  "redline",
  "rothulk",
  "starblight",
  "warline",
];

// The display fonts differ a lot in width, so every theme is checked.
for (const width of [320, 390]) {
  test(`no page scrolls sideways at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 740 });
    const wide: string[] = [];
    for (const path of [
      ...GAME_SLUGS.map((slug) => `/#${slug}`),
      ...GAME_SLUGS.map((slug) => `/games/${slug}`),
      "/games",
      "/mcp",
      "/factions",
      "/log",
    ]) {
      await page.goto("about:blank");
      await page.goto(path, { waitUntil: "domcontentloaded" });
      await page.evaluate(() => document.fonts.ready);
      const extra = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      if (extra > 0) wide.push(`${path}: ${extra}px`);
    }
    expect(wide).toEqual([]);
  });
}
