/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    appDir: true, // Enable the App Router
  },
};

module.exports = nextConfig;  // Use CommonJS export
