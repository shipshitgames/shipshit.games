import { test, expect } from "@playwright/test";

test("old asset library links lead to the games page", async ({ page, request }) => {
  const redirect = await request.get("/assets", { maxRedirects: 0 });
  expect(redirect.status()).toBe(308);
  expect(redirect.headers().location).toBe("/games");

  await page.goto("/assets/old-link", { waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL(/\/games$/);

  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).not.toContain("/assets");
});

for (const [name, viewport] of [
  ["desktop", { width: 1440, height: 900 }],
  ["phone", { width: 390, height: 844 }],
] as const) {
  test(`no page has a broken link or a missing picture on ${name}`, async ({ page, request }) => {
    await page.setViewportSize(viewport);
    const sitemap = await (await request.get("/sitemap.xml")).text();
    const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
    expect(paths.length).toBeGreaterThan(20);

    const targets = new Set<string>();
    for (const path of paths) {
      await page.goto(path, { waitUntil: "domcontentloaded" });
      const found = await page.evaluate(() => [
        ...[...document.querySelectorAll("a[href]")].map((a) => (a as HTMLAnchorElement).href),
        ...[...document.querySelectorAll("img")].map((img) => img.currentSrc || img.src),
        ...[...document.querySelectorAll<HTMLMetaElement>('meta[property="og:image"]')].map(
          (meta) => new URL(meta.content).pathname,
        ),
      ]);
      const origin = new URL(page.url()).origin;
      for (const target of found) {
        const url = new URL(target, origin);
        if (url.origin === origin) targets.add(url.pathname);
      }
    }

    const broken: string[] = [];
    for (const target of targets) {
      // Pages and pictures have to exist without a detour through a redirect.
      const response = await request.get(target, { maxRedirects: 0 });
      if (response.status() !== 200) broken.push(`${response.status()} ${target}`);
    }
    expect(broken).toEqual([]);
  });
}
