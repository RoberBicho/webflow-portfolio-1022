import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { Picture } from '@/components/ui/Picture';

export const metadata: Metadata = pageMetadata({
  title: 'Proyectos',
  description:
    'Proyectos de software en Git; desarrollo frontend y backend (Angular, Node.js, GraphQL).',
  path: '/proyectos',
});

const YOUTUBE_URL = 'https://www.youtube.com/watch?v=RfRY019oOBU&t=2s';

type Project = {
  href?: string;
  img: string;
  imgWidth?: number;
  title: string;
  headingClass?: string;
  description: string;
};

/** Proyectos de software (← proyectos.html, grid .grid-2). */
const PROJECTS: Project[] = [
  {
    href: 'https://github.com/RoberSF/AngularApp',
    img: '/assets/img/proyecto-front1.png',
    imgWidth: 445,
    title: 'Front End App (Git)',
    headingClass: 'heading-9',
    description:
      'Frontend desarrollado en Angular 8 en la cual he creado una web para clínicas. Funcionalidades de reserva de citas con recordatorios para los usuarios, blog, gestión de citas por el administrador y creación de diferentes roles.',
  },
  {
    href: 'https://github.com/RoberSF/ServerNode-AngularApp',
    img: '/assets/img/proyecto-node-js.jpg',
    imgWidth: 570,
    title: 'RestServer - Node.js - Express (Git)',
    description:
      'Backend desarrollado en node.js. Código backend del cual se nutre la app anteriormente presentada. Api desarrollada con métodos get, post, put, delete. También login de google entre otras opciones.',
  },
  {
    href: 'https://github.com/RoberSF/WeatherApiExterna',
    img: '/assets/img/proyecto-weather.png',
    title: 'Weather Forecast Simple App (Git)',
    description:
      'App simple para la consulta del tiempo por localidades. Consulta a una api proporcionada.',
  },
  {
    href: 'https://github.com/RoberSF/EcommerceFrontEnd',
    img: '/assets/img/proyecto-ecommerce.png',
    title: 'eCommerce - videogames - web (Git)',
    headingClass: 'heading-10',
    description:
      'eCommerce frontend desarrollado en Angular 10 para la compra de videojuegos. Consultas a api propia presentada en el siguiente capítulo.',
  },
  {
    href: 'https://github.com/RoberSF/ecommerceMEANG',
    img: '/assets/img/proyecto-graphql.png',
    title: 'eCommerce - Videogames - BackEnd - Node, Graphql, Express(Git)',
    description:
      'Aipi propia creada desde cero en lenguaje Graphql como complemento y database de eCommerce Videogames web.',
  },
  {
    href: 'https://github.com/RoberSF/e.commerce_clothes_front',
    img: '/assets/img/proyecto-basicmoda.png',
    title: 'eCommerce - ClothingShop Web - Angular(Git)',
    headingClass: 'heading-11',
    description:
      'eCommerce de ropa básica. Mas completo que el proyecto anterior con la dificultad de añadir a carrito talla y color. Las consultas a la api adquieren mayor complejidad. Consultas hechas al siguiente proyecto de la lista.',
  },
  {
    href: 'https://github.com/RoberSF/e.commerce_clothes_back',
    img: '/assets/img/proyecto-graphql.png',
    title: 'eCommerce ClothingShop BackEnd - Node, Graphql, Express(Git)',
    description:
      'Api creada desde cero para nutrir a su respectivo eCommerce web. Dificultad de crear filtros para la consulta y guardar objetos de características complejas. Herramientas usadas como stripe, mongoDb, google api entre otras.',
  },
];

const LINK_BLOCK_CLASS = [
  'link-block-3',
  'link-block-4',
  'link-block-5',
  'link-block-6',
  'link-block-7',
  'link-block-8',
  'link-block-9',
];

export default function ProyectosPage() {
  return (
    <>
      <div className="image-hero busines-2">
        <div className="hero-block-overlay business-2">
          <Container className="video-hero-container">
            <div className="full-hero-content-block">
              <h1 className="overall-hero-title">Proyectos</h1>
              <p className="overall-hero-description">
                Proyectos de software elaborados desde cero con el objetivo de aprender programación
                web y adentrarme en el mundo del código. Un complemento ideal para no perder el
                ritmo frenético del mundo en el que vivimos.
              </p>
              <p className="overall-hero-description">
                Video resumen de mi etapa como jugador profsional de balonmano.
              </p>
            </div>
            {/* El lightbox de Webflow se sustituye por un enlace directo a YouTube. */}
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="overall-video-lightbox large-hero"
              aria-label="Ver vídeo resumen en YouTube"
            >
              <div className="video-lightbox-image-block hero">
                <div className="video-lightbox-button">
                  <Picture
                    src="/assets/img/icon-play-white.png"
                    alt=""
                    className="video-lightbox-icon"
                  />
                </div>
              </div>
            </a>
          </Container>
        </div>
      </div>

      <div className="section tint">
        <Container>
          <div className="w-layout-grid grid-2">
            {PROJECTS.map((p, i) => (
              <div key={p.title}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_BLOCK_CLASS[i]}
                >
                  <Picture src={p.img} alt="" width={p.imgWidth} />
                  <h2 className={p.headingClass}>{p.title}</h2>
                </a>
                <div>{p.description}</div>
              </div>
            ))}
            <div>
              <h2>Coming soon...</h2>
              <div>Nuevos proyectos vendrán con el tiempo :)</div>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
