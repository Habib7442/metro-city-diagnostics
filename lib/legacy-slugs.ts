/**
 * legacy-slugs.ts
 * Old service slugs that were renamed, mapped to their current slug.
 * Kept dependency-free so next.config.ts can import it for permanent redirects.
 * Also used to keep old /book?test=<old-slug> links working.
 */

export const legacyServiceSlugs: Record<string, string> = {
  mm673: 'mm-b2b-silver-health-package',
  mm674: 'mm-b2b-gold-health-package',
  mm675: 'mm-b2b-platinum-health-package',
};

/** Maps a possibly-renamed service slug to its current slug. */
export const resolveServiceSlug = (slug: string) => legacyServiceSlugs[slug] ?? slug;
