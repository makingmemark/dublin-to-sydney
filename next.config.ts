import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Content archive — keep prerender simple
  cacheComponents: false,
  // Keep large /public/media assets on the CDN only — never in the server lambda.
  outputFileTracingExcludes: {
    "/*": ["./public/media/**", "./public/**"],
  },
  turbopack: {
    root: path.join(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
