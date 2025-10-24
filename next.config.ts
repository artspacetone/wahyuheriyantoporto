import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Production optimizations
  typescript: {
    ignoreBuildErrors: false, // Enable TypeScript checking for production
  },
  reactStrictMode: true, // Enable for production
  eslint: {
    ignoreDuringBuilds: false, // Enable ESLint for production
  },
  // Static generation optimizations
  output: 'export', // Enable static export for Netlify
  trailingSlash: true,
  images: {
    unoptimized: true, // Required for static export
  },
  // Build optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
};

export default nextConfig;
