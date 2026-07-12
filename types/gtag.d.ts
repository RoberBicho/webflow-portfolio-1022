/** Tipos del stub de Google Consent Mode inyectado en `app/layout.tsx`. */
export {};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}
