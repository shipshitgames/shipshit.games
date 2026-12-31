import type { MetadataRoute } from "next";

import { docsUrl } from "../lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${docsUrl}/sitemap.xml`,
  };
}
