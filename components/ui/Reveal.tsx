'use client';

import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Retardo escalonado en ms (para secuencias). */
  delay?: number;
};

/**
 * Revelado al scroll (sistema 002, research R4). Usa IntersectionObserver para
 * revelar una sola vez (opacidad + translate corto) y se auto-desconecta.
 *
 * Degrada con elegancia: el estado inicial oculto sólo se aplica cuando hay JS
 * (`html.js`) y sin `prefers-reduced-motion` (ver globals.css `.reveal`), de
 * modo que sin JS o con movimiento reducido el contenido está siempre visible.
 */
export function Reveal({ children, as, className, delay }: RevealProps) {
  const Tag: ElementType = as ?? 'div';
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'reveal--in' : ''} ${className ?? ''}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
