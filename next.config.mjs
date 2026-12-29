/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['lodgely-design-system'],
  // Lodgely Investment was renamed Lodgely Marketplace; keep old links working.
  async redirects() {
    return [{ source: '/investment', destination: '/marketplace', permanent: true }];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'flagcdn.com',
      },
    ],
  },
};

export default nextConfig;

