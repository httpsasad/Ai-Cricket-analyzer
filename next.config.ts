import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "cricapi.com",
      },
      {
        protocol: "https",
        hostname: "h.cricapi.com",
      },
    ],
  },
};

export default nextConfig;
