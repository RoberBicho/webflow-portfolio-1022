import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/ui/PageHero';
import { Picture } from '@/components/ui/Picture';
import type { ReactNode } from 'react';
import styles from './gestion.module.css';

export const metadata: Metadata = pageMetadata({
  title: 'Metodología deportiva',
  description:
    'Metodología customer-centric de gestión empresarial aplicada al deporte.',
  path: '/gestion-deportiva',
});

type Item = { text: string; className: string };
type Section = {
  brown?: boolean;
  title: string;
  paragraph: ReactNode;
  listName?: string;
  items?: Item[];
  img: string;
  shadow?: boolean;
};

const SECTIONS: Section[] = [
  {
    title: 'Metodología',
    paragraph:
      'El tiempo y el coste en el mundo del deporte son muy ajustados. Cada vez más. Un problema al que se enfrenta cada día. Por ello poseer una metodología, es clave para organizar los tiempos y costes. Esto ayuda a gestionar y minimizar los riesgos de los proyectos permitiendo además, desarrollar las habilidades del equipo. Una metodología que he puesto en práctica, por ejemplo, en la coordinación integral del Galicia Sportech Congress.',
    listName: 'Metodologías:',
    items: [
      { text: 'De Ideación', className: 'list-item' },
      { text: 'De experimentación', className: 'list-item-2' },
      { text: 'De crecimiento sostenible', className: 'list-item-3' },
      { text: 'De priorización', className: 'list-item-4' },
      { text: 'De desarrollo de tareas', className: 'list-item-5' },
    ],
    img: '/assets/img/gd-metodologia.png',
  },
  {
    brown: true,
    title: 'Comunidad y marca',
    paragraph:
      'Usuarios cada vez mas exigentes con fuertes demandas sociales. Una realidad que exige a los proyectos crear o fortalecer una comunidad alrededor de la marca.',
    listName: 'Creación de comunidad en base a:',
    items: [
      { text: 'Feedback continuo', className: 'list-item-withe' },
      { text: 'Valores', className: 'list-item-withe' },
      { text: 'Cultura', className: 'list-item-withe' },
      { text: 'Filosofía', className: 'list-item-withe' },
      { text: 'Todo el mundo participa', className: 'list-item-withe' },
    ],
    img: '/assets/img/gd-personas-parque.jpg',
    shadow: true,
  },
  {
    title: 'Tecnología',
    paragraph:
      'Las herramientas tecnológicas son un apoyo imprescindible para poder centrarse en las cosas que realmente aportan valor. Conocer y aplicar cuales son las necesarias en cada momento. Un ejemplo real es el liderazgo de GS360play, plataforma de streaming al servicio de entidades deportivas.',
    img: '/assets/img/gd-herramientas-tecnologicas.jpg',
  },
  {
    brown: true,
    title: 'Marketing',
    paragraph:
      'Estrategias de marketing basadas en la creación y generación de valor para todos los tipos de público.',
    listName: 'Basado en:',
    items: [
      { text: 'Creación de contenido de valor', className: 'list-item-withe' },
      { text: 'RRSS', className: 'list-item-white' },
      { text: 'Web', className: 'list-item-withe' },
    ],
    img: '/assets/img/gd-marketing-digital.png',
  },
  {
    title: 'Equipos',
    paragraph: (
      <>
        Trabajo de equipo en la gestión de las tareas para la consecución de los objetivos
        propuestos manteniendo el foco en las tareas que aportan valor y poseer un equipo altamente
        productivo.
        <br />
        <br />
        Metodologías ágiles.
      </>
    ),
    img: '/assets/img/gd-1-25.jpg',
  },
];

function ServiceSection({ brown, title, paragraph, listName, items, img }: Section) {
  return (
    <section className={`${styles.sec} ${brown ? styles.deep : ''}`}>
      <div className={styles.block}>
        <div className={styles.content}>
          <h2 className={styles.title}>{title}</h2>
          <div className={styles.line} />
          <p className={styles.paragraph}>{paragraph}</p>
          {listName && <div className={styles.listName}>{listName}</div>}
          {items && (
            <ul className={styles.list} role="list">
              {items.map((it) => (
                <li key={it.text}>{it.text}</li>
              ))}
            </ul>
          )}
        </div>
        <div className={styles.media}>
          <Picture src={img} alt="" className={styles.image} />
        </div>
      </div>
    </section>
  );
}

export default function GestionDeportivaPage() {
  return (
    <>
      <PageHero
        eyebrow="Gestión deportiva"
        title="Innovación en valor deportiva"
        subtitle="Metodología de crecimiento de gestión deportiva. Customer-centric e innovación basada en valor para una buena gestión centrada en crecimiento, experimentación y validación."
      />

      {SECTIONS.map((s) => (
        <ServiceSection key={s.title} {...s} />
      ))}

      <Link href="/blog" className={styles.blogCta} aria-label="Ir al blog">
        <h2>BLOG</h2>
      </Link>
    </>
  );
}
