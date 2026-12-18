import { expect, test } from "@playwright/test";

import { PHRASES } from "../lib/game-design/vocabulary";

test("phrasebook filters by area and search", async ({ page }) => {
  await page.goto("/game-design", { waitUntil: "domcontentloaded" });
  await expect(page.getByTestId("phrasebook")).toHaveAttribute("data-hydrated", "true");

  const phrases = page.getByTestId("phrase");
  await expect(phrases).toHaveCount(PHRASES.length);

  await page.getByRole("button", { name: /^Sound/ }).click();
  await expect(phrases).toHaveCount(PHRASES.filter((p) => p.area === "Sound").length);

  await page.getByRole("button", { name: /^All/ }).click();
  await page.getByRole("searchbox").fill("hit-stop");
  await expect(phrases).toHaveCount(1);

  await page.getByRole("searchbox").fill("zebra");
  await expect(page.getByText("Nothing matches.")).toBeVisible();
});

test("page fits a phone without sideways scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/game-design", { waitUntil: "domcontentloaded" });
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test("download button saves the spreadsheet", async ({ page }) => {
  await page.goto("/game-design", { waitUntil: "domcontentloaded" });
  await expect(page.getByTestId("phrasebook")).toHaveAttribute("data-hydrated", "true");
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download the spreadsheet" }).click();
  expect((await download).suggestedFilename()).toMatch(/\.xlsx$/);
});

test("spreadsheet and CSV are served", async ({ request }) => {
  const xlsx = await request.get("/game-design/vocabulary.xlsx");
  expect(xlsx.status()).toBe(200);
  expect(xlsx.headers()["content-type"]).toContain("spreadsheetml");
  expect((await xlsx.body()).subarray(0, 2).toString()).toBe("PK");

  const csv = await request.get("/game-design/vocabulary.csv");
  expect(csv.status()).toBe(200);
  expect(await csv.text()).toContain("Say this instead");
});
