'use client';

import { useId, useState, type ReactNode } from 'react';

export type TabItem = {
  label: string;
  content: ReactNode;
  /** Clase legacy del enlace de pestaña (p. ej. `tab_link_experiences`, `tab`). */
  linkClassName?: string;
};

type TabsProps = {
  tabs: TabItem[];
  /** Clase legacy del contenedor del menú (p. ej. `tabs-menu`, `tabs-menu-2`). */
  menuClassName?: string;
  /** Clase legacy del contenedor raíz (p. ej. `tabs`). */
  className?: string;
  contentClassName?: string;
};

/**
 * Pestañas accesibles sin jQuery (reemplazan `.w-tabs` de Webflow). Emite las
 * clases legacy (`w-tab-menu`, `w-tab-link`, `w--current`, `w-tab-pane`,
 * `w--tab-active`) para conservar el estilo original. Navegación por teclado
 * con flechas (patrón WAI-ARIA de tabs).
 */
export function Tabs({ tabs, menuClassName, className, contentClassName }: TabsProps) {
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
    <div className={className}>
      <div className={`w-tab-menu ${menuClassName ?? ''}`} role="tablist" onKeyDown={onKeyDown}>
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
              className={`${t.linkClassName ?? ''} w-inline-block w-tab-link ${selected ? 'w--current' : ''}`}
              onClick={() => setActive(i)}
            >
              <div>{t.label}</div>
            </button>
          );
        })}
      </div>
      <div className={`w-tab-content ${contentClassName ?? ''}`}>
        {tabs.map((t, i) => (
          <div
            key={t.label}
            role="tabpanel"
            id={`${baseId}-panel-${i}`}
            aria-labelledby={`${baseId}-tab-${i}`}
            hidden={i !== active}
            className={`w-tab-pane ${i === active ? 'w--tab-active' : ''}`}
          >
            {t.content}
          </div>
        ))}
      </div>
    </div>
  );
}
