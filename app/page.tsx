import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Picture } from '@/components/ui/Picture';
import { HeroVideo } from '@/components/ui/HeroVideo';
import { Card } from '@/components/ui/Card';
import { RecordList, type RecordEntry } from '@/components/ui/RecordList';
import { QuoteList, type Quote } from '@/components/ui/Quote';
import styles from './page.module.css';

export const metadata: Metadata = pageMetadata({
  title: 'Roberto Sanchez Portfolio',
  description:
    'This is Roberto Sánchez. Desarrollador de negocio y ex-jugador de balonmano. Libros recomendados, entradas de blog deportivo y marketing.',
  path: '/',
  absoluteTitle: true,
});

const CV_URL = 'https://drive.google.com/file/d/19-6ylzpN4obAJa3uxMwgpr3WmZ2cMpp-/view?usp=sharing';
const LINKEDIN_URL = 'https://www.linkedin.com/in/roberto-sanchez-figueroa/';

/** Roles del hero (← index.html: MARKETING DIGITAL / DESARROLLADOR DE NEGOCIO / SDR). */
const ROLES = ['Marketing digital', 'Desarrollador de negocio', 'SDR'];

/**
 * Cifras del relato deporte↔negocio (placeholders de dirección — a confirmar
 * con el cliente, ver Assumptions del spec y T033). El conteo animado llega en
 * US4 (StatFigure); aquí se muestran estáticas.
 */
const FIGURES = [
  { value: '10', suffix: '+', label: 'años de deporte de élite' },
  { value: '110', suffix: '%', label: 'de entrega en cada proyecto' },
  { value: '2', suffix: '', label: 'mundos: parqué ↔ dirección' },
];

/** Tarjetas de "Qué puedo ofrecer" (← index.html #cards-section). */
const CARDS = [
  {
    icon: '/assets/img/card-logica-negocio.png',
    title: 'Lógica de negocio',
    text: 'La formación en software y administración de empresas me ha ayudado a aumentar la capacidad de codificar las reglas del mundo real.',
    tags: ['Lean Startup', 'Marketing digital', 'Análisis del entorno', 'Transformación digital'],
  },
  {
    icon: '/assets/img/card-soft-skills.png',
    title: 'Soft skills',
    text: 'Buscador de buen ambiente, trabajo en equipo y honestidad me convierten en un amante de las relaciones interpersonales. Fundamentales en el mundo en el que vivimos.',
    tags: ['Facilitador digital', 'Scrum', 'Metodologías ágiles'],
  },
  {
    icon: '/assets/img/card-software.png',
    title: 'Software',
    text: 'Con un perfil junior pero con una curva de aprendizaje rápida, puedo proporcionar apoyo técnico suficiente en muchos proyectos.',
    tags: ['Angular', 'TypeScript', 'Node.js', 'SQL'],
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
    period: '2022→',
    title: 'Desarrollador de negocio · Ventas',
    detail: 'Decathlon',
    discipline: 'negocio',
  },
  {
    period: 'HOY',
    title: 'Máster en Gestión empresarial del deporte',
    detail: 'En curso',
    discipline: 'formacion',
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
          Del rendimiento deportivo de élite a la dirección de negocio: ayudo a desarrollar ideas y
          proyectos con mentalidad de equipo, disciplina y visión estratégica.
        </p>

        <div className={styles.heroFigures}>
          {FIGURES.map((f) => (
            <div key={f.label} className={styles.figure}>
              <span className={styles.figureValue}>
                {f.value}
                <span className={styles.figureSuffix}>{f.suffix}</span>
              </span>
              <span className={styles.figureLabel}>{f.label}</span>
            </div>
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
          <div className={styles.duo}>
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
                Espíritu emprendedor y creativo, una combinación perfecta para el mundo empresarial.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* ===== Qué puedo ofrecer ===== */}
      <section className={styles.section}>
        <div className={styles.wrap}>
          <header className={styles.sectionHead}>
            <p className="eyebrow">Qué puedo ofrecer</p>
            <h2 className={styles.sectionTitle}>Visión conjunta de negocio y tecnología</h2>
            <p className="lede">
              Trabajo en equipo, motivación y creatividad, con una visión conjunta de
              administración, ventas, comunicación, lógica de negocio y programación en proyectos
              TIC.
            </p>
          </header>
          <div className={styles.cardsGrid}>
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
          </div>
        </div>
      </section>

      {/* ===== Hoja de récords ===== */}
      <section className={styles.section}>
        <div className={styles.wrap}>
          <header className={styles.sectionHead}>
            <p className="eyebrow">Hoja de récords</p>
            <h2 className={styles.sectionTitle}>Del parqué a la dirección</h2>
          </header>
          <RecordList entries={RECORDS} />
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
          <ul className={styles.features}>
            {FEATURES.map((f) => (
              <li key={f.title} className={styles.feature}>
                <Picture src={f.icon} alt="" width={32} className={styles.featureIcon} />
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureText}>{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== Referencias (citas editoriales, sin estrellas) ===== */}
      <section className={styles.section}>
        <div className={styles.wrap}>
          <header className={styles.sectionHead}>
            <p className="eyebrow">Referencias</p>
            <h2 className={styles.sectionTitle}>¿Qué piensan los demás?</h2>
          </header>
          <QuoteList quotes={REFERENCES} />
        </div>
      </section>
    </>
  );
}
