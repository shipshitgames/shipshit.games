import nextra from "nextra";

const withNextra = nextra({
  contentDirBasePath: "/",
});

// The build script runs Next twice. Search needs the finished HTML, but on Vercel
// `next build` copies public/ into the deployment before it ends and leaves no
// .html files behind. So `build:search` builds without Vercel's adapter and writes
// the index to public/_pagefind, and the second build publishes it.
export default withNextra({
  images: {
    // Assets are already delivered by the configured CDN/origin.
    unoptimized: true,
  },
  turbopack: {
    resolveAlias: {
      "next-mdx-import-source-file": "./mdx-components.js",
    },
  },
});
