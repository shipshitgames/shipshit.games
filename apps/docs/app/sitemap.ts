import type { MetadataRoute } from "next";
import { generateStaticParamsFor } from "nextra/pages";

import { docsUrl } from "../lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = await generateStaticParamsFor("mdxPath")();
  return pages.map(({ mdxPath }) => ({
    url: [docsUrl, ...((mdxPath as string[] | undefined) ?? [])].filter(Boolean).join("/"),
  }));
}
