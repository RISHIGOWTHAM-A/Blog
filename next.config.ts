import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      'images.pexels.com',    // For Pexels images
      'images.unsplash.com',  // For Unsplash images
      'placehold.co',         // For placeholder images
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // Enable React strict mode
  reactStrictMode: true,
};

export default nextConfig;

