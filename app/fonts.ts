import { Montserrat, Source_Sans_3 } from 'next/font/google';

/**
 * Fuentes autoalojadas en build (sustituyen al WebFont loader por CDN del sitio
 * Webflow original — FR-005). Se exponen como variables CSS para usarlas desde
 * globals.css y los CSS Modules, preservando la tipografía actual.
 *
 * Webflow cargaba:
 *   - Montserrat: 100..900 (con itálicas)
 *   - Source Sans Pro: 200,300,400,600,700,900  → Source Sans 3 es su sucesor.
 */
export const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-montserrat',
});

export const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '600', '700', '900'],
  style: ['normal', 'italic'],
  variable: '--font-source-sans',
});
