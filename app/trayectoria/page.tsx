import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/ui/PageHero';
import { Tabs, type TabItem } from '@/components/ui/Tabs';
import { Fragment } from 'react';
import styles from './trayectoria.module.css';

export const metadata: Metadata = pageMetadata({
  title: 'Trayectoria',
  description:
    'Trayectoria profesional y carta de presentación de Roberto Sánchez, con descarga de CV.',
  path: '/trayectoria',
});

const CV_URL = 'https://drive.google.com/drive/u/0/folders/1fmZWZ2kgVw1dzMeFXeCntI8Vqa-Jw06r';

type TLItem = {
  date: string;
  title: string;
  lines: string[];
  location?: string;
  start?: boolean;
};

const EXPERIENCIAS: TLItem[] = [
  {
    date: 'Feb. 2025 - Actualidad',
    title: 'Project Manager & Sport Business Consultant',
    // Funciones provisionales (se refinarán con un nuevo informe — spec 003 FR-006).
    lines: [
      'Dirección de producto y automatizaciones para el deporte',
      'Diseño y coordinación de proyectos para entidades deportivas',
      'Coordinación del Galicia Sportech Congress',
    ],
    location: 'HubIN - Vigo (híbrido)',
    start: true,
  },
  {
    date: 'Marzo 2022 - 2025',
    title: 'Gestión de operaciones, postventa y experiencia de cliente · Retail phygital',
    lines: [
      'Puesta en marcha de la estrategia de segunda vida de Decathlon España',
      'Informatización de la tienda y flujos de trabajo automatizados',
      'Servicio postventa y experiencia de cliente (P&L de circularidad)',
      'Referente en segunda vida: 3ª tienda de España en Segunda Vida facturando menos que las de arriba y top 5 en recompra de segunda mano',
    ],
    location: 'Decathlon - Vigo',
  },
  {
    date: 'Marzo 2021 - Feb. 2022',
    title: 'SDR - Marketing manager',
    lines: [
      'Desarrollo web WordPress',
      'SEO',
      'Creación de contenido',
      'RRSS',
      'Ventas',
      'Email marketing',
    ],
    location: 'Ntente - Nigrán',
  },
  {
    date: 'Octubre 2020 a Nov 2020',
    title: 'Comercial puerta fría',
    lines: ['Cierre de ventas'],
    location: 'Naviser - Vigo',
  },
  {
    date: 'Septiembre 2020 a Oct 2020',
    title: 'Software development',
    lines: ['Desarrollo de software Delphi'],
    location: 'CAI Sistemas - Vigo',
  },
  {
    date: 'Enero 2020 a Julio 2020',
    title: 'Business & Software development',
    lines: [
      'Investigación de mercado',
      'Entrevistas de problema',
      'Validación de negocio',
      'Desarrollo FrontEnd (Angular8+)',
      'Desarrollo BackEnd (Java)',
    ],
    location: 'GBTEC - Vigo',
  },
  {
    date: 'Agosto 2019 a Julio 2020',
    title: 'JUGADOR PROFESIONAL DE BALONMANO/ MÁSTER UVIGO',
    lines: ['Jugador en Acanor Novás', 'Máster Uvigo'],
    location: 'Vigo',
  },
  {
    date: 'Agosto 2012 a Julio 2018',
    title: 'JUGADOR PROFESIONAL DE BALONMANO/ ESTUDIANTE',
    lines: ['Jugador en BM. Villa de Aranda', 'Grado ADE - Uvigo'],
    location: 'Vigo',
  },
];

const ESTUDIOS: TLItem[] = [
  {
    date: 'Octubre 2021 - Junio 2022',
    title: 'Máster Gestión empresarial del deporte',
    lines: [
      'Modelos de competición',
      'Balance competitivo',
      'Derecho deportivo',
      'Contabilidad aplicada al deporte',
      '...',
    ],
    start: true,
  },
  {
    date: 'Enero 2021',
    title: 'Growth Hacking',
    lines: [
      'Metodología',
      'Copywriting',
      'SEO',
      'Herramientas',
      'Email marketing',
      'Embudo de ventas',
    ],
  },
  {
    date: 'Junio 2020 - Actualidad',
    title: 'OTRAS FORMACIONES',
    lines: [
      'Desarrollo web',
      'Dirección de proyectos tecnológicos',
      'Metodologías ágiles',
      'Facilitación digital',
    ],
  },
  {
    date: 'Sept 2019 a Junio 2020',
    title: 'POSTGRADO UVIGO',
    lines: [
      'Generación de modelos de negocio',
      'Lean Startup',
      'Programación web',
      'Comercialización',
    ],
  },
  {
    date: 'Septiembre 2010 a 2018',
    title: 'GRADO UVIGO',
    lines: ['Administración y dirección de empresas'],
  },
];

