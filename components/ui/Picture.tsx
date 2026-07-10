import type { ImgHTMLAttributes } from 'react';

type PictureProps = {
  /** Ruta al original autoalojado, p. ej. `/assets/img/home-deporte.png`. */
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  /** Carga prioritaria (hero): desactiva lazy y usa `fetchPriority=high`. */
  priority?: boolean;
  sizes?: string;
} & Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt' | 'width' | 'height'>;

/**
 * Imagen autoalojada con optimización WebP/AVIF y fallback al original (T014).
 *
 * Sustituye a `next/image` para el export estático: emite un `<picture>` con
 * las fuentes AVIF y WebP generadas por `scripts/optimize-images.mjs` y el
 * PNG/JPG original como `<img>` de respaldo. Los SVG se sirven tal cual.
 *
 * `width`/`height` explícitos reservan espacio (evitan CLS); por defecto la
 * imagen carga en `lazy` salvo que se marque `priority`.
 */
export function Picture({
  src,
  alt,
  width,
  height,
  className,
  priority = false,
  sizes,
  ...imgProps
}: PictureProps) {
  const dot = src.lastIndexOf('.');
  const ext = dot >= 0 ? src.slice(dot + 1).toLowerCase() : '';
  const base = dot >= 0 ? src.slice(0, dot) : src;
  const isRaster = ext === 'png' || ext === 'jpg' || ext === 'jpeg';

  const img = (
    // Uso deliberado de <img> dentro de <picture>: next/image no soporta
    // <picture> con fallback en export estático (unoptimized). Ver T014.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      sizes={sizes}
      {...imgProps}
    />
  );

  if (!isRaster) return img;

  return (
    <picture>
      <source srcSet={`${base}.avif`} type="image/avif" sizes={sizes} />
      <source srcSet={`${base}.webp`} type="image/webp" sizes={sizes} />
      {img}
    </picture>
  );
}
