import type { ReactNode } from 'react';
import styles from './PageHero.module.css';

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  subtitle?: ReactNode;
  /** Metadato superior (p. ej. fecha de artículo). */
  meta?: string;
  /** Imagen de portada de fondo (artículos de blog). */
  coverImage?: string;
  as?: 'h1' | 'h2';
  /** Contenido adicional bajo el subtítulo (p. ej. un CTA). */
  children?: ReactNode;
};

/**
 * Cabecera de subpágina del sistema 002: bloque de petróleo con eyebrow, título
 * y subtítulo. Reemplaza `.subpage-header`, `.image-section`, `.image-hero` y
 * `.blog-post-header` del legacy. Si recibe `coverImage`, la usa de fondo bajo
 * un velo de petróleo que garantiza el contraste del texto.
 */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  meta,
  coverImage,
  as: Tag = 'h1',
  children,
}: PageHeroProps) {
  return (
    <header className={`${styles.hero} ${coverImage ? styles.hasCover : ''}`}>
      {coverImage && (
        <div
          className={styles.cover}
          style={{ backgroundImage: `url('${coverImage}')` }}
          aria-hidden="true"
        />
      )}
      <div className={styles.veil} aria-hidden="true" />
      <div className={styles.inner}>
        {meta && <p className={styles.meta}>{meta}</p>}
        {eyebrow && <p className={`eyebrow ${styles.eyebrow}`}>{eyebrow}</p>}
        <Tag className={styles.title}>{title}</Tag>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        {children}
      </div>
    </header>
  );
}
