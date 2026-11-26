import type { NextConfig } from "next";

const isPreviewDeployment = process.env.VERCEL_ENV === "preview";

const nextConfig: NextConfig = {
  async headers() {
    if (!isPreviewDeployment) return [];

    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
