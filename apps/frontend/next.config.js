/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    typedRoutes: true,
  },
  typescript: {
    tsconfigPath: './tsconfig.json',
  },
  eslint: {
    dirs: ['src'],
 },
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY || (process.env.NODE_ENV === 'production' ? 'prod-default-key' : 'dev-default-key'),
  },
  // Enable output tracing for proper deployment on Vercel
  output: 'standalone',
  // Only apply rewrites in development
  async rewrites() {
    if (process.env.NODE_ENV === 'development') {
      return [
        {
          source: '/api/:path*',
          destination: `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}/api/:path*`,
        },
      ];
    }
    return [];
  },
}

module.exports = nextConfig