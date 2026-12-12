import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Pakistan Iron Safe Works',
    short_name: 'PISW',
    description: 'Heavy-Duty Safes, Fireproof Almirahs & Steel Lockers in Karachi',
    start_url: '/',
    display: 'standalone',
    background_color: '#F8FAF7',
    theme_color: '#01411C',
    icons: [
      { src: '/brand/pisw-logo-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/brand/pisw-logo.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
