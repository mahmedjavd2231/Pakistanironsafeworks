import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Pakistan Iron Safe Works',
    short_name: 'PISW',
    description: 'Heavy-Duty Safes, Fireproof Almirahs & Steel Lockers in Karachi',
    start_url: '/',
    display: 'standalone',
    background_color: '#FAFAF8',
    theme_color: '#1B1F23',
    icons: [
      {
        src: '/brand/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
