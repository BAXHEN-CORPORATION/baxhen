import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/a-melhor-forma-de-crescer-na-vida",
        destination: "https://websites.baxhen.com/a-melhor-forma-de-crescer-na-vida/index.html",
      },
      {
        source: "/a-melhor-forma-de-crescer-na-vida/:path+",
        destination: "https://websites.baxhen.com/a-melhor-forma-de-crescer-na-vida/:path+",
      },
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
