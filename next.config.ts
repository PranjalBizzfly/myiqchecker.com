import type { NextConfig } from "next";

// Cache Components is intentionally off: every page is static, and leaving it on makes unknown
// URLs stream a 200 instead of a real 404 (dynamicParams is unavailable with it).
const nextConfig: NextConfig = {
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
