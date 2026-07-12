'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './StatFigure.module.css';

type StatFigureProps = {
  /** Valor final numérico. */
  value: number;
  suffix?: string;
  label: string;
  /** Duración del conteo en ms. */
  duration?: number;
};

/**
 * Cifra con conteo único al entrar en viewport (sistema 002, research R4).
 * Anima de 0 al valor con `requestAnimationFrame` una sola vez. Con
 * `prefers-reduced-motion: reduce` (o sin JS/IO) muestra el valor final estático.
 */
export function StatFigure({ value, suffix = '', label, duration = 1100 }: StatFigureProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') {
      setDisplay(value);
      return;
    }

    // Empieza en 0 sólo si vamos a animar.
    setDisplay(0);

    const run = () => {
      if (started.current) return;
      started.current = true;
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        // easeOutCubic
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplay(Math.round(eased * value));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value, duration]);

  return (
    <span className={styles.figure}>
      <span className={styles.value} ref={ref}>
        {display}
        {suffix && <span className={styles.suffix}>{suffix}</span>}
      </span>
      <span className={styles.label}>{label}</span>
    </span>
  );
}
