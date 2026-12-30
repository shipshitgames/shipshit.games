import { test, expect, type ConsoleMessage, type Page } from "@playwright/test";
import { GAMES } from "@shipshitgames/shared";

function trackConsoleErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (msg: ConsoleMessage) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  return errors;
}

test("scourge survivors brief shows the lore-driven sections", async ({ page }) => {
  const errors = trackConsoleErrors(page);

  const response = await page.goto("/games/scourge-survivors", { waitUntil: "domcontentloaded" });
  expect(response, "no response for /games/scourge-survivors").toBeTruthy();
  expect(response!.status()).toBeLessThan(400);

  // Hero with lore tagline + link-out to the browser preview.
  await expect(
    page.getByRole("heading", { level: 1, name: /scourge survivors/i }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /play the browser preview/i })).toHaveAttribute(
    "href",
    "https://deadrot.com/scourge-survivors",
  );
  await expect(page.getByText(/isn’t on the App Store yet/i)).toBeVisible();
  // Pin the whole href, not a prefix: these once pointed at a `develop` branch
  // deadrot.com does not have, and a loose pattern let the 404 ship.
  await expect(page.getByRole("link", { name: /browser source/i })).toHaveAttribute(
    "href",
    "https://github.com/shipshitgames/deadrot.com/tree/master/apps/games/scourge-survivors",
  );

  // The design behind the game: features, fighters and enemies, in words.
  await expect(page.getByText("Survive, then go deeper")).toBeVisible();
  await expect(page.getByText("The loop IS the game")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Fighters", exact: true })).toBeVisible();
  await expect(page.locator("dt", { hasText: "Ranger" })).toBeVisible();
  await expect(page.locator("dt", { hasText: "Bulwark" })).toBeVisible();
  await expect(page.locator("dt", { hasText: "Swarm Ripper" })).toBeVisible();
  // No pixel sprites and no older art on a game page.
  await expect(page.locator('main img[src*="/sprites/"], main img[src*="/images/"]')).toHaveCount(0);

  // Roadmap counts from the committed board snapshot.
  const counts = page.getByTestId("roadmap-counts");
  await expect(counts).toBeVisible();
  await expect(counts).toContainText("Backlog");
  await expect(counts).toContainText("In Progress");
  await expect(counts).toContainText("Review");
  await expect(counts).toContainText("Done");
  await expect(counts).toContainText("Deferred");
  await expect(counts.locator("span").first()).toHaveText(/^\d+$/);

  expect(errors, `console errors: ${errors.join(" | ")}`).toEqual([]);
});

test("warline brief (no lore entry) renders without errors", async ({ page }) => {
  const errors = trackConsoleErrors(page);

  const response = await page.goto("/games/warline", { waitUntil: "domcontentloaded" });
  expect(response, "no response for /games/warline").toBeTruthy();
  expect(response!.status()).toBeLessThan(400);

  await expect(page.getByRole("heading", { level: 1, name: /warline/i })).toBeVisible();
  // Falls back to the shared summary when no lore exists.
  await expect(page.getByText(/secure six districts in fifteen turns/i).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /play the browser preview/i })).toHaveAttribute(
    "href",
    "https://deadrot.com/warline",
  );

  expect(errors, `console errors: ${errors.join(" | ")}`).toEqual([]);
});

test("neat nook brief has no browser preview and points to the newsletter", async ({ page }) => {
  const errors = trackConsoleErrors(page);

  const response = await page.goto("/games/neat-nook", { waitUntil: "domcontentloaded" });
  expect(response!.status()).toBeLessThan(400);
  await expect(page.getByRole("heading", { level: 1, name: /neat nook/i })).toBeVisible();
  await expect(page.locator('main a[href^="https://deadrot.com"]')).toHaveCount(0);
  await expect(page.getByRole("link", { name: /get the newsletter/i })).toHaveAttribute(
    "href",
    "#newsletter",
  );

  expect(errors, `console errors: ${errors.join(" | ")}`).toEqual([]);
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
