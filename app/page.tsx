import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/layout/Container';

export const metadata: Metadata = pageMetadata({
  title: 'Roberto Sanchez Portfolio',
  description:
    'This is Roberto Sánchez. Desarrollador de negocio y ex-jugador de balonmano. Libros recomendados, entradas de blog deportivo y marketing.',
  path: '/',
  absoluteTitle: true,
});
import { Row } from '@/components/layout/Row';
import { Col } from '@/components/layout/Col';
import { Picture } from '@/components/ui/Picture';
import { HeroVideo } from '@/components/ui/HeroVideo';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { ReferencesSlider } from '@/components/ui/ReferencesSlider';
import type { Reference } from '@/components/ui/ReferenceCard';

const CV_URL = 'https://drive.google.com/file/d/19-6ylzpN4obAJa3uxMwgpr3WmZ2cMpp-/view?usp=sharing';
const LINKEDIN_URL = 'https://www.linkedin.com/in/roberto-sanchez-figueroa/';

/** Tarjetas de "Qué puedo ofrecer" (← index.html #cards-section). */
const CARDS = [
  {
    icon: '/assets/img/card-logica-negocio.png',
    title: 'Lógica de negocio',
    text: 'La formación en software y administración de empresas me ha ayudado a aumentar la capacidad de codificar las reglas del mundo real.',
    tags: 'Lean Startup, Marketing digital, Análisis del entorno, transformación digital',
  },
  {
    icon: '/assets/img/card-soft-skills.png',
    title: 'SOFT SKILLS',
    text: 'Buscador de buen ambiente, trabajo en equipo y honestidad me convierten en un amante de las relaciones interpesonales. Fundamentales en el mundo en el que vivimos.',
    tags: 'Facilitador digital, scrum, metodologías ágiles',
  },
  {
    icon: '/assets/img/card-software.png',
    title: 'SOFTWARE',
    text: 'Con un perfil Junior pero con una curva de aprendizaje rápida puedo llegar a proporcionar apoyo técnico suficiente en muchos proyectos.',
    tags: 'Anngular 6+, Typescript, HTML, CSS, Bootstrap,, Springboot, Node.js, MongoDB, Express, SQL, Weblow, Integromat, Illustrator...',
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
    text: 'Ex Jugador profesional y amante de la actividad física intensa. Surfer y Biker.',
  },
  {
    icon: '/assets/img/lnr-smile.svg',
    title: 'Vibes',
    text: 'Generador de buen ambiente, con la risas siempre por delante.',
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

const REFERENCES: Reference[] = [
  {
    quote:
      '"Nunca he conocido a nadie con las ganas de comerse el mundo de Roberto, sin miedo a cometer errores y aprender. Y lo más importante, siempre está abierto a sugerencias para mejorar tanto en el ámbito profesional como en el personal,y eso es algo que no todo el mundo puede y quiere hacer"',
    author: 'Irene Paz(excompañera de trabajo)',
    stars: 4,
  },
  {
    quote:
      '"Roberto entre muchas otras cosas es energía, optimismo, orientación a objetivos, capacidad de superación y esfuerzo. Cuando trabaja autónomamente, siempre da el 110%. Dentro de un equipo, conseguirá que ese equipo llegue al 120%"',
    author: 'Cibrán Ledo(COO at GBTEC Spain&Latam)',
    stars: 4,
  },
  {
    quote:
      'Cuando conoces a Roberto, enseguida te llama la atención su curiosidad, su inquietud, sus ganas de aprender y mejorar, su atrevimiento y valentía para afrontar los retos propuestos. Pero además, es un contagiador de entusiasmo y energía positiva que siempre tiene una pregunta o un matiz que va a hacer crecer al resto del equipo.',
    author: 'Quique Domínguez (Entrenador)',
    stars: 4,
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero con vídeo de fondo */}
      <HeroVideo>
        <Container className="hero-container">
          <h1 className="hero-main-title">ROBERTO SÁNCHEZ</h1>
          <Row>
            <Col span={4}>
              <h2 className="heading-2">MARKETING DIGITAL</h2>
            </Col>
            <Col span={6}>
              <h2 className="heading-15">DESARROLLADOR DE NEGOCIO</h2>
            </Col>
            <Col span={2}>
              <h2 className="heading-3">SDR</h2>
            </Col>
          </Row>
          <h2 className="hero-main-title subtitle">
            En un tiempo en el cual las situaciones son un reto, una de las cosas que puedo hacer,
            con las herramientas y habilidades que he podido aprender, es ayudar al desarrollo de
            ideas. Abierto a colaborar y cooperar en nuevos proyectos. Si eres una persona curiosa,
            motivada y con ganas de trabajar como yo, no dudes en ponerte en contacto.
          </h2>
          <div className="div-block">
            <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="link-block-2">
              <Picture src="/assets/img/icon-cv.png" alt="Descargar CV" width={58} />
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="link-block">
              <Picture src="/assets/img/icon-linkedin.png" alt="LinkedIn" width={95} />
            </a>
          </div>
        </Container>
      </HeroVideo>

      {/* Intro: Deporte / Negocio */}
      <div className="section">
        <Container className="home-intro-container">
          <Row className="columns-2">
            <Col span={6}>
              <Picture src="/assets/img/home-deporte.png" alt="" width={305} />
              <h3 className="heading-16">Deporte</h3>
              <div className="text-block-8">
                Una vida ligada al deporte llegando a conseguir el sueño de ser jugador profesional
                de balonmano.
              </div>
            </Col>
            <Col span={6}>
              <Picture src="/assets/img/home-negocio.png" alt="" width={305} className="image-2" />
              <h3 className="heading-17">Negocio</h3>
              <div className="text-block-9">
                Espíritu emprendedor y creativo, una combinación perfecta para el mundo empresarial.
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Qué puedo ofrecer */}
      <section className="cards-section">
        <Container className="centered-container">
          <h2 className="heading-4">Qué puedo ofrecer</h2>
          <p className="paragraph">
            Habilidades tales como trabajo en equipo, motivación, creatividad, poder ayudar a los
            demás desde la humildad...Visión conjunta de administración, ventas, comunicación,
            lógica de negocio y también programación en los proyectos TIC
          </p>
          <div className="cards-grid-container">
            {CARDS.map((c) => (
              <Card key={c.title} icon={c.icon} title={c.title} text={c.text} tags={c.tags} />
            ))}
          </div>
        </Container>
      </section>

      {/* Fortalezas / Debilidades */}
      <div className="section overflow-none">
        <Container>
          <Picture src="/assets/img/home-mockup.jpg" alt="" className="home-mockup" width={701} />
          <Row>
            <Col span={5} className="home-mockup-column" />
            <Col span={7} className="info-column-right responsive">
              <h2 className="section-title">Fortalezas</h2>
              {/* La primera barra conserva la discrepancia del original: relleno 75%, texto 85%. */}
              <ProgressBar label="Comunicador" width={75} display="85%" />
              <ProgressBar label="Proactivo" width={90} />
              <ProgressBar label="Exigente" width={100} />
              <ProgressBar label="Open Minded" width={95} />
              <h2 className="section-title">Debilidades</h2>
              <ProgressBar label="Exigente" width={80} />
              <ProgressBar label="Crítico" width={60} />
              <ProgressBar label="Mejorar idiomas" width={70} />
            </Col>
          </Row>
        </Container>
      </div>

      {/* Sobre mí */}
      <div className="image-section">
        <div className="image-section-overlay color">
          <Container>
            <div className="section-title-wrapper full">
              <h2 className="section-title">
                <strong className="bold-text">Sobre mí</strong>
              </h2>
              <div className="section-description small">
                El conocerse a si mismo es el primer paso para poder aprender cada día!! Construye
                la filosofía, induce la actitud ,elige las acciones y los resultados vendrán solos
                :)
              </div>
            </div>
            {[FEATURES.slice(0, 3), FEATURES.slice(3, 6)].map((rowFeatures, r) => (
              <Row key={r} className="feature-info-row">
                {rowFeatures.map((f, i) => (
                  <Col
                    key={f.title}
                    span={4}
                    className={`feature-info-column${r === 1 && i === 2 ? ' last' : ''}`}
                  >
                    <div className="feature-info-block">
                      <Picture src={f.icon} alt="" className="feature-info-icon" />
                      <div className="feature-info-title">{f.title}</div>
                      <p className="feature-info-paragraph">{f.text}</p>
                    </div>
                  </Col>
                ))}
              </Row>
            ))}
          </Container>
        </div>
      </div>

      {/* Referencias */}
      <div className="section no_testimonials">
        <div className="div-block-13">
          <h2 className="heading-8">REFERENCIAS</h2>
          <div className="text-block-5">
            Conocerse a uno mismo está muy bien...Pero ...¿ Qué piensan los demás?
          </div>
        </div>
        <ReferencesSlider references={REFERENCES} />
      </div>
    </>
  );
}
