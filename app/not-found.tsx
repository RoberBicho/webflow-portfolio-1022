import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/layout/Container';
import styles from './not-found.module.css';

/** Página 404 del sistema 002 (← legacy/error404.html). */
export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="Error 404"
        title="Página no encontrada"
        subtitle="La página que buscas no existe o se ha movido. Volvamos a terreno conocido."
      />
      <section className={styles.section}>
        <Container>
          <Link href="/" className={styles.home}>
            ← Volver al inicio
          </Link>
        </Container>
      </section>
    </>
  );
}
