import type { Metadata } from 'next';
import Script from 'next/script';
import { display, editorial, body, mono } from './fonts';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { CookieConsent } from '@/components/analytics/CookieConsent';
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
    'Roberto Sánchez, Sport Business Consultant y Project Manager. Ex jugador profesional de balonmano (Liga ASOBAL) que hoy profesionaliza entidades deportivas uniendo estrategia, tecnología y automatización.',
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
          Anti-flash: marca `html.js` (arma los revelados de scroll sólo con JS,
          research R4) y aplica el tema guardado en localStorage antes del primer
          pintado para evitar parpadeo (US4, T042). Debe ir lo más arriba posible.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light'){d.setAttribute('data-theme',t);}}catch(e){}})();`,
          }}
        />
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
