import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { PageHero } from '@/components/ui/PageHero';
import { Reveal } from '@/components/ui/Reveal';
import { Picture } from '@/components/ui/Picture';
import styles from './proyectos.module.css';

export const metadata: Metadata = pageMetadata({
  title: 'Proyectos',
  description:
    'Proyectos de negocio deportivo (AMS, GS360play, Galicia Sportech Congress) y de software (ecosistema de datos de salud con Supabase, automatización con Make, Angular, Node.js, GraphQL).',
  path: '/proyectos',
});

const YOUTUBE_URL = 'https://www.youtube.com/watch?v=RfRY019oOBU&t=2s';

type Project = {
  /** Bloque al que pertenece. */
  category: 'negocio' | 'software';
  title: string;
  description: string;
  /** Rol del titular (bloque negocio). */
  role?: string;
  /** Enlace público (opcional): sin él, la tarjeta no se enlaza. */
  href?: string;
  /** Imagen (opcional): sin ella, la tarjeta no muestra hueco de imagen. */
  img?: string;
  imgWidth?: number;
  /** Marca de contenido pendiente de confirmar (spec 003 FR-020). */
  status?: 'confirmado' | 'provisional';
};

/**
 * Proyectos de negocio deportivo (spec 003 FR-013), por prioridad. Copy
 * provisional donde faltan datos (AMS, Sport Funnel…); se afinará con el
 * material del titular sin enlaces rotos ni imágenes vacías (FR-015/FR-020).
 */
const BUSINESS_PROJECTS: Project[] = [
  {
    category: 'negocio',
    title: 'AMS — Athlete Management System',
    role: 'Product & Project Manager',
    // Ficha ampliada con material del titular. Se omiten a propósito el stack y
    // los partners concretos (wearables, GPS, videoanálisis, nube) por ser
    // confidenciales; se describen de forma genérica.
    description:
      'Ecosistema de gestión deportiva impulsado por IA que unifica en una sola plataforma los datos de salud, rendimiento y táctica del deportista. Su núcleo es el «gemelo digital» del jugador: un perfil vivo que apoya la decisión del cuerpo técnico, el seguimiento del club y el autoconocimiento del propio jugador. Filosofía: del dato a la decisión.',
    status: 'confirmado',
  },
  {
    category: 'negocio',
    title: 'GS360play',
    // Restaurado con permiso del titular en versión limitada por confidencialidad:
    // sin métricas, sin modelo de precios y sin nombre del partner tecnológico.
    role: 'Product Manager',
    description:
      'Servicio de videoanálisis para clubes que quieren dar el salto en su profesionalización. Mediante cámaras y software, los equipos graban, analizan y comparten partidos y entrenamientos de forma sencilla y estructurada.',
    status: 'provisional',
  },
  {
    category: 'negocio',
    title: 'Galicia Sportech Congress',
    role: 'Coordinación general · Ponente',
    description:
      'Congreso de innovación y tecnología aplicada al deporte. Coordinación integral de las ediciones 2025 (y 2026 en marcha) y ponente en la edición 2024, con unos 500 asistentes.',
    status: 'confirmado',
  },
  {
    category: 'negocio',
    title: 'Sport Funnel',
    role: 'Diseño y desarrollo',
    description:
      'Embudo de captación y crecimiento especializado en el sector deportivo, pensado para clubes y entidades.',
    status: 'provisional',
  },
  {
    category: 'negocio',
    title: 'Plan Estratégico de Balonmano',
    role: 'Autor',
    description:
      'Plan estratégico para la profesionalización y el crecimiento de clubes de balonmano.',
    status: 'provisional',
  },
  {
    category: 'negocio',
    title: 'Demprende Sport',
    role: 'Fundador',
    href: 'https://www.demprendesport.es/',
    description:
      'Iniciativa emprendedora propia: una consultora que agrupa cinco perfiles clave del deporte —nutrición, preparación física, dirección deportiva, project management y marketing— para que los clubes accedan a asesoramiento profesional mediante una cuota mensual, sin necesidad de incorporar cada perfil en plantilla. Un proyecto en fase temprana que refleja mi visión de profesionalizar entidades deportivas.',
    status: 'confirmado',
  },
];

