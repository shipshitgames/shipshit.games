#!/usr/bin/env bun
/**
 * Renders the share images, the icons and the lettering logo from the game art
 * and the typed themes.
 *
 *   bun scripts/share-images.ts
 *
 * Run it after changing a title, a hero or a cover. It needs the network once,
 * for the Anton font.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { chromium, type Browser } from "@playwright/test";

import { gameArt, shareImage, sizedArt } from "../lib/games/art";
import {
  SHOWCASE_ENTRIES,
  SHOWCASE_GAMES,
  STUDIO_THEME,
  type ShowcaseGame,
} from "../lib/games/showcase";
import { WEB_ROOT } from "./sync/paths";

interface Picture {
  file: string;
  width: number;
  height: number;
  html: string;
}

const inline = (publicPath: string) =>
  `data:image/webp;base64,${readFileSync(path.join(WEB_ROOT, "public", publicPath)).toString("base64")}`;

const { background, foreground, muted, accent } = STUDIO_THEME;
const LETTERING = `Ship <b style="color:${accent}">Shit</b> Games`;

/** The studio lettering over the wall of covers, with an optional line below it. */
function wall(line: string): string {
  const covers = SHOWCASE_ENTRIES.map(
    (game) => `<img src="${inline(sizedArt(gameArt(game.slug, "cover"), 1032))}">`,
  ).join("");
  return `<style>
    .w{position:absolute;inset:0 -40px;display:flex;transform:skewX(-7deg)}
    .w img{flex:1;width:0;height:100%;object-fit:cover;object-position:50% 0}
    .s{position:absolute;inset:0;background:linear-gradient(transparent 34%,${background} 74%)}
    .t{position:absolute;left:60px;bottom:50px}
  </style><div class="w">${covers}</div><div class="s"></div>
  <div class="t"><div class="l" style="font-size:124px">${LETTERING}</div>
  <div style="color:${foreground};font-size:32px;margin-top:18px">${line}</div></div>`;
}

function gameCard(game: ShowcaseGame): string {
  const hero = game.theme.hero ?? game.theme;
  return `<style>
    .h{width:100%;height:100%;object-fit:cover;object-position:72% 20%}
    .s{position:absolute;inset:0;background:linear-gradient(90deg,${hero.background} 4%,transparent 58%)}
    .t{position:absolute;left:60px;top:0;bottom:0;width:500px;display:flex;flex-direction:column;justify-content:center;gap:30px}
    .t img{width:100%}
  </style><img class="h" src="${inline(sizedArt(gameArt(game.slug, "hero"), 1664))}"><div class="s"></div>
  <div class="t"><img src="${inline(sizedArt(gameArt(game.slug, "title"), 1120))}">
  <div style="color:${hero.foreground};font-size:28px;line-height:1.4">${game.genre}.<br>${game.statusLine}.</div></div>
  <div class="l" style="position:absolute;left:60px;top:42px;font-size:34px;color:${hero.foreground}">Ship <b style="color:${game.theme.accent}">Shit</b> Games</div>`;
}

const square = (body: string, size: number) =>
  `<div class="l" style="position:absolute;inset:0;background:${background};display:grid;place-content:center;text-align:center;font-size:${size}px;line-height:1.02"><div>${body}</div></div>`;

const PICTURES: Picture[] = [
  ...SHOWCASE_GAMES.map((game) => ({
    file: `public${shareImage(game.slug)}`,
    width: 1200,
    height: 630,
    html: gameCard(game),
  })),
  ...[
    ["shipshit-games", "Deadrot, Neat Nook, Bus Jitters and Big Forehead. In the making for iPhone."],
    ["ship-shit-show", "Ship Shit Show: watch the games being built."],
  ].map(([name, line]) => ({
    file: `public/images/og/${name}.jpg`,
    width: 1200,
    height: 630,
    html: wall(line),
  })),
  {
    file: "app/icon.png",
    width: 192,
    height: 192,
    html: square(`<span style="padding-right:.08em">S<b style="color:${accent}">S</b>G</span>`, 116),
  },
  {
    file: "app/apple-icon.png",
    width: 180,
    height: 180,
    html: square(`Ship<br><b style="color:${accent}">Shit</b><br>Games`, 50),
  },
  {
    file: "public/brand/ship-shit-games.png",
    width: 1200,
    height: 240,
    html: `<div class="l" style="position:absolute;inset:0;background:${background};display:grid;place-content:center;font-size:176px"><div>${LETTERING}</div></div>`,
  },
];

async function render(browser: Browser, picture: Picture): Promise<void> {
  const { width, height, file, html } = picture;
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(
    `<link href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@600&display=block" rel="stylesheet">
    <style>*{box-sizing:border-box;margin:0}body{background:${background};color:${muted};font:600 28px Archivo;overflow:hidden}
    .l{font:italic 400 40px/1 Anton;text-transform:uppercase;color:${foreground};white-space:nowrap}.l b{font-weight:400}</style>${html}`,
    { waitUntil: "networkidle" },
  );
  await page.evaluate(() => document.fonts.ready);
  const jpeg = file.endsWith(".jpg") ? ({ type: "jpeg", quality: 84 } as const) : {};
  await page.screenshot({ path: path.join(WEB_ROOT, file), ...jpeg });
  await page.close();
}

const browser = await chromium.launch();
await Promise.all(PICTURES.map((picture) => render(browser, picture)));
await browser.close();
console.log(`${PICTURES.length} images`);
