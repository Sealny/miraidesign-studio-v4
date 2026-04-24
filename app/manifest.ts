import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Mirai Design Studio',
    short_name: 'Mirai',
    description: 'Premium websites for teams that need clarity, trust, and momentum.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f5efe4',
    theme_color: '#0e573e',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  }
}
