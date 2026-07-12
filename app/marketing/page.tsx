import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/ui/Reveal';
import { getPostsByCategory } from '@/lib/posts';
import styles from '../blog/blog.module.css';

/**
 * Índice del blog de marketing (← marketing.html). Lista los artículos de la
 * categoría `marketing` desde `lib/posts.ts`.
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
      <PageHero
        eyebrow="Blog marketing"
        title="Marketing"
        subtitle="Estrategias, herramientas y aprendizajes de marketing digital que aplico en el día a día."
      />

      <section className={styles.section}>
        <Container>
          <Reveal className={styles.list}>
            {posts.map(({ frontmatter: fm }) => (
              <article key={fm.slug} className={styles.card}>
                <Link
                  href={`/blog/${fm.slug}`}
                  className={styles.cover}
                  style={fm.coverImage ? { backgroundImage: `url('${fm.coverImage}')` } : undefined}
                  aria-label={fm.title}
                />
                <div className={styles.body}>
                  <p className={styles.date}>{formatDate(fm.date)}</p>
                  <h2 className={styles.title}>
                    <Link href={`/blog/${fm.slug}`} className={styles.titleLink}>
                      {fm.title}
                    </Link>
                  </h2>
                  <p className={styles.summary}>{fm.description}</p>
                  <Link href={`/blog/${fm.slug}`} className={styles.more}>
                    continuar leyendo
                  </Link>
                </div>
              </article>
            ))}
          </Reveal>
        </Container>
      </section>
    </>
  );
}
