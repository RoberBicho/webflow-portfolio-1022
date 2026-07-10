import type { ReactNode } from 'react';

/** Fila flex con gutters de 10px. Reemplaza `.w-row` de Webflow. */
export function Row({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={['row', className].filter(Boolean).join(' ')}>{children}</div>;
}
