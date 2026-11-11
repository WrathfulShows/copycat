/** @type {import('next').NextConfig} */
const nextConfig = {
  // Disable SWC to avoid bus errors from native binaries
  experimental: {
    swcMinify: false,
  },
  swcMinify: false,
  // Use webpack instead of turbopack
  images: {
    remotePatterns: [],
  },
};

module.exports = nextConfig;
