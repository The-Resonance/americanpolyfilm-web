import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Vercel restores .next/cache between deploys. With this cache on, a deploy
    // shipped the new pages with the previous stylesheet, so builds start clean.
    turbopackFileSystemCacheForBuild: false,
  },
  // Dec 23: pages folded into bigger ones (John and Lizzie). Old links land on the new home.
  async redirects() {
    return [
      { source: "/pricing", destination: "/how-to-order", permanent: false },
      { source: "/minimum-order", destination: "/how-to-order", permanent: false },
      { source: "/lead-time", destination: "/how-to-order", permanent: false },
      { source: "/size-your-first-order", destination: "/how-to-order", permanent: false },
      { source: "/first-order", destination: "/how-to-order", permanent: false },
      { source: "/films/matte-film", destination: "/films", permanent: false },
      { source: "/compare/big-converter-or-made-to-order", destination: "/compare", permanent: false },
      { source: "/compare/argotec-alternatives", destination: "/compare", permanent: false },
      { source: "/resources/supplier-packet", destination: "/quality", permanent: false },
      { source: "/resources/second-source-guide", destination: "/resources", permanent: false },
      { source: "/resources/pilot-run-planner", destination: "/resources", permanent: false },
    ];
  },
};

export default nextConfig;
