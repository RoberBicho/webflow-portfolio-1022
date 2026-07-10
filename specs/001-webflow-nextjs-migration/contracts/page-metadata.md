# Contract — Metadata SEO por página

Cada página DEBE exponer metadata equivalente a la del sitio actual (paridad, FR-006). Se implementa con `export const metadata` o `generateMetadata` (App Router). La verdad de referencia son los `<head>` de los HTML en `legacy/`.

## Metadata base (layout.tsx)

- `metadataBase: new URL('https://www.robertosfweb.es')`
- `twitter.card: 'summary_large_image'`
- `openGraph.type: 'website'`, `openGraph.locale: 'es_ES'`
- `verification.google: 'w5iYOjErHK4OFM0bOg2_VoStnfdWFWZ38bYaQCLs_Ac'` (meta google-site-verification actual)
- Iconos: `favicon.ico`, `apple-icon` (autoalojados; hoy en CDN Webflow)
- `<html lang="es">`

## Metadata por página (paridad con actual)

| Ruta | title | description (resumen) |
|---|---|---|
| `/` | Roberto Sanchez Portfolio | "This is Roberto Sánchez. Desarrollador de negocio y ex-jugador de balonmano…" |
| `/trayectoria` | Trayectoria \| Roberto Sanchez | Trayectoria profesional y carta de presentación; descarga de CV |
| `/proyectos` | Proyectos \| Roberto Sanchez | Proyectos de software en Git; frontend/backend (Angular, Node.js, GraphQL) |
| `/libros-recomendados` | Libros recomendados \| Roberto Sanchez | Lecturas de crecimiento personal, coaching, negocio y deporte |
| `/gestion-deportiva` | Metodología deportiva \| Roberto Sanchez | Metodología customer-centric de gestión empresarial deportiva |
| `/blog` | Blog deportivo \| Roberto Sanchez | Entradas sobre gestión y organización del deporte |
| `/marketing` | Blog Marketing \| Roberto Sanchez | Entradas y herramientas de marketing |
| `/404` | 404 | Página de error |

## Metadata de artículos (`blog/[slug]`)

- `title` = frontmatter `title`; `description` = frontmatter `description`.
- `openGraph`/`twitter` con `title`, `description` e `image` (= `ogImage`/`coverImage`).
- Canonical = `https://www.robertosfweb.es/blog/{slug}`.

## Regla FR-013 (duplicados)

`profesionalizacion-del-deporte` y `transformacion-digital-en-el-deporte` (hoy con title/description idénticos) DEBEN tener `title`+`description` distintos, o consolidarse en un único artículo con 301 del retirado.

## Aceptación

- El `<head>` renderizado de cada ruta contiene title, description, OG y Twitter equivalentes al legacy.
- Ninguna imagen OG apunta a `uploads-ssl.webflow.com`.
