import { test, expect, type ConsoleMessage } from "@playwright/test";

// Public, service-free routes.
const PUBLIC_ROUTES = [
  "/",
  "/games",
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
  await expect(scourge.getByRole("link", { name: /^scourge survivors$/i })).toHaveAttribute(
    "href",
    "/games/scourge-survivors",
  );
  await expect(scourge.getByRole("link", { name: /^browser preview$/i })).toHaveAttribute(
    "href",
    "https://deadrot.com/scourge-survivors",
  );
  // The badge is the claim the gallery makes about this game — assert it, or a
  // silent status regression in games.json ships with a green suite.
  await expect(scourge).toContainText("In Dev");
  await expect(card("brawl")).toContainText("In Dev");
  await expect(card("deadlane")).toContainText("Prototype");
  await expect(card("neat-nook")).toContainText("In Dev");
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
