import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Development would otherwise print phone numbers and passwords to the terminal.
  logging: { serverFunctions: false },
  // "Legal helpers" became "Our lawyers": keep old links working.
  async redirects() {
    return [
      {
        source: "/:locale(en|fr|sw|ar)/providers/:path*",
        destination: "/:locale/our-lawyers/:path*",
        permanent: true,
      },
      {
        source: "/providers/:path*",
        destination: "/our-lawyers/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default createNextIntlPlugin()(nextConfig);
