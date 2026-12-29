import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/resources", destination: "/blog", permanent: true },
      { source: "/resources/:slug", destination: "/blog/:slug", permanent: true },
      { source: "/solutions", destination: "/platform", permanent: true },
      { source: "/technology", destination: "/platform", permanent: true },
      { source: "/security", destination: "/platform", permanent: true },
    ];
  },
};

export default nextConfig;
