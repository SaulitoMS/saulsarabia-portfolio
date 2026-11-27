import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 85],
    minimumCacheTTL: 0,
  },
};

export default nextConfig;