function Timeline({ items }: { items: TLItem[] }) {
  return (
    <div className={styles.timeline}>
      {items.map((it) => (
        <div
          className={`${styles.item} ${it.start ? styles.start : ''}`}
          key={it.date + it.title}
        >
          <div className={styles.date}>{it.date}</div>
          <div className={styles.content}>
            <h3 className={styles.title}>{it.title}</h3>
            <div className={styles.desc}>
              {it.lines.map((l, i) => (
                <Fragment key={i}>
                  {l}
                  {i < it.lines.length - 1 && <br />}
                </Fragment>
              ))}
            </div>
            {it.location && <div className={styles.location}>{it.location}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}

const STORY = [
  'Hola! Antes de empezar me gustaría decirte que es un placer que estés leyendo mas sobre mí.',
  'Durante muchos años he sido jugador profesional de balonmano, llegando a jugar en la máxima categoría del balonmano español (Liga ASOBAL) y teniendo el placer de ser capitán de un equipo profesional.',
  'Todos estos años he estado compaginando el deporte de alto rendimiento con la formación académica, habiendo finalizado un Grado en ADE y un Postgrado en desarrollo de software y negocio digital, entre otras formaciones adicionales. Llegando incluso a compartir mi tiempo con prácticas en empresa, postgrado y entrenamientos.',
  'Por desgracia, el deporte de alto rendimiento tiene una fecha de caducidad, y yo, he llegado a ella. Todo a causa de las lesiones en mi rodilla.',
  'Por eso he construido una carrera diferente en la que aplico todo lo que el deporte me enseñó: trabajo en equipo, motivación, creatividad y ayudar a los demás desde la humildad. Habilidades que hacen que cada día sea diferente y motivador.',
  'Me gustaría desarrollar estas habilidades con aquellos que apuesten y confíen en mi para crecer juntos, aportando una visión conjunta de administración, ventas, comunicación, lógica de negocio y también programación en proyectos TIC.',
  'Incapaz de desapegarme de lo que ha sido mi vida (el deporte), completé un máster en Gestión empresarial del deporte y hoy trabajo en HubIN como Project Manager y Sport Business Consultant: profesionalizo entidades deportivas combinando negocio, tecnología y automatización. Es mi manera de seguir aportando al deporte desde otro lugar.',
  'Como podéis comprobar, siempre he demostrado un alto sacrificio y compromiso en todo aquello que comienzo. La búsqueda por crecer marca mi camino. Moviéndome siempre entre actividades tanto creativas y flexibles como metodológicas, que exigían un alto grado de agilidad.',
  'Si crees que podemos crear algo juntos, escríbeme sin compromiso por email o LinkedIn. Estaré encantado de escucharte.',
  'Gracias por tu atención.',
];

const TABS: TabItem[] = [
  {
    label: 'Experiencias relevantes',
    content: <Timeline items={EXPERIENCIAS} />,
  },
  {
    label: 'Estudios relevantes',
    content: <Timeline items={ESTUDIOS} />,
  },
  {
    label: 'Conoce mi historia',
    content: (
      <div className={styles.story}>
        {STORY.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    ),
  },
  {
    label: 'CV',
    content: (
      <a href={CV_URL} target="_blank" rel="noopener noreferrer" className={styles.cv}>
        Ver CV
      </a>
    ),
  },
];

export default function TrayectoriaPage() {
  return (
    <>
      <PageHero
        eyebrow="Trayectoria profesional"
        title="Del parqué a la dirección"
        subtitle="El tiempo aporta experiencia y las experiencias, sabiduría. Si consigues que sean intensas, la sabiduría será mayor."
      />
      <section className={styles.section}>
        <Container>
          <Tabs tabs={TABS} />
        </Container>
      </section>
    </>
  );
}
