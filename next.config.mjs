import createMDX from '@next/mdx';

/**
 * Mapa de redirecciones 301 de las URLs antiguas `.html` de Webflow a las rutas
 * limpias nuevas. Fuente de verdad: specs/001-webflow-nextjs-migration/contracts/routes.md
 * Los `source` son sensibles a mayúsculas (librosRecomendados, gestionDeportiva).
 *
 * NOTA: con `output: 'export'` la función `redirects()` de Next NO se ejecuta en
 * runtime. El fichero nativo del hosting (public/_redirects para Netlify /
 * vercel.json) es el que aplica en producción (tarea T028). Se mantiene aquí
 * como fuente única para `next dev` y documentación.
 */
export const redirectMap = [
  { source: '/index.html', destination: '/' },
  { source: '/trayectoria.html', destination: '/trayectoria' },
  { source: '/proyectos.html', destination: '/proyectos' },
  { source: '/librosRecomendados.html', destination: '/libros-recomendados' },
  { source: '/gestionDeportiva.html', destination: '/gestion-deportiva' },
  { source: '/blog.html', destination: '/blog' },
  { source: '/marketing.html', destination: '/marketing' },
  { source: '/error404.html', destination: '/404' },
  { source: '/balance-competitivo.html', destination: '/blog/balance-competitivo' },
  {
    source: '/deporte-como-experiencia-deportiva.html',
    destination: '/blog/deporte-como-experiencia-deportiva',
  },
  {
    source: '/modelos-de-organizacion-deportiva.html',
    destination: '/blog/modelos-de-organizacion-deportiva',
  },
  {
    source: '/gestion-deportiva-profesionalizacion-deporte.html',
    destination: '/blog/profesionalizacion-del-deporte',
  },
  {
    source: '/transformacion-digital-en-el-deporte.html',
    destination: '/blog/transformacion-digital-en-el-deporte',
  },
  { source: '/webflow-netlify.html', destination: '/blog/publicar-webflow-en-netlify' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  pageExtensions: ['ts', 'tsx', 'js', 'jsx', 'md', 'mdx'],
  images: {
    // El optimizador on-demand no existe en export estático: se preoptimiza en build.
    unoptimized: true,
  },
  trailingSlash: false,
  async redirects() {
    return redirectMap.map((r) => ({ ...r, permanent: true }));
  },
};

const withMDX = createMDX({
  extension: /\.mdx?$/,
});

export default withMDX(nextConfig);
