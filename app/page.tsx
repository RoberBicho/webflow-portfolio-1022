import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Picture } from '@/components/ui/Picture';
import { HeroVideo } from '@/components/ui/HeroVideo';
import { Card } from '@/components/ui/Card';
import { RecordList, type RecordEntry } from '@/components/ui/RecordList';
import { QuoteList, type Quote } from '@/components/ui/Quote';
import { StatFigure } from '@/components/ui/StatFigure';
import { Reveal } from '@/components/ui/Reveal';
import styles from './page.module.css';

export const metadata: Metadata = pageMetadata({
  title: 'Roberto Sanchez Portfolio',
  description:
    'Roberto Sánchez, Sport Business Consultant y Project Manager. Ayudo a clubes y entidades deportivas a crecer con estrategia digital, growth, automatización y datos. Ex jugador profesional de balonmano (Liga ASOBAL).',
  path: '/',
  absoluteTitle: true,
});

const CV_URL = 'https://drive.google.com/file/d/19-6ylzpN4obAJa3uxMwgpr3WmZ2cMpp-/view?usp=sharing';
const LINKEDIN_URL = 'https://www.linkedin.com/in/roberto-sanchez-figueroa/';

/** Roles del hero — posicionamiento sport business actual (spec 003 FR-007). */
const ROLES = ['Sport Business Consultant', 'Project Manager', 'Growth & Automatización'];

/**
 * Cifras del relato deporte↔negocio con datos reales verificables (spec 003
 * FR-008). El conteo animado lo hace StatFigure; etiquetas afinables.
 */
const FIGURES = [
  { value: 500, suffix: '', label: 'asistentes reunidos en el congreso Galicia Sportech Congress' },
  { value: 30, suffix: '+', label: 'ponentes coordinados en innovación en The Way Startup Summit' },
  { value: 10, suffix: '+', label: 'años de alto nivel de balonmano' },
];

/** Tarjetas de "Qué puedo ofrecer" (← index.html #cards-section). */
const CARDS = [
  {
    icon: '/assets/img/card-logica-negocio.png',
    title: 'Lógica de negocio',
    text: 'Formación en administración de empresas y software para traducir la realidad de cada organización en decisiones y reglas de negocio accionables.',
    tags: ['Lean Startup', 'Marketing digital', 'Análisis del entorno', 'Transformación digital'],
  },
  {
    icon: '/assets/img/card-soft-skills.png',
    title: 'Soft skills',
    text: 'Buen ambiente, trabajo en equipo y honestidad. Cuido las relaciones y la comunicación porque son las que hacen que los proyectos —y los equipos— funcionen.',
    tags: ['Facilitador digital', 'Scrum', 'Metodologías ágiles'],
  },
  {
    icon: '/assets/img/card-software.png',
    title: 'Software',
    text: 'Perfil híbrido y generalista técnico: aporto el criterio para conectar negocio y desarrollo, y llevar los proyectos del concepto a la ejecución.',
    // La Card muestra un máximo de 4 etiquetas: priorizamos el trabajo actual
    // (Make/automatización/APIs) y mantenemos Node.js como ancla técnica. El
    // histórico Angular/TypeScript sigue visible en los proyectos de software.
    tags: ['Make', 'Automatización', 'APIs', 'Node.js'],
  },
];

/** Bloques "Sobre mí" (← .feature-info-*). */
const FEATURES = [
  {
    icon: '/assets/img/lnr-leaf.svg',
    title: 'Natura',
    text: 'Apasionado de la naturaleza y respetuoso con el medio ambiente.',
  },
  {
    icon: '/assets/img/lnr-heart.svg',
    title: 'Deporte',
    text: 'Ex jugador profesional y amante de la actividad física intensa. Surfer y biker.',
  },
  {
    icon: '/assets/img/lnr-smile.svg',
    title: 'Vibes',
    text: 'Generador de buen ambiente, con las risas siempre por delante.',
  },
  {
    icon: '/assets/img/lnr-briefcase.svg',
    title: 'Work',
    text: 'Motivado por aprender nuevas habilidades en el día a día.',
  },
  {
    icon: '/assets/img/lnr-music-note.svg',
    title: 'Música',
    text: 'Nunca faltan listas de música. Las canciones son el reflejo del alma.',
  },
  {
    icon: '/assets/img/lnr-bookmark.svg',
    title: 'Libros',
    text: 'Amante empedernido de la lectura, siempre buscando nuevos libros.',
  },
];

