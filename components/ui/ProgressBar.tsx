'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './ProgressBar.module.css';

type ProgressBarProps = {
  /** Etiqueta encima de la barra (p. ej. "Comunicador"). */
  label: string;
  /** Anchura del relleno en % (0–100). */
  width: number;
  /** Texto mostrado dentro de la barra; por defecto `{width}%`. */
  display?: string;
};

/**
 * Barra de progreso animada sin jQuery. El relleno crece de 0 a `width` la
 * primera vez que entra en viewport (IntersectionObserver). Con
 * `prefers-reduced-motion` la transición es instantánea (ver globals.css).
 */
export function ProgressBar({ label, width, display }: ProgressBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div>
      <div className="long-feature-title">{label}</div>
      <div
        ref={ref}
        className={styles.track}
        role="progressbar"
        aria-valuenow={width}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <div className={styles.fill} style={{ width: shown ? `${width}%` : 0 }}>
          <div className={styles.text}>{display ?? `${width}%`}</div>
        </div>
      </div>
    </div>
  );
}
