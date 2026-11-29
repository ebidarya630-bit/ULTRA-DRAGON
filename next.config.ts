import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages serves this project from /ULTRA-DRAGON rather than the domain root.
  output: "export",
  basePath: "/ULTRA-DRAGON",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
