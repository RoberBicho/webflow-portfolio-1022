'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import styles from './Nav.module.css';

const TYPEFORM_URL = 'https://form.typeform.com/to/F6NDrINa?typeform-medium=embed-snippet';

/** Enlaces del menú (rutas limpias nuevas). Orden y textos según el sitio actual. */
const LINKS = [
  { href: '/', label: 'Portfolio' },
  { href: '/trayectoria', label: 'Trayectoria' },
  { href: '/gestion-deportiva', label: 'Gestión Deportiva' },
  { href: '/marketing', label: 'marketing' },
  { href: '/libros-recomendados', label: 'libros' },
  { href: '/proyectos', label: 'Proyectos' },
];

/**
 * Barra de navegación responsive sin jQuery (reemplaza `.navbar .w-nav` de Webflow).
 * Menú hamburguesa accesible: toggle con botón (aria-expanded), cierre con Escape
 * y al navegar. Colapsa por debajo de 991px (collapse "medium" del original).
 */
export function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Cerrar el menú al cambiar de ruta.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Cerrar con Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={styles.navbar} role="banner">
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="Roberto Sánchez — inicio">
          <span className={styles.brandName}>Roberto Sánchez</span>
          <span className={styles.brandTag}>del parqué a la dirección</span>
        </Link>

        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={styles.toggleBar} aria-hidden="true" />
          <span className={styles.toggleBar} aria-hidden="true" />
          <span className={styles.toggleBar} aria-hidden="true" />
        </button>

        <nav
          id="primary-nav"
          role="navigation"
          aria-label="Menú principal"
          className={`${styles.menu} ${open ? styles.menuOpen : ''}`}
        >
          {LINKS.map((link) => {
            const current = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={styles.link}
                aria-current={current ? 'page' : undefined}
              >
                {link.label}
              </Link>
            );
          })}
          <a href={TYPEFORM_URL} className={styles.cta} target="_blank" rel="noopener noreferrer">
            ¿Hablamos?
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
