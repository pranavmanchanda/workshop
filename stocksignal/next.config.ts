import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Ensure client components work with the zustand store
  },
  // Allow cross-origin images for avatar placeholders
  images: {
    remotePatterns: [],
  },
};

export default nextConfig;
