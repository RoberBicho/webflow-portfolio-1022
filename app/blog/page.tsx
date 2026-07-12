import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/ui/Reveal';
import { getPostsByCategory } from '@/lib/posts';
import styles from './blog.module.css';

/**
 * Índice del blog deportivo (← blog.html). Lista los artículos de la categoría
 * `deportivo` ordenados por fecha (desc) desde `lib/posts.ts`.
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
      <PageHero
        eyebrow="Blog deportivo"
        title="Deportes"
        subtitle="Gestión, organización y negocio del deporte. Ideas y aprendizajes para quienes quieren profesionalizar su entidad deportiva."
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
