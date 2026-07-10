# Implementation Plan: Migración del portfolio Webflow a Next.js

**Branch**: `001-webflow-nextjs-migration` | **Date**: 2026-07-10 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/001-webflow-nextjs-migration/spec.md`

## Summary

Reemplazar la exportación estática de Webflow (15 páginas HTML, `style.css` de 321 KB, `script.js` de ~3,9 MB sobre jQuery) por un sitio **Next.js (App Router) + TypeScript** generado estáticamente (`output: 'export'`), reproduciendo el diseño actual **fiel 1:1**. El blog (6 artículos) pasa a **MDX** como colección de contenido; los 58 assets + vídeo se **autoalojan** y se optimizan; se preserva el **SEO** (metadata por página, redirects 301 de las URLs `.html`, sitemap, robots); y se reimplementan las integraciones (GTM, Typeform, consentimiento de cookies) sin jQuery ni librerías de Webflow. Rediseño y contenido nuevo quedan fuera.

## Technical Context

**Language/Version**: TypeScript 5.x, Node.js 20 LTS

**Primary Dependencies**: Next.js 15 (App Router), React 19, `@next/mdx` + `next-mdx-remote` (o `@content-collections`), `@next/third-parties` (GTM), `next/font` (Montserrat, Source Sans Pro), `next/image`. Sin Tailwind en esta fase (CSS Modules + variables CSS para no alterar el look).

**Storage**: Sistema de archivos — artículos en `content/blog/*.mdx`; sin base de datos.

**Testing**: Verificación manual de paridad visual página a página + Lighthouse (Performance/SEO/A11y ≥ 90). `next build` como gate. Opcional: Playwright para smoke de rutas/redirects.

**Target Platform**: Sitio estático desplegado en Vercel o Netlify; dominio `www.robertosfweb.es`.

**Project Type**: Web application (frontend estático, sin backend propio).

**Performance Goals**: Lighthouse ≥ 90 en Home y artículo; 0 peticiones a `uploads-ssl.webflow.com`; menor peso transferido que el sitio actual (eliminar jQuery + `script.js` de 3,9 MB).

**Constraints**: Paridad visual 1:1 (sin rediseño); SSG puro (sin runtime server) para máxima portabilidad de hosting; 301 en todas las URLs `.html` antiguas; contenido principal renderizado en el HTML servido (SEO).

**Scale/Scope**: ~8 rutas estáticas + 6 artículos; 58 imágenes + 1 vídeo; sitio de una sola persona, bajo tráfico, foco en SEO y captación.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

`.specify/memory/constitution.md` está sin personalizar (plantilla con placeholders). **No hay principios ratificados que impongan gates.** Se adoptan como principios de facto para esta feature, coherentes con el objetivo:

- **Fidelidad primero**: ningún cambio visual deliberado; el diseño actual es la verdad de referencia.
- **Independencia de terceros**: eliminar dependencias de runtime de Webflow/CDN externos.
- **Simplicidad (YAGNI)**: sin build tooling innecesario; SSG estático, sin backend.
- **SEO no negociable**: paridad de metadatos y redirects 301.

Resultado del gate: **PASS** (sin violaciones que justificar → sección Complexity Tracking vacía).

## Project Structure

### Documentation (this feature)

```text
specs/001-webflow-nextjs-migration/
├── plan.md              # Este archivo
├── research.md          # Phase 0 — decisiones técnicas
├── data-model.md        # Phase 1 — entidades (Page, BlogPost, Asset, Redirect)
├── quickstart.md        # Phase 1 — guía de validación end-to-end
├── contracts/
│   ├── routes.md        # Rutas nuevas ↔ URLs antiguas (301) + sitemap
│   ├── blog-frontmatter.schema.md   # Esquema de frontmatter MDX
│   └── page-metadata.md # Metadata SEO por página (title/desc/OG/Twitter)
└── checklists/
    └── requirements.md  # Ya generado en /speckit-specify
```

### Source Code (repository root)

```text
app/
├── layout.tsx                  # <html lang="es">, next/font, GTM, metadata base, CookieConsent
├── page.tsx                    # Home  (← index.html)
├── globals.css                 # Design tokens (variables CSS) + base heredado de Webflow
├── trayectoria/page.tsx        # ← trayectoria.html
├── proyectos/page.tsx          # ← proyectos.html
├── libros-recomendados/page.tsx# ← librosRecomendados.html
├── gestion-deportiva/page.tsx  # ← gestionDeportiva.html
├── blog/
│   ├── page.tsx                # índice deportivo  (← blog.html)
│   └── [slug]/page.tsx         # artículo MDX (generateStaticParams + generateMetadata)
├── marketing/page.tsx          # índice marketing  (← marketing.html)
├── not-found.tsx               # ← error404.html
├── sitemap.ts
└── robots.ts

components/
├── layout/  Nav.tsx  Footer.tsx  Container.tsx  Row.tsx  Col.tsx
├── ui/      Card.tsx  ProgressBar.tsx  ReferencesSlider.tsx  ReferenceCard.tsx
├── seo/     (helpers de metadata)
├── analytics/  CookieConsent.tsx
└── mdx/     MDXComponents.tsx

content/blog/*.mdx               # 6 artículos con frontmatter
lib/  posts.ts  metadata.ts      # carga de posts, helpers de SEO
public/
├── assets/img/*                 # 58 imágenes autoalojadas (WebP/AVIF + fallback)
├── assets/video/For_Wes.mp4/.webm
├── cv/                          # PDF de CV si aplica
├── favicon.ico  icon.png  apple-icon.png  og/*.jpg
next.config.mjs                  # output:'export', redirects 301, mdx
tsconfig.json  package.json  .eslintrc  .prettierrc

legacy/                          # HTML/CSS/JS originales de Webflow (referencia, no desplegado)
```

**Structure Decision**: Web app single-project con App Router. Cada HTML de Webflow mapea a un segmento de ruta (carpeta con `page.tsx`); el blog se colapsa en una ruta dinámica `blog/[slug]` alimentada por `content/blog/*.mdx`. Componentes compartidos reemplazan el marcado repetido (nav/footer/meta) y los widgets jQuery. Los originales se conservan en `legacy/` como referencia de paridad visual.

## Complexity Tracking

> No hay violaciones de constitución que justificar. Sección vacía a propósito.
