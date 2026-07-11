import type { MDXComponents } from 'mdx/types';

/**
 * Componentes MDX para el cuerpo de los artículos (T033).
 *
 * El estilo de texto (h1–h6, p, ul, blockquote, a) proviene de la tipografía
 * base heredada en globals.css + las reglas `.w-richtext` de legacy-ui.css, de
 * modo que el contenido queda en paridad con el `.w-richtext` de Webflow sin
 * estilos por elemento. Solo se añade `<YouTube>` para los embeds de vídeo, que
 * en el legacy eran `<iframe>` de YouTube (ahora sin scripts externos de Webflow).
 */

/** Embed responsivo de YouTube (reemplaza el `<figure><iframe>` de Webflow). */
export function YouTube({ id, title }: { id: string; title?: string }) {
  return (
    <figure>
      <div className="video-embed">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={title ?? 'Vídeo de YouTube'}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </figure>
  );
}

export const mdxComponents: MDXComponents = {
  YouTube,
  // El H1 de la página es el título en la cabecera; cualquier H1 en el cuerpo
  // del artículo se degrada a H2 para no duplicar el encabezado principal.
  h1: (props) => <h2 {...props} />,
};
