import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  experimental: { cpus: 1 },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        // Next 16.4's generated rule sends .module.css through the global CSS
        // loader, which strips CSS-module class names. Leave modules alone.
        condition: { not: { path: "*.module.css" } },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
