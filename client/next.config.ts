import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "xxdefault.s3.ap-southeast-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "asianmassageph.com",
      },
    ],
  },
};

export default nextConfig;
