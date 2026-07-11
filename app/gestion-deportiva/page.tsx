import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { Picture } from '@/components/ui/Picture';
import type { ReactNode } from 'react';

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
      'El tiempo y el coste en el mundo del deporte son muy ajustados. Cada vez más. Un problema al que se enfrenta cada día. Por ello poseer una metodología, es clave para organizar los tiempos y costes. Esto ayuda a gestionar y minimizar los riesgos de los proyectos permitiendo además, desarrollar las habilidades del equipo.',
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
      'Las herramientas tecnológicas son un apoyo imprescindible para poder centrarse en las cosas que realmente aportan valor. Conocer y aplicar cuales son las necesarias en cada momento.',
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

function ServiceSection({ brown, title, paragraph, listName, items, img, shadow }: Section) {
  return (
    <section className={`sec${brown ? ' brown' : ''}`}>
      <div className="con">
        <div className="service-block">
          <div className="service-content-wrapper">
            <h1 className={`heading-service-content${brown ? ' heading-withe' : ''}`}>{title}</h1>
            <div className={`line${brown ? ' line-withe' : ''}`} />
            <div className="service-text-block">
              <p className={`paragraph-services${brown ? ' p-withe' : ''}`}>{paragraph}</p>
              {listName && (
                <div className={`list-name-service${brown ? ' list-white' : ''}`}>{listName}</div>
              )}
              {items && (
                <ul role="list">
                  {items.map((it) => (
                    <li key={it.text} className={it.className}>
                      {it.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
          <div className={`service-photo-wrapper${shadow ? ' shadow-withe' : ''}`}>
            <div className="service-photo-block">
              <Picture src={img} alt="" className="image-service" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function GestionDeportivaPage() {
  return (
    <>
      <div className="subpage-header blog-1">
        <Container>
          <h2 className="blog-main-title">Innovación en valor deportiva</h2>
          <div className="page-subtitle">
            Metodología de crecimiento de gestión deportiva. Customer Centric e innovación basada en
            valor para una buena gestión centrada en crecimiento, experimentación y validación.
          </div>
        </Container>
      </div>

      {SECTIONS.map((s) => (
        <ServiceSection key={s.title} {...s} />
      ))}

      <div className="sec-black">
        <div className="con dark w-container">
          <div className="divisory-line" />
        </div>
        <div className="lines-row">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className={`line-col dark _${n}`} style={{ width: '16.66%' }} />
          ))}
        </div>
      </div>

      <Link href="/blog" className="blog-icon">
        <h1 className="h1-blog">BLOG</h1>
      </Link>
    </>
  );
}
