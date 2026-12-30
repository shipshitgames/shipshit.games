import type { MetadataRoute } from "next";

import { SHOWCASE_GAMES } from "@/lib/games/showcase";
import { SITE_URL } from "@/lib/seo";

const STATIC_ROUTES = [
  "/",
  "/games",
  "/log",
  "/game-design",
  "/youtube",
  "/mcp",
  "/legal",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes: string[] = [
    ...STATIC_ROUTES,
    ...SHOWCASE_GAMES.map((game) => game.href),
  ];

  return routes.map((route) => ({
    url: route === "/" ? SITE_URL : `${SITE_URL}${route}`,
    lastModified,
  }));
}
