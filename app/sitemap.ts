import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/posts';

/**
 * Sitemap del sitio (contracts/routes.md, T029). URLs absolutas con base
 * `https://www.robertosfweb.es` (metadataBase). Incluye las rutas estáticas y
 * un registro por artículo del blog (`lastModified` = `date` del frontmatter).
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

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === '/' ? 'monthly' : 'yearly',
    priority: route === '/' ? 1 : 0.8,
  }));

  const postEntries: MetadataRoute.Sitemap = getAllPosts().map(({ frontmatter }) => ({
    url: `${BASE_URL}/blog/${frontmatter.slug}`,
    lastModified: new Date(`${frontmatter.date}T00:00:00`),
    changeFrequency: 'yearly',
    priority: 0.7,
  }));

  return [...staticEntries, ...postEntries];
}
