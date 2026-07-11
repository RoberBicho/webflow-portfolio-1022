import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { Picture } from '@/components/ui/Picture';
import { Tabs, type TabItem } from '@/components/ui/Tabs';
import { PageHero } from '@/components/ui/PageHero';
import styles from './libros.module.css';

export const metadata: Metadata = pageMetadata({
  title: 'Libros recomendados',
  description:
    'Lecturas recomendadas de crecimiento personal, coaching, negocio y deporte.',
  path: '/libros-recomendados',
});

type Book = { img: string; text: string };

const PERSONAL: Book[] = [
  {
    img: '/assets/img/libro-pnl-para-dummies.png',
    text: 'Si quieres conocer la PNL y como aplicarla a nivel "usuario", este es el libro.',
  },
  {
    img: '/assets/img/libro-la-sorprendente-verdad.png',
    text: 'Lejos de lo que por norma general creemos que nos motiva, este libro nos ayuda a profundizar en aspectos sobre la motivación individual.',
  },
  {
    img: '/assets/img/libro-coaching-para-dummies.png',
    text: 'Si quieres conocer el coaching y como aplicarlo a nivel "usuario", este es el libro.',
  },
  {
    img: '/assets/img/libro-ama-tu-caos.png',
    text: 'Sin duda un libro que nadie debería dejar de leer. Una historia conmovedora y llena de sentimientos.',
  },
];

const NEGOCIO: Book[] = [
  {
    img: '/assets/img/libro-portada-3.png',
    text: 'Un gran libro que te enseña la metodología detrás de las buenas historias y como emplearla para crear una imagen de marca fuerte.',
  },
  {
    img: '/assets/img/libro-spin-selling.png',
    text: 'El manual imprescindible para desarrollar una venta.',
  },
  {
    img: '/assets/img/libro-portada-1.png',
    text: 'Un ejemplo de management 3.0. Mantener una empresa feliz, sana y motivada.',
  },
  {
    img: '/assets/img/libro-lean-startup.png',
    text: 'Una de las mejores metodologías para llevar adelante nuevas ideas de negocio.',
  },
  {
    img: '/assets/img/libro-generacion-modelos-negocio.png',
    text: 'Para desarrollar una idea de negocio es importante tener en cuenta muchos aspectos como encaje producto/mercado etc. Este es el libro que te ayudará a poner en orden tus ideas de negocio.',
  },
  {
    img: '/assets/img/libro-manual-del-emprendedor.png',
    text: 'Tips y experencias para una visión de creación.',
  },
  {
    img: '/assets/img/libro-arte-de-presentar.png',
    text: 'Tips y ejemplos de como comunicar tus ideas sin aburrir y llegando a la personas.',
  },
];

const AGILE: Book[] = [
  {
    img: '/assets/img/libro-portada-6.png',
    text: 'Más allá de la metodología scrum. Procedimientos puramente prácticos.',
  },
  { img: '/assets/img/libro-portada-5.png', text: 'Manual oficial del framework SCRUM.' },
  {
    img: '/assets/img/libro-portada-4.png',
    text: 'Las bases fundamentales más allá de la guía SCRUM.',
  },
];

function BookGrid({ books }: { books: Book[] }) {
  return (
    <div className={styles.grid}>
      {books.map((b) => (
        <div className={styles.book} key={b.img}>
          <Picture src={b.img} alt="" width={130} height={190} className={styles.cover} />
          <p className={styles.text}>{b.text}</p>
        </div>
      ))}
    </div>
  );
}

const TABS: TabItem[] = [
  {
    label: 'Crecimiento personal',
    content: (
      <>
        <p className={styles.tabIntro}>
          Estás en la categoría de lecturas de crecimiento personal.
        </p>
        <BookGrid books={PERSONAL} />
      </>
    ),
  },
  {
    label: 'Negocio',
    content: (
      <>
        <p className={styles.tabIntro}>
          Estás en la categoría de lecturas sobre desarrollo de negocio.
        </p>
        <BookGrid books={NEGOCIO} />
      </>
    ),
  },
  {
    label: 'Metodologías ágiles',
    content: (
      <>
        <p className={styles.tabIntro}>
          Estás en la categoría de lecturas sobre metodologías ágiles: aquellas que rompen con la
          organización tradicional de flujos de trabajo, ayudando a las empresas a que sean más
          rápidos, eficientes y productivos.
        </p>
        <BookGrid books={AGILE} />
      </>
    ),
  },
  {
    label: 'Programación',
    content: (
      <p className={styles.tabIntro}>
        Estás en la categoría de lecturas sobre programación informática. Principalmente dirigidas
        al desarrollo web.
      </p>
    ),
  },
];

export default function LibrosRecomendadosPage() {
  return (
    <>
      <PageHero
        eyebrow="Libros recomendados"
        title="Lecturas recomendadas"
        subtitle="Algunas de las lecturas que más me han llamado la atención, con el objetivo de que os puedan ilustrar de alguna manera. Encontraréis libros de todo tipo."
      />
      <section className={styles.section}>
        <Container>
          <Tabs tabs={TABS} />
        </Container>
      </section>
    </>
  );
}
