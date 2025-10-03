/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  async redirects() {
    return [
      // Old website URLs - DO NOT redirect /contact to /contact
      {
        source: '/offering',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/offerings',
        destination: '/services',
        permanent: true,
      },
      // Common variations
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/index.html',
        destination: '/',
        permanent: true,
      },
      {
        source: '/index.php',
        destination: '/',
        permanent: true,
      },
      {
        source: '/about-us',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/aboutus',
        destination: '/about',
        permanent: true,
      },
      // Only redirect OLD contact page URLs, not /contact itself
      {
        source: '/contact-us',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/contactus',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/get-quote',
        destination: '/quote',
        permanent: true,
      },
      {
        source: '/request-quote',
        destination: '/quote',
        permanent: true,
      },
      {
        source: '/products',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/product',
        destination: '/services',
        permanent: true,
      },
    ]
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    unoptimized: true,
  },
}

export default nextConfig
