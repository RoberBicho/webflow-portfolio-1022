'use client';

import { useEffect, useState } from 'react';
import { GoogleTagManager } from '@next/third-parties/google';
import styles from './CookieConsent.module.css';

/** Contenedor GTM del sitio (mismo ID que el Webflow original). */
const GTM_ID = 'GTM-5BSMRQG';
/** Clave de persistencia de la decisión del usuario. */
const STORAGE_KEY = 'rsfweb-cookie-consent';

type Decision = 'granted' | 'denied';
type ConsentState = Decision | 'unset';

/** Categorías de Google Consent Mode gobernadas por la decisión del usuario. */
function consentPayload(value: Decision) {
  return {
    analytics_storage: value,
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
  };
}

/**
 * Consentimiento de cookies propio (reemplaza Finsweet cookie-consent) integrado
 * con Google Consent Mode. Por defecto todo queda denegado (definido en el script
 * `consent-default` de `app/layout.tsx`); GTM solo se carga tras la aceptación y,
 * al decidir, se emite un `consent update` para gobernar la analítica en caliente.
 */
export function CookieConsent() {
  const [consent, setConsent] = useState<ConsentState>('unset');

  // Recuperar la decisión previa (evitamos leer localStorage en el render inicial
  // para no romper la hidratación: el banner aparece tras el primer efecto).
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'granted' || stored === 'denied') {
      setConsent(stored);
    }
  }, []);

  const decide = (value: Decision) => {
    localStorage.setItem(STORAGE_KEY, value);
    setConsent(value);
    window.gtag?.('consent', 'update', consentPayload(value));
  };

  return (
    <>
      {consent === 'granted' && <GoogleTagManager gtmId={GTM_ID} />}

      {consent === 'unset' && (
        <div
          className={styles.banner}
          role="dialog"
          aria-live="polite"
          aria-label="Aviso de cookies"
        >
          <p className={styles.text}>
            Usamos cookies propias y de terceros para analizar el uso del sitio. Puedes aceptarlas o
            rechazarlas; sin tu consentimiento no se activa la analítica.
          </p>
          <div className={styles.actions}>
            <button type="button" className={styles.reject} onClick={() => decide('denied')}>
              Rechazar
            </button>
            <button type="button" className={styles.accept} onClick={() => decide('granted')}>
              Aceptar
            </button>
          </div>
        </div>
      )}
    </>
  );
}
