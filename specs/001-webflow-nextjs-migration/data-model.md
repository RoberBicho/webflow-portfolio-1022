# Phase 1 — Data Model

Entidades del sitio. No hay base de datos: las "entidades" son estructuras de contenido en el filesystem y configuración estática, resueltas en build.

## Entity: Page (página estática)

Página navegable renderizada por un `app/**/page.tsx`.

| Campo | Tipo | Notas |
|---|---|---|
| `route` | string | Ruta limpia (p. ej. `/trayectoria`) |
| `legacyUrl` | string | URL antigua `.html` que redirige aquí (301) |
| `title` | string | `<title>` (paridad con actual) |
| `description` | string | meta description |
| `ogTitle` / `ogDescription` / `ogImage` | string | Open Graph |
| `twitterCard` | enum | `summary_large_image` |

Instancias: Home `/`, `/trayectoria`, `/proyectos`, `/libros-recomendados`, `/gestion-deportiva`, `/blog`, `/marketing`, `not-found`.

## Entity: BlogPost (artículo MDX)

Archivo `content/blog/{slug}.mdx`. Frontmatter + cuerpo Markdown/MDX. Esquema en [contracts/blog-frontmatter.schema.md](./contracts/blog-frontmatter.schema.md).

| Campo (frontmatter) | Tipo | Requerido | Notas |
|---|---|---|---|
| `title` | string | sí | `<title>` y H1 |
| `description` | string | sí | meta description / OG |
| `slug` | string | sí (o derivado del nombre de archivo) | URL `/blog/{slug}` |
| `date` | date (ISO) | sí | orden en índices |
| `category` | enum `deportivo` \| `marketing` | sí | determina en qué índice aparece |
| `ogImage` | string (ruta) | no | por defecto imagen destacada |
| `coverImage` | string (ruta) | no | imagen de portada |
| `draft` | boolean | no | excluye de build si `true` |

**Reglas de validación**:
- `category` ∈ {`deportivo`, `marketing`}.
- `slug` único entre todos los posts.
- Los dos artículos "transformación digital" NO pueden compartir `title`+`description` idénticos (FR-013): consolidar o diferenciar.

**Instancias iniciales (6)** — slugs propuestos:
| Archivo legacy | slug nuevo | category |
|---|---|---|
| `balance-competitivo.html` | `balance-competitivo` | deportivo |
| `deporte-como-experiencia-deportiva.html` | `deporte-como-experiencia-deportiva` | deportivo |
| `modelos-de-organizacion-deportiva.html` | `modelos-de-organizacion-deportiva` | deportivo |
| `gestion-deportiva-profesionalizacion-deporte.html` | `profesionalizacion-del-deporte` | deportivo |
| `transformacion-digital-en-el-deporte.html` | `transformacion-digital-en-el-deporte` | deportivo |
| `webflow-netlify.html` | `publicar-webflow-en-netlify` | marketing |

> Los dos últimos "deportivos" comparten hoy title/description; se diferencian o consolidan al migrar.

## Entity: Asset (recurso autoalojado)

Imagen, icono o vídeo movido del CDN de Webflow a `public/assets/`.

| Campo | Tipo | Notas |
|---|---|---|
| `sourceUrl` | string | URL original en `uploads-ssl.webflow.com` |
| `localPath` | string | `/assets/img/...` o `/assets/video/...` |
| `readableName` | string | nombre legible (sin hash Webflow) |
| `format` | enum | `webp` \| `avif` \| `svg` \| `mp4` \| `webm` (+ fallback) |
| `usedIn` | string[] | páginas/artículos donde aparece |

Inventario: 58 assets (98 png, 9 jpg, 6 svg, 2 jpeg entre referencias) + vídeo `For_Wes-transcode.{mp4,webm}`. El manifiesto de descarga/renombrado se genera en la fase de implementación (Fase 6 del plan).

## Entity: Redirect

Correspondencia URL antigua → ruta nueva, permanente (301). Definida en `next.config.mjs` y en el fichero de redirecciones del hosting. Catálogo completo en [contracts/routes.md](./contracts/routes.md).

| Campo | Tipo | Notas |
|---|---|---|
| `source` | string | URL antigua `.html` (case-sensitive) |
| `destination` | string | ruta nueva limpia |
| `permanent` | boolean | siempre `true` (301) |

## Entity: DesignToken

Valor de diseño destilado del `style.css` de Webflow a variable CSS en `globals.css`.

| Grupo | Ejemplos |
|---|---|
| color | `--color-bg`, `--color-text`, `--color-accent`, `--color-nav` |
| tipografía | familias (Montserrat / Source Sans Pro), escala de tamaños, pesos |
| espaciado | escala de `margin`/`padding`, anchos de contenedor |
| breakpoints | los 15 media queries actuales → variables/`@custom-media` |

Regla: los valores se toman **literalmente** del CSS actual para garantizar paridad 1:1.