/**
 * Hoja de récords del relato deporte↔negocio (← trayectoria real). Sustituye a
 * las barras de progreso porcentuales de "Fortalezas" (FR-006). Años a
 * confirmar/afinar con el cliente (Assumptions del spec, T033).
 */
const RECORDS: RecordEntry[] = [
  {
    period: '2012–2018',
    title: 'Jugador profesional de balonmano',
    detail: 'Capitán · BM Villa de Aranda',
    discipline: 'deporte',
  },
  {
    period: '2010–2018',
    title: 'Grado en Administración y Dirección de Empresas',
    detail: 'Universidade de Vigo',
    discipline: 'formacion',
  },
  {
    period: '2019–2020',
    title: 'Postgrado en desarrollo de software y negocio digital',
    detail: 'Universidade de Vigo',
    discipline: 'formacion',
  },
  {
    period: '2021–2022',
    title: 'Máster en Gestión empresarial del deporte',
    detail: 'Universidade de Vigo',
    discipline: 'formacion',
  },
  {
    period: '2022–2025',
    title: 'Operaciones, postventa y experiencia de cliente (retail phygital)',
    detail: 'Decathlon',
    discipline: 'negocio',
  },
  {
    period: 'HOY',
    title: 'Project Manager & Sport Business Consultant',
    detail: 'HubIN',
    discipline: 'negocio',
  },
];

/** Cualidades (← barras "Fortalezas"), ahora sin porcentajes inventados. */
const STRENGTHS = ['Comunicador', 'Proactivo', 'Exigente', 'Open minded'];

const REFERENCES: Quote[] = [
  {
    quote:
      'Nunca he conocido a nadie con las ganas de comerse el mundo de Roberto, sin miedo a cometer errores y aprender. Y lo más importante, siempre está abierto a sugerencias para mejorar tanto en el ámbito profesional como en el personal, y eso es algo que no todo el mundo puede y quiere hacer.',
    author: 'Irene Paz',
    role: 'Excompañera de trabajo',
  },
  {
    quote:
      'Roberto, entre muchas otras cosas, es energía, optimismo, orientación a objetivos, capacidad de superación y esfuerzo. Cuando trabaja autónomamente, siempre da el 110%. Dentro de un equipo, conseguirá que ese equipo llegue al 120%.',
    author: 'Cibrán Ledo',
    role: 'COO at GBTEC Spain&Latam',
  },
  {
    quote:
      'Cuando conoces a Roberto, enseguida te llama la atención su curiosidad, su inquietud, sus ganas de aprender y mejorar, su atrevimiento y valentía para afrontar los retos propuestos. Además, es un contagiador de entusiasmo y energía positiva que siempre tiene una pregunta o un matiz que va a hacer crecer al resto del equipo.',
    author: 'Quique Domínguez',
    role: 'Entrenador',
  },
];

