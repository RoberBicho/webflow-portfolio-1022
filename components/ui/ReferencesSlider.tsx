'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ReferenceCard, type Reference } from './ReferenceCard';
import styles from './ReferencesSlider.module.css';

const AUTOPLAY_MS = 3000;

/**
 * Carrusel accesible de referencias sin jQuery (reemplaza `.w-slider` de
 * Webflow). Autoavanza cada 3 s (como el original `data-delay="3000"`), se
 * pausa al pasar el cursor o enfocar, y respeta `prefers-reduced-motion`
 * (desactiva el autoplay). Navegable con flechas y puntos.
 */
export function ReferencesSlider({ references }: { references: Reference[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = references.length;

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);
  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  const reduceMotion = useRef(false);
  useEffect(() => {
    reduceMotion.current =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  useEffect(() => {
    if (paused || reduceMotion.current || count <= 1) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, count]);

  return (
    <div
      className={styles.testimonials}
      role="group"
      aria-roledescription="carrusel"
      aria-label="Referencias"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className={styles.mask} aria-live="polite">
        <ReferenceCard {...references[index]} />
      </div>

      <button
        type="button"
        className={`${styles.arrow} ${styles.arrowLeft}`}
        onClick={prev}
        aria-label="Anterior"
      >
        ‹
      </button>
      <button
        type="button"
        className={`${styles.arrow} ${styles.arrowRight}`}
        onClick={next}
        aria-label="Siguiente"
      >
        ›
      </button>

      <div className={styles.nav} role="tablist" aria-label="Seleccionar referencia">
        {references.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Referencia ${i + 1}`}
            className={`${styles.dot} ${i === index ? styles.dotActive : ''}`}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </div>
  );
}
