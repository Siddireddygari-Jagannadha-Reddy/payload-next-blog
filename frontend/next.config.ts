import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_PAYLOAD_API_URL:
      process.env.NEXT_PUBLIC_PAYLOAD_API_URL || "http://localhost:3001",
  },
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "3001",
        pathname: "/media/**",
      },
    ],
    unoptimized: true,
  },
};

export default nextConfig;
