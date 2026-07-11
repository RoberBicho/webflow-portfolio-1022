import type { MetadataRoute } from 'next';

/**
 * Sitemap del sitio (contracts/routes.md, T029). URLs absolutas con base
 * `https://www.robertosfweb.es` (metadataBase). Incluye las rutas estáticas.
 *
 * Los artículos del blog (una entrada por MDX, `lastModified` = `date` del
 * frontmatter) se añaden en US3 al existir `lib/posts.ts` (T032).
 */

const BASE_URL = 'https://www.robertosfweb.es';

const STATIC_ROUTES = [
  '/',
  '/trayectoria',
  '/proyectos',
  '/libros-recomendados',
  '/gestion-deportiva',
  '/blog',
  '/marketing',
];

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return STATIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === '/' ? 'monthly' : 'yearly',
    priority: route === '/' ? 1 : 0.8,
  }));
}
