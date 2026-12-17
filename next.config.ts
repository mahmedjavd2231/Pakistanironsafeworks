import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    // Product photos uploaded in the Sanity admin panel
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
  },
  // The Urdu version was removed: send old /ur links (Google, shared links) to the English page.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: '/ur', destination: '/', permanent: true },
      { source: '/ur/:path*', destination: '/:path*', permanent: true },
      // The Custom Safes page was replaced by the Design Your Own builder.
      { source: '/custom-safes', destination: '/design', permanent: true },
      // The Gallery page was removed; its photos were placeholders. Products show the real items.
      { source: '/gallery', destination: '/products', permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
