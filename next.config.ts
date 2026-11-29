import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The custom domain serves the site from the domain root.
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
