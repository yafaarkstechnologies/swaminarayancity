import type { NextConfig } from "next";

// Addresses from the earlier versions of the site, sent to where that content lives now.
const old: [string, string][] = [
  ["/projects/swaminarayan-city/clubhouse", "/swaminarayan-city/clubhouse"],
  ["/projects/swaminarayan-city", "/swaminarayan-city"],
  ["/projects/:slug", "/#projects"],
  ["/projects", "/#projects"],
  ["/residences", "/swaminarayan-city/homes"],
  ["/amenities", "/swaminarayan-city/clubhouse"],
  ["/gallery", "/swaminarayan-city/clubhouse"],
  ["/location", "/swaminarayan-city#location"],
  ["/experience", "/swaminarayan-city"],
];

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    qualities: [75, 80, 85],
    // The photographs are 2400px wide at most, so nothing larger is ever made; a phone gets 640–1080.
    deviceSizes: [640, 828, 1080, 1440, 1920, 2400],
    imageSizes: [96, 160, 256, 384],
    minimumCacheTTL: 2678400, // 31 days
  },
  async redirects() {
    return old.map(([source, destination]) => ({ source, destination, permanent: false }));
  },
};

export default nextConfig;
