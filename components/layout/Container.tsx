import type { ElementType, ReactNode } from 'react';

/**
 * Contenedor centrado del sistema 002 (max-width `--content-max`, padding
 * `--gutter`). La clase `.container` vive en globals.css.
 */
export function Container({
  as: Tag = 'div',
  className,
  children,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  return <Tag className={['container', className].filter(Boolean).join(' ')}>{children}</Tag>;
}
