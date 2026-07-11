import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { Tabs, type TabItem } from '@/components/ui/Tabs';
import { Fragment } from 'react';

export const metadata: Metadata = pageMetadata({
  title: 'Trayectoria',
  description:
    'Trayectoria profesional y carta de presentación de Roberto Sánchez, con descarga de CV.',
  path: '/trayectoria',
});

const CV_URL = '/cv/roberto-sanchez-cv.pdf';

type TLItem = {
  date: string;
  title: string;
  lines: string[];
  location?: string;
  start?: boolean;
};

const EXPERIENCIAS: TLItem[] = [
  {
    date: 'Marzo 2022 - Actualidad',
    title: 'Desarrollador de negocio - Ventas',
    lines: [
      'Desarrollo de negocio phygital',
      'Directo to Consumer',
      'Creación de contenido',
      'RRSS',
      'Email marketing',
    ],
    location: 'Decathlon - Vigo',
    start: true,
  },
  {
    date: 'Marzo 2021 - Actualidad',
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
    date: 'Octubre 2021 - Actualidad',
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
      'Dirección de poyectos tecnológicos',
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
    <div className="timeline">
      <div className="container">
        <div className="timeline_wraper">
          <div className="timeline_progress">
            <div className="timeline_progress_bar" />
          </div>
          {items.map((it) => (
            <div className="timeline_item" key={it.date + it.title}>
              <div className="timeline_left">
                <div className="timeline_text_date">{it.date}</div>
              </div>
              <div className="timeline_center">
                <div className={`timeline_circle${it.start ? ' startcircle' : ''}`} />
              </div>
              <div className="timeline_right">
                <h3 className="timeline_heading">{it.title}</h3>
                <div className="timeline_text_description">
                  {it.lines.map((l, i) => (
                    <Fragment key={i}>
                      {l}
                      {i < it.lines.length - 1 && <br />}
                    </Fragment>
                  ))}
                </div>
                {it.location && <div className="timeline_text_location">{it.location}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const STORY = [
  'Hola! Antes de empezar me gustaría decirte que es un placer que estés leyendo mas sobre mí.',
  'Durante muchos años he sido jugador profesional de balonmano, llegando a jugar en la máxima categoría de balonmano español, teniendo el placer de ser capitán de un equipo profesional.',
  'Todos estos años he estado compaginando el deporte de alto rendimiento con la formación académica, habiendo finalizado un Grado en ADE y un Postgrado en desarrollo de software y negocio digital, entre otras formaciones adicionales. Llegando incluso a compartir mi tiempo con prácticas en empresa, postgrado y entrenamientos.',
  'Por desgracia, el deporte de alto rendimiento tiene una fecha de caducidad, y yo, he llegado a ella. Todo a causa de las lesiones en mi rodilla.',
  'Por lo que estoy en desarrollando una carrera laboral diferente que me permita desarrollar todas las habilidades que podido aprender en el deporte hasta ahora. Trabajo en equipo, motivación, creatividad, poder ayudar a los demás desde la humildad... Habilidades que hacen que cada día sea diferente y motivador.',
  'Me gustaría desarrollar estas habilidades con aquellos que apuesten y confíen en mi para crecer juntos, aportando una visión conjunta de administración, ventas, comunicación, lógica de negocio y también programación en proyectos TIC.',
  'Incapaz de desapegarme de lo que ha sido mi vida (deporte), estoy en proceso de formación en un máster en Gestión empresarial del deporte. El objetivo es poder contribuir de una manera diferente al campo deportivo aportando profesionalidad.',
  'Como podéis comprobar, siempre he demostrado un alto sacrificio y compromiso en todo aquello que comienzo. La búsqueda por crecer marca mi camino. Moviéndome siempre entre actividades tanto creativas y flexibles como metodológicas, que exigían un alto grado de agilidad.',
  'Ante cualquier circunstancia, no dudéis en poneros en contacto conmigo, por teléfono, email o a través de LinkedIn.',
  'Muchas gracias por prestarme vuestra atención',
];

const TABS: TabItem[] = [
  {
    label: 'Experiencias Relevantes',
    linkClassName: 'tab_link_experiences',
    content: <Timeline items={EXPERIENCIAS} />,
  },
  {
    label: 'Estudios Relevantes',
    linkClassName: 'tab_link_studies',
    content: <Timeline items={ESTUDIOS} />,
  },
  {
    label: 'Conoce mí historia',
    linkClassName: 'tab_link_story',
    content: (
      <div className="tab-pane-tab-3">
        <blockquote className="block-quote">
          {STORY.map((p, i) => (
            <Fragment key={i}>
              {p}
              {i < STORY.length - 1 && (
                <>
                  <br />
                  <br />
                </>
              )}
            </Fragment>
          ))}
        </blockquote>
      </div>
    ),
  },
  {
    label: 'CV',
    linkClassName: 'tab_link_cv',
    content: (
      <div>
        <a
          href={CV_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="link-block-10"
          download
        >
          <h3 className="heading-13">Descargar Curriculum Vitae</h3>
        </a>
      </div>
    ),
  },
];

export default function TrayectoriaPage() {
  return (
    <>
      <div className="image-section quote">
        <div className="image-section-overlay">
          <Container>
            <div className="image-section-overlay-block">
              <div className="image-section-overlay-title">Trayectoria profesional</div>
              <div className="image-section-overlay-title subtitle">
                El tiempo aporta experiencia y las experiencias sabidurías. Si consigues que sean
                intensas, la sabiduría será mayor.
              </div>
            </div>
          </Container>
        </div>
      </div>
      <div>
        <Tabs tabs={TABS} className="tabs" menuClassName="tabs-menu" />
      </div>
    </>
  );
}
