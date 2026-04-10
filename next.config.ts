import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 목업 이미지 플레이스홀더 도메인 허용
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
      },
    ],
  },
};

export default nextConfig;
