import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Картинки из админки Sanity
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
};

export default nextConfig;
