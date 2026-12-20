/**
 * sitemap.ts
 * Next.js App Router sitemap convention.
 * Renders /sitemap.xml at build time.
 *
 * lastModified is intentionally omitted: a build-time timestamp changes on every
 * deploy and tells crawlers nothing, so search engines ignore it.
 */

import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/seo';
import { services } from '@/lib/content';
import { doctors, doctorPath } from '@/lib/doctors';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE.url}/`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE.url}/services`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE.url}/doctors`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE.url}/book`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE.url}/contact`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE.url}/about`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE.url}/gallery`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE.url}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE.url}/terms`, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${SITE.url}/services/${s.slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const doctorRoutes: MetadataRoute.Sitemap = doctors.map((d) => ({
    url: `${SITE.url}${doctorPath(d.id)}`,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...staticRoutes, ...serviceRoutes, ...doctorRoutes];
}
