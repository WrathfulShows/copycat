/** @type {import('next').NextConfig} */
const nextConfig = {
  // Local product photography only; no remote image hosts are allowed.
  images: {
    remotePatterns: [],
  },
};

module.exports = nextConfig;
