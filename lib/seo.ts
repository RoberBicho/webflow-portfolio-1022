import type { Metadata } from 'next';

/**
 * Helper de metadata por página (contracts/page-metadata.md, T026).
 *
 * Garantiza que cada ruta emita `<title>`, `description`, canonical y las
 * etiquetas OpenGraph/Twitter equivalentes al legacy, sin depender de las
 * reglas de fusión de metadata entre segmentos de Next (que sobrescriben el
 * objeto `openGraph`/`twitter` completo). La imagen OG es autoalojada.
 */

const OG_IMAGE = '/assets/img/og-default.jpg';
const SITE_NAME = 'Roberto Sanchez Portfolio';
const TITLE_SUFFIX = 'Roberto Sanchez';

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  /** Título corto de la página (la plantilla añade "| Roberto Sanchez"). */
  title: string;
  description: string;
  /** Ruta absoluta desde la raíz, p.ej. '/trayectoria'. */
  path: string;
  /** Si true, el título no recibe el sufijo de la plantilla (home, 404). */
  absoluteTitle?: boolean;
}): Metadata {
  const socialTitle = absoluteTitle ? title : `${title} | ${TITLE_SUFFIX}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: 'es_ES',
      type: 'website',
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [OG_IMAGE],
    },
  };
}
