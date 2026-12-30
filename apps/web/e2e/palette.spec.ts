import { test, expect, type ConsoleMessage } from "@playwright/test";

test("command palette opens with Ctrl+K, filters, navigates, and closes", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  // Wait for hydration — the keyboard listener attaches client-side.
  await expect(page.locator("body")).toHaveAttribute("data-palette-ready", "true");

  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();

  // The cmdk input is autofocused — typing filters the list.
  await page.keyboard.type("scourge");
  const survivors = dialog.locator("[cmdk-item]", {
    hasText: "Scourge Survivors",
  });
  await expect(survivors).toBeVisible();
  await expect(
    dialog.locator("[cmdk-item]", { hasText: "Deadlane" })
  ).toBeHidden();

  // Make sure Scourge Survivors is the selected item, then press Enter on it.
  await survivors.hover();
  await expect(survivors).toHaveAttribute("data-selected", "true");
  await page.keyboard.press("Enter");
  await page.waitForURL("**/games/scourge-survivors");
  await expect(dialog).toBeHidden();

  // Escape closes a reopened palette.
  await page.keyboard.press("Control+k");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
});

test("sitemap.xml responds 200 and lists scourge-survivors", async ({
  request,
}) => {
  const response = await request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const body = await response.text();
  expect(body).toContain("/games/scourge-survivors");
});

test("robots.txt responds 200", async ({ request }) => {
  const response = await request.get("/robots.txt");
  expect(response.status()).toBe(200);
});

test("konami code triggers the scourge takeover", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  // Wait for hydration — the keyboard listener attaches client-side.
  await expect(page.locator("body")).toHaveAttribute("data-konami-ready", "true");

  const sequence = [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowLeft",
    "ArrowRight",
    "KeyB",
    "KeyA",
  ];
  for (const key of sequence) {
    await page.keyboard.press(key);
  }

  const takeover = page.getByTestId("scourge-takeover");
  await expect(takeover).toBeVisible();
  await expect(takeover).toContainText(/the scourge sees you/i);
});

test("header and footer lead to every part of the site", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const expectLinks = async (scope: string, links: [string, string][]) => {
    for (const [name, href] of links) {
      await expect(page.locator(scope).getByRole("link", { name, exact: true })).toHaveAttribute(
        "href",
        href,
      );
    }
  };
  await expectLinks("body > header", [
    ["Games", "/games"],
    ["Deadrot", "https://deadrot.com"],
    ["Videos", "/youtube"],
    ["Studio", "/mcp"],
    ["Get news", "/#newsletter"],
  ]);
  await expectLinks("body > footer", [
    ["Factions", "/factions"],
    ["Build log", "/log"],
    ["Asset library", "/assets"],
    ["Game design", "/game-design"],
    ["Studio tools", "/mcp"],
    ["Legal", "/legal"],
  ]);
});

test("the phone menu opens, closes with Escape and follows links", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("body")).toHaveAttribute("data-palette-ready", "true");

  const button = page.getByRole("button", { name: "Menu" });
  const menu = page.locator("#site-menu");
  await button.click();
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();

  await button.click();
  await menu.getByRole("link", { name: "Games" }).click();
  await page.waitForURL("**/games");
  await expect(menu).toBeHidden();
});

test("no console errors on /", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (msg: ConsoleMessage) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  const response = await page.goto("/", { waitUntil: "domcontentloaded" });
  expect(response).toBeTruthy();
  expect(response!.status()).toBeLessThan(400);

  expect(errors, `console errors on /: ${errors.join(" | ")}`).toEqual([]);
});
