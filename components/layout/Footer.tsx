import Link from 'next/link';
import styles from './Footer.module.css';

const SOCIAL = [
  { href: 'https://www.facebook.com/roberto.b.sanchez.5', label: 'Facebook', text: 'f' },
  { href: 'https://twitter.com/bichi_bm', label: 'Twitter', text: 't' },
  {
    href: 'https://www.linkedin.com/in/roberto-sanchez-figueroa/',
    label: 'LinkedIn',
    text: 'in',
  },
];

/** Pie de página (reemplaza `.simple-footer` de Webflow). Valores portados de legacy. */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.row}>
          <div className={styles.logoCol}>
            <div className={styles.logo}>Roberto Sánchez</div>
          </div>
          <div className={styles.menuCol}>
            <Link href="/" className={styles.link}>
              portfolio
            </Link>
            <Link href="/blog" className={styles.link}>
              deporte
            </Link>
            <Link href="/libros-recomendados" className={styles.link}>
              libros
            </Link>
            <Link href="/proyectos" className={styles.link}>
              proyectos
            </Link>
          </div>
          <div className={styles.socialCol}>
            {SOCIAL.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialIcon}
                aria-label={s.label}
              >
                <span aria-hidden="true">{s.text}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.bottom}>
        <div className="container">
          <p className={styles.bottomText}>
            <strong>Copyright © Roberto Sánchez</strong>
          </p>
          <p className={`${styles.bottomText} ${styles.bottomRight}`}>
            Template design by Roberto Sánchez
          </p>
          <div className={styles.clear} />
        </div>
      </div>
    </footer>
  );
}
