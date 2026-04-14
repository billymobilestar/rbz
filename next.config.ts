import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { hostname: "image.tmdb.org" },
      { hostname: "img.youtube.com" },
      { hostname: "placehold.co" },
      { hostname: "*.supabase.co" },
    ],
  },
};

export default nextConfig;