/** Proyectos de software (← proyectos.html, grid .grid-2). */
const SOFTWARE_PROJECTS: Project[] = [
  {
    category: 'software',
    // Proyecto propio del titular: sin restricciones de confidencialidad.
    title: 'Ecosistema personal de datos de salud',
    role: 'Proyecto personal',
    description:
      'Base de datos en Supabase que centraliza mis datos de salud para una valoración holística: entrenamientos (manuales o importados automáticamente desde Garmin), lectura por OCR con IA de las capturas de la báscula inteligente y analíticas de sangre volcadas desde Excel. Sobre todo ello, un dashboard con IA que visualiza la evolución de cada métrica.',
  },
  {
    category: 'software',
    // Automatización transversal (no ligada a un producto concreto): se describe
    // como capacidad —flujos de trabajo y transformación de datos— sin detallar
    // procesos internos concretos.
    title: 'Automatización de flujos y datos con Make',
    role: 'Diseño e implementación',
    description:
      'Automatizaciones con Make (Integromat) para flujos de trabajo y transformación de datos: normalizar y mover información entre bases de datos, hojas de cálculo y herramientas como Airtable, eliminando tareas repetitivas y errores manuales.',
  },
  {
    category: 'software',
    href: 'https://github.com/RoberSF/AngularApp',
    img: '/assets/img/proyecto-front1.png',
    imgWidth: 445,
    title: 'Front End App (Git)',
    description:
      'Frontend desarrollado en Angular 8 en la cual he creado una web para clínicas. Funcionalidades de reserva de citas con recordatorios para los usuarios, blog, gestión de citas por el administrador y creación de diferentes roles.',
  },
  {
    category: 'software',
    href: 'https://github.com/RoberSF/ServerNode-AngularApp',
    img: '/assets/img/proyecto-node-js.jpg',
    imgWidth: 570,
    title: 'RestServer - Node.js - Express (Git)',
    description:
      'Backend desarrollado en node.js. Código backend del cual se nutre la app anteriormente presentada. Api desarrollada con métodos get, post, put, delete. También login de google entre otras opciones.',
  },
  {
    category: 'software',
    href: 'https://github.com/RoberSF/WeatherApiExterna',
    img: '/assets/img/proyecto-weather.png',
    title: 'Weather Forecast Simple App (Git)',
    description:
      'App simple para la consulta del tiempo por localidades. Consulta a una api proporcionada.',
  },
  {
    category: 'software',
    href: 'https://github.com/RoberSF/EcommerceFrontEnd',
    img: '/assets/img/proyecto-ecommerce.png',
    title: 'eCommerce - videogames - web (Git)',
    description:
      'eCommerce frontend desarrollado en Angular 10 para la compra de videojuegos. Consultas a api propia presentada en el siguiente capítulo.',
  },
  {
    category: 'software',
    href: 'https://github.com/RoberSF/ecommerceMEANG',
    img: '/assets/img/proyecto-graphql.png',
    title: 'eCommerce - Videogames - BackEnd - Node, Graphql, Express (Git)',
    description:
      'Aipi propia creada desde cero en lenguaje Graphql como complemento y database de eCommerce Videogames web.',
  },
  {
    category: 'software',
    href: 'https://github.com/RoberSF/e.commerce_clothes_front',
    img: '/assets/img/proyecto-basicmoda.png',
    title: 'eCommerce - ClothingShop Web - Angular (Git)',
    description:
      'eCommerce de ropa básica. Mas completo que el proyecto anterior con la dificultad de añadir a carrito talla y color. Las consultas a la api adquieren mayor complejidad. Consultas hechas al siguiente proyecto de la lista.',
  },
  {
    category: 'software',
    href: 'https://github.com/RoberSF/e.commerce_clothes_back',
    img: '/assets/img/proyecto-graphql.png',
    title: 'eCommerce ClothingShop BackEnd - Node, Graphql, Express (Git)',
    description:
      'Api creada desde cero para nutrir a su respectivo eCommerce web. Dificultad de crear filtros para la consulta y guardar objetos de características complejas. Herramientas usadas como stripe, mongoDb, google api entre otras.',
  },
];

/** Tarjeta de proyecto: enlaza solo si hay `href`; muestra imagen solo si hay `img`. */
function ProjectCard({ project }: { project: Project }) {
  const { href, img, imgWidth, title, description, role } = project;
  const linked = Boolean(href);

  const media = img ? (
    linked ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={styles.thumb} aria-label={title}>
        <Picture src={img} alt="" width={imgWidth} />
      </a>
    ) : (
      <div className={styles.thumb}>
        <Picture src={img} alt="" width={imgWidth} />
      </div>
    )
  ) : null;

  return (
    <article className={styles.item}>
      {media}
      <div className={styles.body}>
        <h2 className={styles.title}>
          {linked ? (
            <a href={href} target="_blank" rel="noopener noreferrer" className={styles.titleLink}>
              {title}
            </a>
          ) : (
            title
          )}
        </h2>
        {role && <p className={styles.role}>{role}</p>}
        <p className={styles.desc}>{description}</p>
      </div>
    </article>
  );
}

export default function ProyectosPage() {
  return (
    <>
      <PageHero
        eyebrow="Proyectos"
        title="Proyectos"
        subtitle="Del negocio deportivo al software: iniciativas en las que combino estrategia, tecnología y ejecución."
      >
        <a
          href={YOUTUBE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.videoLink}
          aria-label="Ver vídeo resumen en YouTube"
        >
          <Picture
            src="/assets/img/icon-play-white.png"
            alt=""
            className={styles.playIcon}
            width={22}
          />
          Vídeo resumen — balonmano profesional
        </a>
      </PageHero>

      {/* ===== Bloque 1: Negocio deportivo ===== */}
      <section className={styles.section}>
        <Container>
          <header className={styles.blockHead}>
            <p className="eyebrow">Negocio deportivo</p>
            <h2 className={styles.blockTitle}>Proyectos de sport business</h2>
          </header>
          <Reveal className={styles.grid}>
            {BUSINESS_PROJECTS.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </Reveal>
        </Container>
      </section>

      {/* ===== Bloque 2: Software ===== */}
      <section className={styles.section}>
        <Container>
          <header className={styles.blockHead}>
            <p className="eyebrow">Software</p>
            <h2 className={styles.blockTitle}>Proyectos de software</h2>
          </header>
          <Reveal className={styles.grid}>
            {SOFTWARE_PROJECTS.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
            <div className={styles.soon}>
              <h2>Coming soon…</h2>
              <p className={styles.desc}>Nuevos proyectos vendrán con el tiempo :)</p>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
