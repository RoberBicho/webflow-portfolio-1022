'use client';

import { useEffect, useState } from 'react';
import styles from './ThemeToggle.module.css';

type Theme = 'light' | 'dark';

/**
 * Conmutador de tema (sistema 002, opcional — research R2). Persiste la elección
 * en `localStorage` (`theme`) y la aplica vía `data-theme` en `<html>`, ganando
 * sobre la preferencia del SO. El script anti-flash de `layout.tsx` aplica el
 * valor guardado antes del primer pintado.
 */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  // Al montar, resuelve el tema efectivo (data-theme forzado o preferencia SO).
  useEffect(() => {
    const forced = document.documentElement.getAttribute('data-theme') as Theme | null;
    if (forced === 'light' || forced === 'dark') {
      setTheme(forced);
    } else {
      setTheme(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    }
  }, []);

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* almacenamiento no disponible: se ignora */
    }
  };

  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggle}
      aria-label={isDark ? 'Activar tema claro' : 'Activar tema oscuro'}
      title={isDark ? 'Tema claro' : 'Tema oscuro'}
    >
      <span aria-hidden="true">{theme == null ? '' : isDark ? '☀' : '☾'}</span>
    </button>
  );
}
