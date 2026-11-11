import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/udemy-caption-kit",
        destination: "https://websites.baxhen.com/udemy-caption-kit/index.html",
      },
      {
        source: "/udemy-caption-kit/en",
        destination: "https://websites.baxhen.com/udemy-caption-kit/index.html",
      },
      {
        source: "/udemy-caption-kit/:path+",
        destination: "https://websites.baxhen.com/udemy-caption-kit/:path+",
      },
    ];
  },
};

export default nextConfig;
