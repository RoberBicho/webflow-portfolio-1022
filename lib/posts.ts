import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

/**
 * Colección de artículos del blog en MDX (T032).
 *
 * Cada `content/blog/{slug}.mdx` es un BlogPost: frontmatter validado contra
 * `contracts/blog-frontmatter.schema.md` + cuerpo MDX. La lectura ocurre en
 * build (Server Components / generateStaticParams), compatible con
 * `output: 'export'`. Si un artículo incumple el esquema, el build falla.
 */

export const BLOG_CATEGORIES = ['deportivo', 'marketing'] as const;
export type Category = (typeof BLOG_CATEGORIES)[number];

export interface PostFrontmatter {
  title: string;
  description: string;
  date: string;
  category: Category;
  slug: string;
  coverImage?: string;
  ogImage?: string;
  draft: boolean;
}

export interface Post {
  frontmatter: PostFrontmatter;
  /** Cuerpo MDX en crudo (sin frontmatter). */
  content: string;
}

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog');

/** Valida y normaliza el frontmatter de un fichero, lanzando si es inválido. */
function parseFrontmatter(data: Record<string, unknown>, fileSlug: string): PostFrontmatter {
  const where = `content/blog/${fileSlug}.mdx`;
  const req = (field: string): string => {
    const value = data[field];
    if (typeof value !== 'string' || value.trim() === '') {
      throw new Error(`[posts] ${where}: falta el campo requerido "${field}" o está vacío.`);
    }
    return value;
  };

  const title = req('title');
  const description = req('description');

  const category = data.category;
  if (typeof category !== 'string' || !BLOG_CATEGORIES.includes(category as Category)) {
    throw new Error(
      `[posts] ${where}: "category" debe ser uno de ${BLOG_CATEGORIES.join(' | ')} (recibido: ${String(category)}).`
    );
  }

  // `date` puede llegar como string o Date (YAML autoconvierte YYYY-MM-DD).
  const rawDate = data.date;
  const date = rawDate instanceof Date ? rawDate : new Date(String(rawDate));
  if (!rawDate || Number.isNaN(date.getTime())) {
    throw new Error(`[posts] ${where}: "date" ausente o no parseable como fecha ISO.`);
  }

  const slug = typeof data.slug === 'string' && data.slug.trim() !== '' ? data.slug : fileSlug;

  for (const imgField of ['coverImage', 'ogImage'] as const) {
    const value = data[imgField];
    if (value !== undefined && (typeof value !== 'string' || !value.startsWith('/assets/'))) {
      throw new Error(
        `[posts] ${where}: "${imgField}" debe ser una ruta autoalojada que empiece por /assets/.`
      );
    }
  }

  return {
    title,
    description,
    date: date.toISOString().slice(0, 10),
    category: category as Category,
    slug,
    coverImage: data.coverImage as string | undefined,
    ogImage: (data.ogImage as string | undefined) ?? (data.coverImage as string | undefined),
    draft: data.draft === true,
  };
}

/** Lee y parsea todos los .mdx del directorio de blog. */
function readAllPosts(): Post[] {
  const files = readdirSync(BLOG_DIR).filter((f) => f.endsWith('.mdx'));
  const posts = files.map((file) => {
    const fileSlug = file.replace(/\.mdx$/, '');
    const raw = readFileSync(path.join(BLOG_DIR, file), 'utf8');
    const { data, content } = matter(raw);
    return { frontmatter: parseFrontmatter(data, fileSlug), content };
  });

  // Slug único en toda la colección.
  const seen = new Set<string>();
  for (const { frontmatter } of posts) {
    if (seen.has(frontmatter.slug)) {
      throw new Error(`[posts] slug duplicado: "${frontmatter.slug}".`);
    }
    seen.add(frontmatter.slug);
  }

  return posts;
}

/** Todos los artículos publicados, ordenados por fecha descendente. */
export function getAllPosts(): Post[] {
  return readAllPosts()
    .filter((p) => !p.frontmatter.draft)
    .sort((a, b) => b.frontmatter.date.localeCompare(a.frontmatter.date));
}

/** Artículos publicados de una categoría (índices /blog y /marketing). */
export function getPostsByCategory(category: Category): Post[] {
  return getAllPosts().filter((p) => p.frontmatter.category === category);
}

/** Artículo por slug (para blog/[slug]). Incluye borradores para evitar 404 en dev. */
export function getPostBySlug(slug: string): Post | undefined {
  return readAllPosts().find((p) => p.frontmatter.slug === slug);
}
