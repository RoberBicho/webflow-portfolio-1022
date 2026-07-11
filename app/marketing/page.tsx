import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { getPostsByCategory } from '@/lib/posts';

/**
 * Índice del blog de marketing (T038, ← marketing.html). Lista los artículos
 * de la categoría `marketing` desde `lib/posts.ts`.
 */

export const metadata: Metadata = pageMetadata({
  title: 'Blog Marketing',
  description:
    'Aquí encontraréis algunas entradas relacionadas con marketing y algunas herramientas importantes para el día a día.',
  path: '/marketing',
  absoluteTitle: true,
});

/** Fecha en paridad con el legacy: "NOVEMBER 9, 2021". */
function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00`)
    .toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    .toUpperCase();
}

export default function MarketingIndexPage() {
  const posts = getPostsByCategory('marketing');

  return (
    <>
      <div className="subpage-header blog-marketing">
        <Container>
          <h1 className="blog-main-title">Blog Marketing</h1>
          <div className="page-subtitle">
            Lee y descubre algunos temas del marketing digital actual
          </div>
        </Container>
      </div>

      <div className="section sport">
        <Container>
          <div className="blog-posts-list-wrapper">
            <div className="blog-posts-list">
              {posts.map(({ frontmatter: fm }) => (
                <div key={fm.slug} className="blog-post-item">
                  <Link
                    href={`/blog/${fm.slug}`}
                    className="blog-left-image-block"
                    style={fm.coverImage ? { backgroundImage: `url('${fm.coverImage}')` } : undefined}
                    aria-label={fm.title}
                  />
                  <div className="blog-post-date">{formatDate(fm.date)}</div>
                  <Link href={`/blog/${fm.slug}`} className="blog-post-title-link">
                    {fm.title}
                  </Link>
                  <p className="blog-post-summary">{fm.description}</p>
                  <Link href={`/blog/${fm.slug}`} className="button continue-reading">
                    continuar leyendo
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
