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
    'Proyectos de software en Git; desarrollo frontend y backend (Angular, Node.js, GraphQL).',
  path: '/proyectos',
});

const YOUTUBE_URL = 'https://www.youtube.com/watch?v=RfRY019oOBU&t=2s';

type Project = {
  href?: string;
  img: string;
  imgWidth?: number;
  title: string;
  description: string;
};

/** Proyectos de software (← proyectos.html, grid .grid-2). */
const PROJECTS: Project[] = [
  {
    href: 'https://github.com/RoberSF/AngularApp',
    img: '/assets/img/proyecto-front1.png',
    imgWidth: 445,
    title: 'Front End App (Git)',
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
    description:
      'eCommerce frontend desarrollado en Angular 10 para la compra de videojuegos. Consultas a api propia presentada en el siguiente capítulo.',
  },
  {
    href: 'https://github.com/RoberSF/ecommerceMEANG',
    img: '/assets/img/proyecto-graphql.png',
    title: 'eCommerce - Videogames - BackEnd - Node, Graphql, Express (Git)',
    description:
      'Aipi propia creada desde cero en lenguaje Graphql como complemento y database de eCommerce Videogames web.',
  },
  {
    href: 'https://github.com/RoberSF/e.commerce_clothes_front',
    img: '/assets/img/proyecto-basicmoda.png',
    title: 'eCommerce - ClothingShop Web - Angular (Git)',
    description:
      'eCommerce de ropa básica. Mas completo que el proyecto anterior con la dificultad de añadir a carrito talla y color. Las consultas a la api adquieren mayor complejidad. Consultas hechas al siguiente proyecto de la lista.',
  },
  {
    href: 'https://github.com/RoberSF/e.commerce_clothes_back',
    img: '/assets/img/proyecto-graphql.png',
    title: 'eCommerce ClothingShop BackEnd - Node, Graphql, Express (Git)',
    description:
      'Api creada desde cero para nutrir a su respectivo eCommerce web. Dificultad de crear filtros para la consulta y guardar objetos de características complejas. Herramientas usadas como stripe, mongoDb, google api entre otras.',
  },
];

export default function ProyectosPage() {
  return (
    <>
      <PageHero
        eyebrow="Proyectos"
        title="Proyectos de software"
        subtitle="Proyectos elaborados desde cero para aprender programación web y adentrarme en el mundo del código. Un complemento ideal para no perder el ritmo."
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

      <section className={styles.section}>
        <Container>
          <Reveal className={styles.grid}>
            {PROJECTS.map((p) => (
              <article key={p.title} className={styles.item}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.thumb}
                  aria-label={p.title}
                >
                  <Picture src={p.img} alt="" width={p.imgWidth} />
                </a>
                <div className={styles.body}>
                  <h2 className={styles.title}>
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.titleLink}
                    >
                      {p.title}
                    </a>
                  </h2>
                  <p className={styles.desc}>{p.description}</p>
                </div>
              </article>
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
