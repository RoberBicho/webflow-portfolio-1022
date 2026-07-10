import type { ReactNode } from 'react';

/**
 * Columna de la grid de 12. `span` = número de columnas (1–12). Reemplaza
 * `.w-col-N` de Webflow; apila a 100% por debajo de 767px (ver globals.css).
 */
export function Col({
  span = 12,
  className,
  children,
}: {
  span?: number;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={['col', `col-${span}`, className].filter(Boolean).join(' ')}>{children}</div>
  );
}