export default function HomePage() {
  return (
    <>
      {/* ===== Hero ===== */}
      <HeroVideo>
        <p className={`eyebrow ${styles.heroEyebrow}`}>Del parqué a la dirección de negocio</p>
        <h1 className={styles.heroTitle}>Roberto Sánchez</h1>
        <ul className={styles.heroRoles}>
          {ROLES.map((role) => (
            <li key={role} className={styles.heroRole}>
              {role}
            </li>
          ))}
        </ul>
        <p className={styles.heroLede}>
          Ayudo a clubes y entidades deportivas a crecer con estrategia, tecnología y datos. Del
          plan a la ejecución: diseño la estrategia, la construyo con las herramientas necesarias,
          coordino la puesta en marcha y conecto el club con el desarrollo. Ex jugador profesional
          de balonmano en la Liga ASOBAL.
        </p>

        <div className={styles.heroFigures}>
          {FIGURES.map((f) => (
            <StatFigure key={f.label} value={f.value} suffix={f.suffix} label={f.label} />
          ))}
        </div>

        <div className={styles.heroActions}>
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.btnPrimary}
          >
            Descargar CV
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.btnGhost}
          >
            LinkedIn
          </a>
        </div>
      </HeroVideo>

      {/* ===== Intro: Deporte / Negocio ===== */}
      <section className={styles.section}>
        <div className={styles.wrap}>
          <Reveal className={styles.duo}>
            <article className={styles.duoItem}>
              <Picture src="/assets/img/home-deporte.png" alt="" width={305} className={styles.duoImg} />
              <h3 className={styles.duoTitle}>Deporte</h3>
              <p className={styles.duoText}>
                Una vida ligada al deporte, llegando a conseguir el sueño de ser jugador profesional
                de balonmano.
              </p>
            </article>
            <div className={styles.duoDivider} aria-hidden="true" />
            <article className={styles.duoItem}>
              <Picture src="/assets/img/home-negocio.png" alt="" width={305} className={styles.duoImg} />
              <h3 className={styles.duoTitle}>Negocio</h3>
              <p className={styles.duoText}>
                Hoy lidero proyectos y automatizaciones que profesionalizan entidades deportivas,
                uniendo negocio y tecnología.
              </p>
            </article>
          </Reveal>
        </div>
      </section>

      {/* ===== Qué puedo ofrecer ===== */}
      <section className={styles.section}>
        <div className={styles.wrap}>
          <header className={styles.sectionHead}>
            <p className="eyebrow">Qué puedo ofrecer</p>
            <h2 className={styles.sectionTitle}>Estrategia, negocio y ejecución técnica — las tres a la vez</h2>
            <p className="lede">
              Lo raro en consultoría deportiva no es saber de negocio o de tecnología por separado,
              sino unir ambas y además ejecutar. Yo hago las tres: diseño la estrategia, la traduzco
              a reglas de negocio y la construyo con las herramientas.
            </p>
          </header>
          <Reveal className={styles.cardsGrid}>
            {CARDS.map((c, i) => (
              <Card
                key={c.title}
                index={i + 1}
                icon={c.icon}
                title={c.title}
                text={c.text}
                tags={c.tags}
              />
            ))}
          </Reveal>
        </div>
      </section>

      {/* ===== Hoja de récords ===== */}
      <section className={styles.section}>
        <div className={styles.wrap}>
          <header className={styles.sectionHead}>
            <p className="eyebrow">Hoja de récords</p>
            <h2 className={styles.sectionTitle}>Del parqué a la dirección</h2>
          </header>
          <Reveal>
            <RecordList entries={RECORDS} />
          </Reveal>
          <div className={styles.strengths}>
            <p className={styles.strengthsLabel}>Cualidades</p>
            <ul className={styles.chips}>
              {STRENGTHS.map((s) => (
                <li key={s} className={styles.chip}>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===== Sobre mí ===== */}
      <section className={`${styles.section} ${styles.sectionDeep}`}>
        <div className={styles.wrap}>
          <header className={styles.sectionHead}>
            <p className={`eyebrow ${styles.eyebrowOnDeep}`}>Sobre mí</p>
            <h2 className={styles.sectionTitle}>Conócete a ti mismo</h2>
            <p className={styles.ledeOnDeep}>
              Conocerse a uno mismo es el primer paso para aprender cada día. Construye la
              filosofía, induce la actitud, elige las acciones y los resultados vendrán solos.
            </p>
          </header>
          <Reveal as="ul" className={styles.features}>
            {FEATURES.map((f) => (
              <li key={f.title} className={styles.feature}>
                <Picture src={f.icon} alt="" width={32} className={styles.featureIcon} />
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureText}>{f.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ===== Referencias (citas editoriales, sin estrellas) ===== */}
      <section className={styles.section}>
        <div className={styles.wrap}>
          <header className={styles.sectionHead}>
            <p className="eyebrow">Referencias</p>
            <h2 className={styles.sectionTitle}>Lo que dicen quienes han trabajado conmigo</h2>
          </header>
          <Reveal>
            <QuoteList quotes={REFERENCES} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
