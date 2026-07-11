import type { Metadata } from 'next';
import Script from 'next/script';
import { display, editorial, body, mono } from './fonts';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { CookieConsent } from '@/components/analytics/CookieConsent';
import './globals.css';
import './legacy-ui.css';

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
  // Favicon y apple-touch-icon se resuelven por convención de App Router
  // (app/icon.png y app/apple-icon.png), autoalojados (T015).
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${display.variable} ${editorial.variable} ${body.variable} ${mono.variable}`}
    >
      <head>
        {/*
          Google Consent Mode — estado por defecto DENEGADO antes de cargar GTM.
          Garantiza que ninguna cookie de analítica/publicidad se active hasta que
          el usuario acepte en `CookieConsent`, que emitirá el `consent update`.
        */}
        <Script id="consent-default" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('consent', 'default', {
              analytics_storage: 'denied',
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied'
            });
          `}
        </Script>
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
        {/* Consentimiento propio + carga condicionada de GTM (US4: T040/T041). */}
        <CookieConsent />
      </body>
    </html>
  );
}
