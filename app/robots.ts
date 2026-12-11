import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/seo/site';

// Every page may be indexed; the waitlist route is an API, not a page.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: new URL('/sitemap.xml', SITE_URL).toString(),
    host: SITE_URL,
  };
}
