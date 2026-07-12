# Contract — Rutas, redirecciones 301 y sitemap

Contrato de URL del sitio. Toda URL antigua `.html` DEBE redirigir (301) a su ruta limpia. Implementado en `next.config.mjs` (`redirects()`) y replicado en el fichero de redirecciones del hosting (`_redirects` de Netlify o `vercel.json`) por usar `output:'export'`.

## Mapa de redirecciones (source → destination, permanent)

| Source (antigua) | Destination (nueva) |
|---|---|
| `/index.html` | `/` |
| `/trayectoria.html` | `/trayectoria` |
| `/proyectos.html` | `/proyectos` |
| `/librosRecomendados.html` | `/libros-recomendados` |
| `/gestionDeportiva.html` | `/gestion-deportiva` |
| `/blog.html` | `/blog` |
| `/marketing.html` | `/marketing` |
| `/error404.html` | `/404` (o página not-found) |
| `/balance-competitivo.html` | `/blog/balance-competitivo` |
| `/deporte-como-experiencia-deportiva.html` | `/blog/deporte-como-experiencia-deportiva` |
| `/modelos-de-organizacion-deportiva.html` | `/blog/modelos-de-organizacion-deportiva` |
| `/gestion-deportiva-profesionalizacion-deporte.html` | `/blog/profesionalizacion-del-deporte` |
| `/transformacion-digital-en-el-deporte.html` | `/blog/transformacion-digital-en-el-deporte` |
| `/webflow-netlify.html` | `/blog/publicar-webflow-en-netlify` |

Notas:
- Los `source` son **sensibles a mayúsculas** (`librosRecomendados`, `gestionDeportiva`): deben conservarse tal cual.
- Si se consolidan los dos artículos "transformación digital" (FR-013), el artículo retirado añade un 301 extra hacia el superviviente.

## Rutas estáticas generadas (SSG)

`/`, `/trayectoria`, `/proyectos`, `/libros-recomendados`, `/gestion-deportiva`, `/blog`, `/marketing`, `/blog/[slug]` (una por cada MDX), `/404`.

## Sitemap (`app/sitemap.ts`)

- Incluye todas las rutas estáticas + una entrada por artículo del blog.
- URLs absolutas con base `https://www.robertosfweb.es`.
- `lastModified` de artículos = `date` del frontmatter.

## Robots (`app/robots.ts`)

- `allow: '/'` para todos los agentes.
- `sitemap: https://www.robertosfweb.es/sitemap.xml`.

## Criterios de aceptación del contrato

- Cada fila de la tabla responde 301 al destino correcto (verificable con `curl -I`).
- Ninguna ruta nueva devuelve 404.
- `sitemap.xml` lista el 100% de páginas públicas; `robots.txt` lo referencia.
