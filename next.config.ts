import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 100],
  },
  outputFileTracingIncludes: {
    "/api/logo": ["./public/logo.jpeg", "./node_modules/sharp/**/*"],
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/favicon.ico",
          destination: "/techmars-favicon.svg",
        },
      ],
    };
  },
};

export default nextConfig;
