import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // loremflickr redirects to flickr CDN — unoptimized lets the browser follow them directly
    unoptimized: true,
  },
};

export default nextConfig;
