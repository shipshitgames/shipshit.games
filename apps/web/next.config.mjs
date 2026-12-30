/** @type {import('next').NextConfig} */
// shipshit.games — the studio + lessons site. The game hub (and the per-game
// proxy rewrites) now live in the deadrotcom repo (deadrot.com).
const nextConfig = {
  reactStrictMode: true,
  // Retired pages; keep old links working.
  async redirects() {
    return [
      { source: "/pricing/:path*", destination: "/", permanent: true },
      { source: "/assets/:path*", destination: "/games", permanent: true },
    ];
  },
  images: {
    // Game art is prepared in a few widths and picked by our own loader. No
    // image goes through an optimization service.
    loader: "custom",
    loaderFile: "./lib/games/image-loader.ts",
    deviceSizes: [640, 1032, 1280, 1664],
    imageSizes: [320, 480],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
    ],
  },
};

export default nextConfig;
