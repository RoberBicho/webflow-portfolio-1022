# Phase 0 — Research & Decisiones técnicas

Feature: Migración del portfolio Webflow a Next.js. Todas las incógnitas del Technical Context quedan resueltas aquí.

## D1. Framework y modo de render

- **Decisión**: Next.js 15 (App Router) con `output: 'export'` (SSG puro, HTML estático).
- **Rationale**: El sitio es 100% contenido con SEO por página; SSG da HTML rastreable, cero runtime server (hosting portable en Vercel/Netlify/estático), y `generateMetadata`/`generateStaticParams` cubren metadata y rutas dinámicas del blog. Encaja con el perfil dev del usuario (React).
- **Alternativas**: SPA Vite+React (SEO débil, descartado por spec US2); Astro (excelente pero el usuario eligió React/Next); Next SSR/ISR (innecesario, no hay datos dinámicos).

## D2. Blog / contenido

- **Decisión**: Artículos en `content/blog/*.mdx` con frontmatter; render vía `@next/mdx` o `next-mdx-remote`. Carga/listado con un `lib/posts.ts` que lee el filesystem en build.
- **Rationale**: Cumple FR-009/FR-010 y SC-006 (añadir artículo = 1 archivo, sin tocar plantillas). MDX permite incrustar componentes React en artículos si hiciera falta, manteniendo Markdown simple para el 99% del contenido.
- **Alternativas**: CMS headless (Sanity/Contentful) — sobredimensionado para 6 artículos y añade dependencia externa; JSON/HTML manual — peor DX editorial.

## D3. Estilos y sistema de diseño

- **Decisión**: CSS Modules por componente + **variables CSS globales** (design tokens) en `globals.css`. **Sin Tailwind** en esta fase.
- **Rationale**: La paridad 1:1 exige portar valores exactos del `style.css` de Webflow; introducir Tailwind ahora arriesgaría desviaciones visuales y reescritura masiva. Los tokens (color, tipografía, espaciado, breakpoints — 15 media queries) se extraen del CSS actual. Tailwind/rediseño se podrá evaluar en la fase de brainstorming.
- **Alternativas**: Portar `style.css` tal cual (mantiene el caos de 2.432 selectores y clases sin semántica); CSS-in-JS runtime (peor para SSG estático).
- **Apoyo**: skill `brand` (`extract-colors`, `typography-specifications`, `color-palette-management`) para documentar la paleta/tipografía destiladas.

## D4. Fuentes

- **Decisión**: `next/font/google` para **Montserrat** y **Source Sans Pro** (self-hosted en build, sin FOUT, sin petición a googleapis).
- **Rationale**: Sustituye al WebFont loader por CDN (FR-005); mejora rendimiento y privacidad; `font-display: swap`.
- **Alternativas**: Mantener WebFont loader (dependencia externa, peor CLS).

## D5. Imágenes y vídeo (autoalojado)

- **Decisión**: Descargar los 58 assets (98 png, 9 jpg, 6 svg, 2 jpeg) + vídeo (`For_Wes-transcode.mp4/.webm`) a `public/assets/`. Servir imágenes con `next/image`. Como `output:'export'` deshabilita el optimizador on-demand, se **preoptimizan en build** (conversión a WebP/AVIF con un loader estático o script de preprocesado) o se usa `images.unoptimized:true` sirviendo WebP preconvertidos.
- **Rationale**: FR-002/FR-003, SC-002/SC-007. Rompe la dependencia del CDN de Webflow y reduce peso.
- **Alternativas**: Mantener en CDN Webflow (rechazado por el usuario y por SC-007); optimizador Next on-demand (incompatible con export estático puro).
- **Nota**: nombres legibles (p. ej. `yo-player.png` en vez del hash de Webflow); mapa de renombrado en `data-model.md`.

## D6. Widgets interactivos sin jQuery

- **Decisión**: Reimplementar en React accesible:
  - **Nav responsive**: componente client con toggle de menú (`useState`), roles/aria, cierre con Escape.
  - **Slider de referencias**: componente propio ligero o **Embla Carousel** (una dep pequeña, sin jQuery) si el comportamiento actual lo requiere.
  - **Barras de progreso**: `ProgressBar` con anchura por prop; animación con CSS/IntersectionObserver.
  - **Cards**: componentes de presentación puros.
- **Rationale**: FR-004; elimina jQuery y `script.js` de Webflow.
- **Alternativas**: Portar Webflow.js (mantiene 3,9 MB y jQuery — rechazado).

## D7. Analítica y consentimiento

- **Decisión**: GTM `GTM-5BSMRQG` vía `@next/third-parties/google` (`<GoogleTagManager>`). Consentimiento con componente propio `CookieConsent` (o `vanilla-cookieconsent`) integrado con Google Consent Mode; carga de GTM condicionada a la aceptación.
- **Rationale**: FR-011/FR-012; sustituye Finsweet cookie-consent por solución propia ligera; mantiene la medición actual sin recablear GTM.
- **Alternativas**: Mantener Finsweet (dependencia CDN externa — FR-005 pide retirarla).

## D8. Formulario de contacto

- **Decisión**: Mantener **Typeform** (`form.typeform.com/to/F6NDrINa`) mediante embed oficial (`@typeform/embed-react`) o enlace directo.
- **Rationale**: FR-011 / asunción de no construir backend propio.
- **Alternativas**: Formulario propio + servicio de email (fuera de alcance).

## D9. Rutas, redirecciones y SEO

- **Decisión**: Rutas limpias (sin `.html`); redirects **301** de cada URL antigua en `next.config.mjs` (`redirects()` con `permanent:true`), incluyendo variantes con mayúsculas (`/librosRecomendados.html`, `/gestionDeportiva.html`). `app/sitemap.ts` y `app/robots.ts`; canonical a `https://www.robertosfweb.es`. Metadata por página con `generateMetadata`.
- **Rationale**: FR-006/FR-007/FR-008, US2. Con `output:'export'`, si el hosting no ejecuta `redirects()` de Next se añadirá `_redirects` (Netlify) o `vercel.json` equivalente. Se documenta el mapa en `contracts/routes.md`.
- **Nota**: resolver el SEO duplicado de los dos artículos "transformación digital" (FR-013): consolidar en uno con 301 del otro, o diferenciar metadatos. Decisión concreta en `/speckit-tasks`/implementación tras revisar ambos cuerpos.

## D10. Dependencias a eliminar (confirmación)

- jQuery 3.5.1, `script.js` (Webflow.js), WebFont loader, html5shiv (IE8), placeholders.js (IE9), anti-flicker de Google Optimize (discontinuado), **authpack** (verificar en `legacy/` que no da funcionalidad viva antes de retirar — asunción: resto muerto), Finsweet cookie-consent.
- **Rationale**: FR-005. Cada retirada se valida abriendo el sitio y comprobando que no rompe comportamiento observable.

## Riesgos y mitigaciones

- **Deriva visual** al portar CSS → mitigar comparando página a página contra `legacy/` (capturas antes/después) y extrayendo tokens exactos.
- **Optimización de imágenes en export estático** → preconvertir en build; validar que no hay `next/image` con optimizador on-demand.
- **Redirects en hosting estático** → generar el fichero de redirecciones nativo del proveedor además de `next.config`.
- **authpack en uso** → si al retirarlo se detecta pérdida de función, reevaluar (asunción documentada en spec).
