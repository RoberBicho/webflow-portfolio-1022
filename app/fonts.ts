import { Archivo, Fraunces, Source_Sans_3, IBM_Plex_Mono } from 'next/font/google';

/**
 * Sistema tipográfico del rediseño 002 — cuatro roles, todos autoalojados en
 * build vía `next/font` (sin CDN de fuentes en runtime — FR-015, research R1).
 * Cada familia se expone como variable CSS y se consume desde `globals.css`
 * (`--font-display`, `--font-editorial`, `--font-body`, `--font-mono`).
 *
 * Sólo se cargan los pesos realmente usados para minimizar peso (SC-005).
 */

/**
 * Cada familia expone una variable con su nombre propio (`--font-archivo`…);
 * `globals.css` las mapea a los tokens de rol (`--font-display`…) añadiendo la
 * pila de reserva del sistema. Evita autorreferencias en los tokens de rol.
 */

/** Display (titulares): grotesca de peso alto y tracking negativo. */
export const display = Archivo({
  subsets: ['latin'],
  display: 'swap',
  weight: ['600', '700', '800'],
  variable: '--font-archivo',
});

/** Editorial (citas, cifras, frases destacadas): serif moderna con itálica. */
export const editorial = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
});

/** Cuerpo (~65ch): humanista legible. Se reutiliza de la migración 001. */
export const body = Source_Sans_3({
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-source',
});

/** Utilidad (etiquetas, versalitas, metadatos): monospace. */
export const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500'],
  variable: '--font-plex-mono',
});
