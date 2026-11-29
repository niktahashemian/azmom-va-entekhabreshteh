/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ['better-sqlite3'],
  compress: true,
  images: {
    formats: ['image/webp'],
  },
};

module.exports = nextConfig;