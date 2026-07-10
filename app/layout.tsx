import type { Metadata } from 'next';
import { montserrat, sourceSans } from './fonts';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import './globals.css';

/**
 * Metadata base del sitio (contracts/page-metadata.md). Cada página añade su
 * propio `metadata`/`generateMetadata` que hereda y sobrescribe estos defaults.
 */
export const metadata: Metadata = {
  metadataBase: new URL('https://www.robertosfweb.es'),
  title: {
    default: 'Roberto Sanchez Portfolio',
    template: '%s | Roberto Sanchez',
  },
  description:
    'This is Roberto Sánchez. Desarrollador de negocio y ex-jugador de balonmano. Libros recomendados, entradas de blog deportivo y marketing.',
  verification: {
    google: 'w5iYOjErHK4OFM0bOg2_VoStnfdWFWZ38bYaQCLs_Ac',
  },
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    siteName: 'Roberto Sanchez Portfolio',
    images: ['/assets/img/og-default.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/assets/img/og-default.jpg'],
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-icon.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${montserrat.variable} ${sourceSans.variable}`}>
      <body>
        {/* Slot GTM — se integra en US4 (T040) vía @next/third-parties */}
        <Nav />
        <main>{children}</main>
        <Footer />
        {/* Slot CookieConsent — se integra en US4 (T041) */}
      </body>
    </html>
  );
}
