import { test, expect } from "@playwright/test";

const DEADROT_REDIRECTS = [
  ...[
    "scourge-survivors",
    "brawl",
    "pactfall",
    "deadlane",
    "redline",
    "rothulk",
    "starblight",
    "warline",
  ].map((slug) => [`/games/${slug}`, `https://deadrot.com/games/${slug}/`]),
  ["/factions", "https://deadrot.com/lore/#factions"],
  ["/factions/the-pyre", "https://deadrot.com/factions/the-pyre/"],
  ["/factions/the-wardens", "https://deadrot.com/factions/the-wardens/"],
  ["/factions/the-listeners", "https://deadrot.com/factions/the-listeners/"],
  ["/factions/scourge", "https://deadrot.com/bestiary/scourge/"],
];

test("retired pages redirect for good, in one step", async ({ request }) => {
  for (const [from, to] of [["/assets", "/games"], ...DEADROT_REDIRECTS]) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status(), from).toBe(308);
    expect(response.headers().location, from).toBe(to);
  }
});

test("the sitemap lists the pages of this site and nothing else", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
  expect(paths).toEqual([
    "/",
    "/games",
    "/log",
    "/game-design",
    "/youtube",
    "/mcp",
    "/legal",
    "/games/neat-nook",
    "/games/bus-jitters",
    "/games/big-forehead",
    "/games/goliath-falls",
  ]);
});

test("every page has one share image", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const [, url] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const { pathname } = new URL(url);
    const html = await (await request.get(pathname)).text();
    expect(html.match(/<meta property="og:image" /g), pathname).toHaveLength(1);
  }
});

for (const [name, viewport] of [
  ["desktop", { width: 1440, height: 900 }],
  ["phone", { width: 390, height: 844 }],
] as const) {
  test(`no page has a broken link or a missing picture on ${name}`, async ({ page, request }) => {
    await page.setViewportSize(viewport);
    const sitemap = await (await request.get("/sitemap.xml")).text();
    const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
    expect(paths.length).toBeGreaterThan(5);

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
