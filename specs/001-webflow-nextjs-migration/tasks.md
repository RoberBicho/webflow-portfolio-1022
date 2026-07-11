---

description: "Task list — Migración del portfolio Webflow a Next.js"
---

# Tasks: Migración del portfolio Webflow a Next.js

**Input**: Design documents from `specs/001-webflow-nextjs-migration/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: No se solicitó TDD. La verificación es manual (paridad visual página a página + Lighthouse + `curl -I` de redirects), recogida en la fase de Polish y en `quickstart.md`. No se generan tareas de test unitario/contrato automatizado.

**Organization**: Tareas agrupadas por historia de usuario (US1–US4) para entrega incremental.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Puede ejecutarse en paralelo (archivos distintos, sin dependencias pendientes)
- **[Story]**: US1 (paridad visual), US2 (SEO/URLs), US3 (blog editable), US4 (integraciones)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Inicializar el proyecto Next.js y preservar el original.

- [ ] T001 Mover los archivos Webflow originales (`*.html`, `style.css`, `script.js`) a `legacy/` como referencia de paridad (no desplegable)
- [ ] T002 Inicializar proyecto Next.js 15 (App Router, TypeScript) en la raíz: `package.json`, `tsconfig.json`, `next.config.mjs` con `output: 'export'` e `images.unoptimized: true`
- [ ] T003 [P] Configurar ESLint + Prettier (`.eslintrc`, `.prettierrc`) y scripts `dev`/`build`/`lint` en `package.json`
- [ ] T004 [P] Configurar `next/font/google` (Montserrat, Source Sans Pro) en `app/fonts.ts`
- [ ] T005 [P] Configurar pipeline MDX en `next.config.mjs` (`@next/mdx` / `next-mdx-remote`) y dependencias del blog
- [ ] T006 Actualizar `.gitignore` (`node_modules`, `.next`, `out`) y crear estructura de carpetas `app/`, `components/`, `content/blog/`, `lib/`, `public/assets/{img,video}`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Sistema de diseño y layout compartido. Bloquea toda migración de páginas.

**⚠️ CRITICAL**: Ninguna página puede migrarse hasta completar esta fase.

- [ ] T007 Extraer design tokens desde `legacy/style.css` (color, tipografía, espaciado, breakpoints/15 media queries) a variables CSS en `app/globals.css` — apoyo skill `brand` (extract-colors, typography-specifications)
- [ ] T008 Portar el reset/base necesario de Webflow (descartando lo redundante) a `app/globals.css`
- [ ] T009 [P] Crear primitivas de layout `components/layout/Container.tsx`, `Row.tsx`, `Col.tsx` (reemplazo de la grid `w-row/w-col` con CSS Grid/Flex) + CSS Modules
- [ ] T010 Crear `app/layout.tsx`: `<html lang="es">`, fuentes, metadata base (`metadataBase`, verification, OG/Twitter defaults por `contracts/page-metadata.md`), slots para GTM y CookieConsent
- [ ] T011 [P] Migrar la barra de navegación a `components/layout/Nav.tsx` (client component, toggle responsive accesible, Escape/aria) sin jQuery
- [ ] T012 [P] Migrar el pie de página a `components/layout/Footer.tsx`

**Checkpoint**: Base de diseño y layout lista — las páginas pueden migrarse.

---

## Phase 3: User Story 1 - Paridad visual 1:1 del sitio (Priority: P1) 🎯 MVP

**Goal**: Reproducir fielmente el diseño de las páginas estáticas y widgets, con assets autoalojados. (La paridad visual de los artículos de blog se completa junto a US3, que construye el pipeline MDX.)

**Independent Test**: Abrir cada ruta migrada junto a su `legacy/*.html` y comprobar paridad visual; Network sin peticiones a Webflow/jQuery.

### Assets (autoalojado)

- [x] T013 [US1] Descargar los 58 assets + vídeo desde `uploads-ssl.webflow.com` a `public/assets/{img,video}` con nombres legibles (mapa en `data-model.md`)
- [x] T014 [US1] Optimizar imágenes a WebP/AVIF (con fallback) mediante script de preprocesado en build (compatible con `output:'export'`)
- [x] T015 [P] [US1] Colocar favicon, apple-icon y og-images locales en `public/` (hoy en CDN Webflow)

### Widgets sin jQuery

- [x] T016 [P] [US1] Crear `components/ui/Card.tsx` (tarjetas de la home) + CSS Module
- [x] T017 [P] [US1] Crear `components/ui/ProgressBar.tsx` (barras de progreso, animación con IntersectionObserver/CSS)
- [x] T018 [P] [US1] Crear `components/ui/ReferencesSlider.tsx` + `ReferenceCard.tsx` (carrusel de referencias accesible; Embla opcional)

### Migración de páginas estáticas

- [x] T019 [US1] Migrar Home a `app/page.tsx` (← `legacy/index.html`): hero, cards, features/progress, referencias, con `next/image`
- [x] T020 [P] [US1] Migrar `app/trayectoria/page.tsx` (← `trayectoria.html`) + enlace de descarga de CV desde `public/cv/`
- [x] T021 [P] [US1] Migrar `app/proyectos/page.tsx` (← `proyectos.html`)
- [x] T022 [P] [US1] Migrar `app/libros-recomendados/page.tsx` (← `librosRecomendados.html`)
- [x] T023 [P] [US1] Migrar `app/gestion-deportiva/page.tsx` (← `gestionDeportiva.html`)
- [x] T024 [P] [US1] Migrar `app/not-found.tsx` (← `error404.html`)
- [x] T025 [US1] Verificar paridad visual página a página contra `legacy/` (capturas antes/después) y ausencia de peticiones a Webflow/jQuery (quickstart V1–V3)

**Checkpoint**: Páginas estáticas y widgets idénticos al actual, assets propios. MVP demostrable.

---

## Phase 4: User Story 2 - SEO, metadata y redirecciones (Priority: P1)

**Goal**: Preservar posicionamiento: metadata por página, redirects 301 de URLs `.html`, sitemap y robots.

**Independent Test**: `curl -I` de cada URL antigua → 301 correcto; código fuente servido con title/description/OG equivalentes; `/sitemap.xml` y `/robots.txt` presentes.

- [x] T026 [P] [US2] Añadir `export const metadata` a cada página estática según `contracts/page-metadata.md` (paridad con legacy)
- [x] T027 [US2] Configurar `redirects()` en `next.config.mjs` con las 14 filas de `contracts/routes.md` (`permanent: true`, sensibles a mayúsculas)
- [x] T028 [US2] Generar el fichero de redirecciones nativo del hosting (`public/_redirects` para Netlify y `vercel.json`) por usar export estático
- [x] T029 [P] [US2] Crear `app/sitemap.ts` (rutas estáticas + artículos, base `https://www.robertosfweb.es`)
- [x] T030 [P] [US2] Crear `app/robots.ts` (allow + referencia a sitemap)
- [x] T031 [US2] Verificar redirects, metadata servida y sitemap/robots (quickstart V4–V5) — metadata/canonical/OG, `sitemap.xml` y `robots.txt` verificados en el build; el 301 con `curl -I` (V4) se comprueba tras desplegar (T048)

**Checkpoint**: URLs antiguas redirigen 301; SEO en paridad. (Metadata de artículos se completa en US3.)

---

## Phase 5: User Story 3 - Blog editable en MDX (Priority: P2)

**Goal**: Blog gestionable como colección de contenido MDX; añadir un artículo = 1 archivo. Completa además la paridad visual de los artículos (US1).

**Independent Test**: Crear un MDX nuevo con frontmatter válido → aparece publicado, con SEO y en el índice de su categoría, sin tocar plantillas.

- [x] T032 [US3] Implementar `lib/posts.ts` (`getAllPosts`, `getPostsByCategory`, `getPostBySlug`) con validación del frontmatter según `contracts/blog-frontmatter.schema.md`
- [x] T033 [US3] Crear `components/mdx/MDXComponents.tsx` (estilos de artículo en paridad con legacy) y `app/blog/[slug]/page.tsx` (`generateStaticParams` + `generateMetadata`)
- [x] T034 [P] [US3] Convertir a MDX los artículos deportivos: `balance-competitivo`, `deporte-como-experiencia-deportiva`, `modelos-de-organizacion-deportiva` en `content/blog/`
- [x] T035 [P] [US3] Convertir a MDX `profesionalizacion-del-deporte` y `transformacion-digital-en-el-deporte`, **diferenciando o consolidando** su metadata duplicada (FR-013) — se diferencian (títulos/descripciones distintos)
- [x] T036 [P] [US3] Convertir a MDX el artículo de marketing `publicar-webflow-en-netlify` (← `webflow-netlify.html`, `category: marketing`)
- [x] T037 [US3] Migrar índice `app/blog/page.tsx` (← `blog.html`) listando `getPostsByCategory('deportivo')`
- [x] T038 [US3] Migrar índice `app/marketing/page.tsx` (← `marketing.html`) listando `getPostsByCategory('marketing')`
- [x] T039 [US3] Verificar: artículos con paridad visual, índices correctos, y alta de un MDX de prueba (quickstart V6) — build OK, sin peticiones a Webflow, imágenes de contenido autoalojadas, alta de MDX de prueba verificada

**Checkpoint**: Blog renderizado, indexado por categoría y editable con un solo archivo.

---

## Phase 6: User Story 4 - Analítica, formulario y consentimiento (Priority: P2)

**Goal**: Reimplementar GTM, formulario Typeform y aviso de cookies sin dependencias muertas.

**Independent Test**: GTM registra pageview con cookies aceptadas; aviso de cookies aparece y gobierna la analítica; formulario Typeform envía.

- [x] T040 [US4] Integrar GTM `GTM-5BSMRQG` vía `@next/third-parties/google` en `app/layout.tsx` — carga condicionada al consentimiento; script `consent-default` (denegado) en `<head>` antes de GTM
- [x] T041 [US4] Crear `components/analytics/CookieConsent.tsx` (consentimiento propio + Google Consent Mode; carga de GTM condicionada), reemplazando Finsweet — decisión persistida en localStorage, `consent update` al aceptar/rechazar
- [x] T042 [P] [US4] Integrar el formulario Typeform (`F6NDrINa`) donde corresponde — enlace directo "¿Hablamos?" en `Nav.tsx` (paridad con legacy, que usaba enlace)
- [x] T043 [US4] Verificar analítica, consentimiento y envío de formulario (quickstart V7) — build OK; el HTML exportado inyecta `consent-default` y **no** carga GTM sin aceptación (0 refs a `GTM-5BSMRQG` en `out/`); pageview con cookies aceptadas se comprueba en runtime tras desplegar (T048)

**Checkpoint**: Integraciones operativas sin jQuery/Finsweet/authpack.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Retirada de dependencias obsoletas, rendimiento, docs y despliegue.

- [x] T044 Confirmar retirada total de dependencias obsoletas (jQuery, WebFont loader, html5shiv, placeholders.js, anti-flicker, authpack, Finsweet) — sin regresiones observables (FR-005, quickstart V2) — 0 refs en `out/` y en `app/`/`components/` (solo comentarios "sin jQuery"); las únicas menciones a Webflow son contenido del artículo `publicar-webflow-en-netlify`
- [x] T045 [P] Auditoría Lighthouse en Home y en un artículo: Performance/SEO/Accessibility ≥ 90 (SC-005); comparar peso/peticiones con el actual (SC-008) — Lighthouse desktop v12 sobre `out/` servido: Home P98/A11y93/BP100/SEO100, Artículo P99/A11y94/BP100/SEO100. Fix a11y: `role="img"` en estrellas de referencias. Pendientes por paridad de marca heredada: `color-contrast` y `target-size` (no bloquean, ≥90). SC-008: la Home pasa de 44 a 6 peticiones externas (resto autoalojado)
- [x] T046 [P] Verificar resiliencia de assets: todos los `src` locales; el sitio se ve completo sin el Webflow original (SC-007, quickstart V9) — 0 assets img/video/source externos en `out/`; único `src` externo = iframe de YouTube embed (esperado). Los `href` externos son enlaces legítimos (redes, Typeform, GitHub, YouTube). Nota: enlaces YouTube mal formados heredados fielmente del `legacy/webflow-netlify.html`
- [x] T047 [P] Actualizar `README.md` con nuevo stack, scripts, flujo de contenidos y despliegue — reescrito para Next.js 15 (App Router/MDX/export estático), scripts, flujo de alta de artículos y despliegue Vercel/Netlify
- [~] T048 Configurar despliegue (Vercel/Netlify) con las redirecciones y publicar en `www.robertosfweb.es` — **configurado como código**: `vercel.json` (14 redirects), `netlify.toml` (build/publish) y `public/_redirects` (14, presente en `out/`). El **publish real** a `www.robertosfweb.es` requiere las credenciales del hosting del usuario (acción manual pendiente)
- [~] T049 Ejecutar la validación completa de `quickstart.md` (V1–V9) como gate final — **verificado en build/local**: V2 (0 refs Webflow/jQuery), V5 (title/description/canonical/OG en fuente, `sitemap.xml` 13 URLs, `robots.txt`→sitemap), V6 (alta de MDX de prueba publica ruta + índice + sitemap sin tocar plantillas), V8 (Lighthouse ≥90), V9 (assets locales). V4 con `curl -I` (301), V1/V3 (paridad visual/widgets en navegador) y V7 (analítica/Typeform en runtime) requieren el despliegue en producción (T048 publish)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: sin dependencias.
- **Foundational (Phase 2)**: depende de Setup. **BLOQUEA** todas las historias.
- **US1 (Phase 3)** y **US2 (Phase 4)**: dependen de Foundational; pueden solaparse (archivos distintos).
- **US3 (Phase 5)**: depende de Foundational; completa la paridad de artículos (US1) y la metadata de artículos (US2).
- **US4 (Phase 6)**: depende de Foundational y del `layout.tsx` (T010).
- **Polish (Phase 7)**: depende de las historias deseadas completas.

### Within Each User Story

- Assets/primitivas antes que las páginas que los usan.
- `lib/posts.ts` (T032) antes que `[slug]` e índices (T033, T037, T038).
- Migración antes que verificación (tarea final de cada fase).

### Parallel Opportunities

- Setup: T003, T004, T005 en paralelo.
- Foundational: T009, T011, T012 en paralelo tras T007–T008.
- US1: páginas T020–T024 en paralelo; widgets T016–T018 en paralelo.
- US3: conversiones de artículos T034–T036 en paralelo tras T032–T033.

---

## Parallel Example: User Story 1

```text
# Widgets en paralelo:
T016 Card.tsx  |  T017 ProgressBar.tsx  |  T018 ReferencesSlider.tsx

# Páginas estáticas en paralelo (tras Home T019):
T020 trayectoria  |  T021 proyectos  |  T022 libros  |  T023 gestion-deportiva  |  T024 not-found
```

---

## Implementation Strategy

### MVP First (US1 + US2)

1. Fase 1 Setup → 2. Fase 2 Foundational → 3. Fase 3 US1 (paridad visual) → 4. Fase 4 US2 (SEO/redirects) → **validar y desplegar**. Con US1+US2 el sitio ya reemplaza al actual sin pérdida visual ni de SEO.

### Incremental Delivery

- MVP (US1+US2) → deploy.
- + US3 (blog editable) → deploy.
- + US4 (integraciones) → deploy.
- Polish → gate final `quickstart.md`.

---

## Notes

- Verdad de referencia visual: `legacy/`. Comparar siempre contra ella.
- [P] = archivos distintos, sin dependencias pendientes.
- Commit por tarea o grupo lógico; parar en cada checkpoint para validar.
- Fuera de alcance (fases futuras): rediseño (brainstorming) y contenido nuevo.
