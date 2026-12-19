/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  turbopack: { root: process.cwd() },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'assets.aceternity.com',
      },
      {
        protocol: 'https',
        hostname: 'is1-ssl.mzstatic.com',
      },
      {
        protocol: 'https',
        hostname: 'image.tmdb.org',
      },
      {
        protocol: 'https',
        hostname: 'images.chesscomfiles.com',
      },
      {
        protocol: 'https',
        hostname: 'www.chess.com',
      },
    ],
  },
};

module.exports = nextConfig;
