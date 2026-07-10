import type { ElementType, ReactNode } from 'react';

/**
 * Contenedor centrado (max-width 940px / 728px en tablet). Reemplaza `.w-container`
 * de Webflow. Las clases viven en globals.css para paridad exacta con el original.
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
