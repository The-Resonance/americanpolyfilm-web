import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Vercel restores .next/cache between deploys. With this cache on, a deploy
    // shipped the new pages with the previous stylesheet, so builds start clean.
    turbopackFileSystemCacheForBuild: false,
  },
};

export default nextConfig;
