'use client';

import { useId, useState, type ReactNode } from 'react';
import styles from './Tabs.module.css';

export type TabItem = {
  label: string;
  content: ReactNode;
  /** (Obsoleto) clase legacy del enlace; ignorada por el sistema 002. */
  linkClassName?: string;
};

type TabsProps = {
  tabs: TabItem[];
  /** (Obsoleto) clase legacy del menú; ignorada. */
  menuClassName?: string;
  className?: string;
  contentClassName?: string;
};

/**
 * Pestañas accesibles sin jQuery (sistema 002). Navegación por teclado con
 * flechas (patrón WAI-ARIA de tabs), foco visible y estilo por tokens.
 */
export function Tabs({ tabs, className, contentClassName }: TabsProps) {
  const [active, setActive] = useState(0);
  const baseId = useId();

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => (i + 1) % tabs.length);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => (i - 1 + tabs.length) % tabs.length);
    }
  };

  return (
    <div className={`${styles.tabs} ${className ?? ''}`}>
      <div className={styles.menu} role="tablist" onKeyDown={onKeyDown}>
        {tabs.map((t, i) => {
          const selected = i === active;
          return (
            <button
              key={t.label}
              type="button"
              role="tab"
              id={`${baseId}-tab-${i}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${i}`}
              tabIndex={selected ? 0 : -1}
              className={`${styles.link} ${selected ? styles.linkActive : ''}`}
              onClick={() => setActive(i)}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      <div className={`${styles.content} ${contentClassName ?? ''}`}>
        {tabs.map((t, i) => (
          <div
            key={t.label}
            role="tabpanel"
            id={`${baseId}-panel-${i}`}
            aria-labelledby={`${baseId}-tab-${i}`}
            hidden={i !== active}
            className={styles.pane}
          >
            {t.content}
          </div>
        ))}
      </div>
    </div>
  );
}
