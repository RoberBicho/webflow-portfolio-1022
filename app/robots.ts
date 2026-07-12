import type { MetadataRoute } from 'next';

/**
 * robots.txt (contracts/routes.md, T030): permite el rastreo completo y
 * referencia el sitemap con URL absoluta.
 */

const BASE_URL = 'https://www.robertosfweb.es';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
