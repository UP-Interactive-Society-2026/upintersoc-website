import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare Images can cost money, and the site has only one small logo, so
  // the browser gets each image file as it is.
  images: { unoptimized: true },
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
