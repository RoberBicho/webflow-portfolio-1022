import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Container } from '@/components/layout/Container';
import { Picture } from '@/components/ui/Picture';
import { Tabs, type TabItem } from '@/components/ui/Tabs';

export const metadata: Metadata = pageMetadata({
  title: 'Libros recomendados',
  description:
    'Lecturas recomendadas de crecimiento personal, coaching, negocio y deporte.',
  path: '/libros-recomendados',
});

type Book = { img: string; text: string };

const PERSONAL: Book[] = [
  {
    img: '/assets/img/libro-pnl-para-dummies.png',
    text: 'Si quieres conocer la PNL y como aplicarla a nivel "usuario", este es el libro.',
  },
  {
    img: '/assets/img/libro-la-sorprendente-verdad.png',
    text: 'Lejos de lo que por norma general creemos que nos motiva, este libro nos ayuda a profundizar en aspectos sobre la motivación individual.',
  },
  {
    img: '/assets/img/libro-coaching-para-dummies.png',
    text: 'Si quieres conocer el coaching y como aplicarlo a nivel "usuario", este es el libro.',
  },
  {
    img: '/assets/img/libro-ama-tu-caos.png',
    text: 'Sin duda un libro que nadie debería dejar de leer. Una historia conmovedora y llena de sentimientos.',
  },
];

const NEGOCIO: Book[] = [
  {
    img: '/assets/img/libro-portada-3.png',
    text: 'Un gran libro que te enseña la metodología detrás de las buenas historias y como emplearla para crear una imagen de marca fuerte.',
  },
  {
    img: '/assets/img/libro-spin-selling.png',
    text: 'El manual imprescindible para desarrollar una venta.',
  },
  {
    img: '/assets/img/libro-portada-1.png',
    text: 'Un ejemplo de management 3.0. Mantener una empresa feliz, sana y motivada.',
  },
  {
    img: '/assets/img/libro-lean-startup.png',
    text: 'Una de las mejores metodologías para llevar adelante nuevas ideas de negocio.',
  },
  {
    img: '/assets/img/libro-generacion-modelos-negocio.png',
    text: 'Para desarrollar una idea de negocio es importante tener en cuenta muchos aspectos como encaje producto/mercado etc. Este es el libro que te ayudará a poner en orden tus ideas de negocio.',
  },
  {
    img: '/assets/img/libro-manual-del-emprendedor.png',
    text: 'Tips y experencias para una visión de creación.',
  },
  {
    img: '/assets/img/libro-arte-de-presentar.png',
    text: 'Tips y ejemplos de como comunicar tus ideas sin aburrir y llegando a la personas.',
  },
];

const AGILE: Book[] = [
  {
    img: '/assets/img/libro-portada-6.png',
    text: 'Más allá de la metodología scrum. Procedimientos puramente prácticos.',
  },
  { img: '/assets/img/libro-portada-5.png', text: 'Manual oficial del framework SCRUM.' },
  {
    img: '/assets/img/libro-portada-4.png',
    text: 'Las bases fundamentales más allá de la guía SCRUM.',
  },
];

function BookGrid({ books, gridClassName }: { books: Book[]; gridClassName: string }) {
  return (
    <div className={gridClassName}>
      {books.map((b) => (
        <div className="div-block-14" key={b.img}>
          <div>
            <Picture src={b.img} alt="" width={130} height={190} className="image-4" />
          </div>
          <div className="text-block-7">{b.text}</div>
        </div>
      ))}
    </div>
  );
}

const TABS: TabItem[] = [
  {
    label: 'Crecimineto Personal',
    linkClassName: 'tab',
    content: (
      <>
        <div className="text_description_personal">
          Estás en la categoría de lecturas de crecimiento personal.
        </div>
        <BookGrid books={PERSONAL} gridClassName="div-block-20" />
      </>
    ),
  },
  {
    label: 'Negocio',
    linkClassName: 'tab',
    content: (
      <>
        <div className="text_description_negocio">
          Estás en la categoría de lecturas sobre desarrollo de negocio.
        </div>
        <BookGrid books={NEGOCIO} gridClassName="div-block-20" />
      </>
    ),
  },
  {
    label: 'Metodologías Ágiles',
    linkClassName: 'tab',
    content: (
      <>
        <div className="text_description_agile">
          Estás en la categoría de lecturas sobre metodologías ágiles. Éstas son aquellas que sirven
          para romper con la organización tradicional de flujos de trabajo ayudando a las empresas
          que dichos flujos sean más rápidos, eficientes y productivos.
        </div>
        <BookGrid books={AGILE} gridClassName="three_columns_grid_books" />
      </>
    ),
  },
  {
    label: 'Programación',
    linkClassName: 'tab',
    content: (
      <div className="text_description_code">
        Estás en la categoría de lecturas sobre programación informática. Principalmente dirigidas
        al desarrollo web.
      </div>
    ),
  },
];

export default function LibrosRecomendadosPage() {
  return (
    <div className="section readings bg-white">
      <Container className="container-3">
        <h1 className="heading-14">Lecturas recomendadas</h1>
        <div>
          Os presento algunas de las lecturas que más me han llamado la atención de todas las que he
          podido leer hasta ahora con el objetivo de que os puedan ilustrar de alguna manera.
          Encontraréis libros de todo tipo.
        </div>
        <Tabs tabs={TABS} menuClassName="tabs-menu-2" />
      </Container>
    </div>
  );
}
