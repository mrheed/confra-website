import type { MetadataRoute } from 'next';
import { COPY } from '@/copy';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Confra',
    short_name: 'Confra',
    description: COPY.en.seo.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0a0b',
    theme_color: '#0a0a0b',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/apple-icon', sizes: '180x180', type: 'image/png' },
    ],
  };
}
