import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The e2e tests build into their own folder (see playwright.config.ts), so
  // they never overwrite the .next folder of a running `pnpm dev`
  distDir: process.env.NEXT_DIST_DIR || ".next",
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
