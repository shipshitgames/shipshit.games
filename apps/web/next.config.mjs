/** @type {import('next').NextConfig} */
// shipshit.games is the studio site. Deadrot, its games and its factions live on
// deadrot.com, whose addresses end in a slash.
const DEADROT_GAMES =
  "scourge-survivors|brawl|pactfall|deadlane|redline|rothulk|starblight|warline";

const nextConfig = {
  reactStrictMode: true,
  // Retired pages; keep old links working.
  async redirects() {
    return [
      { source: "/pricing/:path*", destination: "/", permanent: true },
      { source: "/assets/:path*", destination: "/games", permanent: true },
      {
        source: `/games/:slug(${DEADROT_GAMES})`,
        destination: "https://deadrot.com/games/:slug/",
        permanent: true,
      },
      {
        source: "/factions",
        destination: "https://deadrot.com/universe/#factions",
        permanent: true,
      },
      {
        source: "/factions/scourge",
        destination: "https://deadrot.com/bestiary/scourge/",
        permanent: true,
      },
      {
        source: "/factions/:slug(the-pyre|the-wardens|the-listeners)",
        destination: "https://deadrot.com/factions/:slug/",
        permanent: true,
      },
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
