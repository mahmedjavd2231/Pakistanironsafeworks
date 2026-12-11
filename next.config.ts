import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    // Product and gallery photos uploaded in the Sanity admin panel
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
  },
  // The Urdu version was removed: send old /ur links (Google, shared links) to the English page.
  async redirects() {
    return [
      { source: '/ur', destination: '/', permanent: true },
      { source: '/ur/:path*', destination: '/:path*', permanent: true },
      // The Custom Safes page was replaced by the Design Your Own builder.
      { source: '/custom-safes', destination: '/design', permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
