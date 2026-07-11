import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { getPostsByCategory } from '@/lib/posts';

/**
 * Índice del blog deportivo (T037, ← blog.html). Lista los artículos de la
 * categoría `deportivo` ordenados por fecha (desc) desde `lib/posts.ts`.
 */

export const metadata: Metadata = pageMetadata({
  title: 'Blog deportivo',
  description:
    'Entradas de blog relacionado con el mundo deportivo. Gestión empresarial del deporte. Modelos de organización del deporte, derecho deportivo y mas.',
  path: '/blog',
  absoluteTitle: true,
});

/** Fecha en paridad con el legacy: "MARCH 24, 2022". */
function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00`)
    .toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    .toUpperCase();
}

export default function BlogIndexPage() {
  const posts = getPostsByCategory('deportivo');

  return (
    <>
      <div className="subpage-header blog-deportivo">
        <Container>
          <h1 className="blog-main-title">Deportes</h1>
          <div className="page-subtitle">
            Lee y descubre temas sorprendentes que rodean al mundo del deporte
          </div>
        </Container>
      </div>

      <div className="section sport">
        <Container>
          <div className="blog-posts-list-wrapper">
            <div className="blog-posts-list">
              {posts.map(({ frontmatter: fm }) => (
                <div key={fm.slug} className="simple-blog-post-item">
                  <Link href={`/blog/${fm.slug}`} className="simple-blog-image-block">
                    <div
                      className="blog-post-overlay light"
                      style={fm.coverImage ? { backgroundImage: `url('${fm.coverImage}')` } : undefined}
                    />
                  </Link>
                  <div className="blog-post-date">{formatDate(fm.date)}</div>
                  <Link href={`/blog/${fm.slug}`} className="blog-post-title-link">
                    {fm.title}
                  </Link>
                  <p className="blog-post-summary">{fm.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
