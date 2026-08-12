import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  async redirects() {
    return [
      { source: "/used-asic-miners-india", destination: "/used-asic-miners", permanent: true },
      { source: "/used-asic-miners-india/", destination: "/used-asic-miners", permanent: true },
      { source: "/buy-asic-miners-india", destination: "/buy-asic-miners", permanent: true },
      { source: "/buy-asic-miners-india/", destination: "/buy-asic-miners", permanent: true },
      { source: "/sell-miner", destination: "/sell-asic-miner-india", permanent: true },
      { source: "/sell-miner/", destination: "/sell-asic-miner-india", permanent: true },
      { source: "/asic-miner-repair", destination: "/asic-miner-repair-india", permanent: true },
      { source: "/asic-miner-repair/", destination: "/asic-miner-repair-india", permanent: true },
      { source: "/cooling-noise", destination: "/asic-miner-cooling-noise", permanent: true },
      { source: "/cooling-noise/", destination: "/asic-miner-cooling-noise", permanent: true },
      { source: "/asic-miners", destination: "/buy-asic-miners", permanent: true },
      { source: "/asic-miners/", destination: "/buy-asic-miners", permanent: true },
      { source: "/bitcoin-miners", destination: "/buy-asic-miners", permanent: true },
      { source: "/bitcoin-miners/", destination: "/buy-asic-miners", permanent: true },
      { source: "/crypto-miners", destination: "/buy-asic-miners", permanent: true },
      { source: "/crypto-miners/", destination: "/buy-asic-miners", permanent: true },
      { source: "/crypto-mining-hardware", destination: "/mining-hardware-india", permanent: true },
      { source: "/crypto-mining-hardware/", destination: "/mining-hardware-india", permanent: true },
      { source: "/mining-accessories", destination: "/mining-hardware-india", permanent: true },
      { source: "/mining-accessories/", destination: "/mining-hardware-india", permanent: true },
      { source: "/mining/hardware", destination: "/mining-hardware-india", permanent: true },
      { source: "/mining/hardware/", destination: "/mining-hardware-india", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/contact-us/", destination: "/contact", permanent: true },
      { source: "/repair-service", destination: "/asic-miner-repair-india", permanent: true },
      { source: "/repair-service/", destination: "/asic-miner-repair-india", permanent: true },
    ];
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "assets-www.bitmain.com.cn",
        pathname: "/shop-image-storage-s3/**",
      },
      {
        protocol: "https",
        hostname: "apextomining.com",
        pathname: "/apexto/uploads/**",
      },
      { protocol: "https", hostname: "utfs.io" },
      { protocol: "https", hostname: "**.ufs.sh" },
    ],
  },
};

export default nextConfig;
