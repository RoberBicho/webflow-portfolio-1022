import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/ui/PageHero';
import { mdxComponents } from '@/components/mdx/MDXComponents';
import { getAllPosts, getPostBySlug } from '@/lib/posts';
import styles from '../blog.module.css';

/**
 * Página de artículo del blog (T033). Un `content/blog/{slug}.mdx` por ruta
 * `/blog/{slug}`. `generateStaticParams` la prerenderiza en build (export
 * estático); `generateMetadata` deriva el SEO del frontmatter.
 */

const OG_IMAGE_FALLBACK = '/assets/img/og-default.jpg';

/** Formato de fecha en paridad con el legacy: "JANUARY 11, 2022". */
function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00`)
    .toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    .toUpperCase();
}

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.frontmatter.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const { title, description, ogImage } = post.frontmatter;
  const path = `/blog/${slug}`;
  const image = ogImage ?? OG_IMAGE_FALLBACK;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: 'Roberto Sanchez Portfolio',
      locale: 'es_ES',
      type: 'article',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post || post.frontmatter.draft) notFound();

  const { title, date, coverImage } = post.frontmatter;
  const shareUrl = `https://www.robertosfweb.es/blog/${slug}`;

  return (
    <>
      <PageHero meta={formatDate(date)} title={title} coverImage={coverImage} />

      <section className={styles.section}>
        <Container>
          <article className={styles.article}>
            <div className={styles.prose}>
              <MDXRemote source={post.content} components={mdxComponents} />
            </div>
            <div className={styles.share}>
              <span className={styles.shareLabel}>Compartir</span>
              <a
                className={styles.shareBtn}
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
              <a
                className={styles.shareBtn}
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(title)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Twitter
              </a>
              <a
                className={styles.shareBtn}
                href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(title)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </article>
        </Container>
      </section>
    </>
  );
}
