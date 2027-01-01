import { test, expect, type ConsoleMessage } from "@playwright/test";

import { SHOWCASE_GAMES, SHOWCASE_SLUGS } from "../lib/games/showcase";

// Public, service-free routes.
const PUBLIC_ROUTES = [
  "/",
  "/games",
  "/games/neat-nook",
  "/games/bus-jitters",
  "/games/big-forehead",
  "/games/goliath-falls",
  "/mcp",
  "/youtube",
  "/legal",
  "/log",
  "/game-design",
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

test("the gallery shows Deadrot, which leads to its own site, and the four games", async ({
  page,
}) => {
  await page.goto("/games", { waitUntil: "domcontentloaded" });
  await expect(page.getByTestId("game-card")).toHaveCount(5);

  for (const [slug, href, status] of [
    ["deadrot", "https://deadrot.com", "In the making for iPhone"],
    ["neat-nook", "/games/neat-nook", "In development for iPhone"],
    ["bus-jitters", "/games/bus-jitters", "In development for iPhone"],
    ["big-forehead", "/games/big-forehead", "In development for iPhone"],
    ["goliath-falls", "/games/goliath-falls", "In the making for AI Game Jam 2027"],
  ]) {
    const card = page.locator(`[data-game-slug="${slug}"]`);
    await expect(card.getByRole("link")).toHaveAttribute("href", href);
    // The status is the claim the gallery makes about a game: hold it.
    await expect(card).toContainText(status);
  }
});

test("legal page surfaces privacy and AI-asset disclosures", async ({ page }) => {
  await page.goto("/legal", { waitUntil: "domcontentloaded" });
  await expect(page.getByText(/privacy/i).first()).toBeVisible();
  await expect(page.getByText(/AI-generated asset/i).first()).toBeVisible();
});

// The display fonts differ a lot in width, so every theme is checked.
for (const width of [320, 390]) {
  test(`no page scrolls sideways at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 740 });
    const wide: string[] = [];
    for (const path of [
      ...SHOWCASE_SLUGS.map((slug) => `/#${slug}`),
      ...SHOWCASE_GAMES.map((game) => game.href),
      "/games",
      "/mcp",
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
