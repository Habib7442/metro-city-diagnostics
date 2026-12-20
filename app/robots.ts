/**
 * robots.ts
 * Next.js App Router robots convention.
 * Renders /robots.txt at build time.
 */

import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Do not block /_next/: it serves the JS, CSS and optimized images crawlers need to render pages.
        disallow: ['/api/', '/admin/'],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
