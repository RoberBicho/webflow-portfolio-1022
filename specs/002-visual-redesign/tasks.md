---

description: "Task list — Rediseño visual del portfolio"
---

# Tasks: Rediseño visual del portfolio — "del parqué a la dirección"

**Input**: Design documents from `/specs/002-visual-redesign/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: No se generan tareas de test unitario (no hay framework de test en el repo ni se pidió TDD). La verificación es por `quickstart.md`: `next build` limpio, Lighthouse ≥90 y checklist de no-regresión.

**Organization**: tareas agrupadas por user story para implementación y validación independientes.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: paralelizable (archivos distintos, sin dependencias pendientes)
- **[Story]**: US1–US4 (mapea a las user stories del spec)
- Rutas de archivo exactas incluidas en cada tarea

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: preparar rama, fuentes y línea base de medición.

- [X] T001 Crear la rama `002-visual-redesign` desde `main` (o desde la rama de trabajo actual) para aislar el rediseño
- [ ] T002 ⚠️ MANUAL Capturar línea base de Lighthouse (Performance/SEO/Accesibilidad) de la home y de un artículo del blog y anotarla en `specs/002-visual-redesign/quickstart.md` (sección F) como referencia previa — tabla preparada, requiere navegador
- [X] T003 [P] Seleccionar y cargar las familias de producción en `app/fonts.ts`: display grotesca (`--font-display`), serif editorial (`--font-editorial`) y monospace de utilidad (`--font-mono`) vía `next/font`, con solo los pesos usados; mantener Source Sans 3 como `--font-body` (research R1)
- [X] T004 [P] Documentar las familias elegidas y su modo de carga autoalojada en `README.md` y en `specs/002-visual-redesign/contracts/design-tokens.md` (FR-015)

**Checkpoint**: rama lista, fuentes disponibles como variables CSS, línea base registrada.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: el **sistema de diseño** — tokens, temas y tipografía — del que dependen TODAS las user stories.

**⚠️ CRITICAL**: ninguna user story puede empezar hasta completar esta fase.

- [X] T005 Reescribir `app/globals.css` como sistema de tokens: paleta de color en `:root` (tema claro) según `contracts/design-tokens.md`, más escala tipográfica, escala de espaciado (`--space-*`, `--gutter`), radios, sombras y duraciones de movimiento (`--motion-*`)
- [X] T006 Añadir en `app/globals.css` los overrides de color de tema oscuro en `@media (prefers-color-scheme: dark)` y reafirmarlos en `:root[data-theme="dark"]` / `:root[data-theme="light"]` (patrón token-level, research R2)
- [X] T007 Conectar las variables de fuente en `app/layout.tsx` (clases de `montserrat`/`sourceSans` → nuevas familias display/editorial/body/mono) sin tocar el bloque de Consent Mode, metadata ni `CookieConsent`
- [X] T008 Definir en `app/globals.css` los estilos base tipográficos por rol (display, editorial serif, body ~65ch, utility versalitas/mono) y el reset de foco visible global (`:focus-visible`) usando tokens
- [X] T009 Añadir en `app/globals.css` el bloque `@media (prefers-reduced-motion: reduce)` que anula transiciones/animaciones globalmente (base de FR-009, refinado en US4)
- [X] T010 Verificar contraste AA de los pares clave de la paleta (ink/paper, ink-2/paper, on-deep/deep, accent como enlace) en ambos temas; ajustar tokens en `app/globals.css` si algún par no llega a AA (FR-002)

**Checkpoint**: sistema de tokens y temas operativo; `next build` verde con `legacy-ui.css` aún conviviendo. Las user stories pueden empezar.

---

## Phase 3: User Story 1 - Marca propia percibida en la home (Priority: P1) 🎯 MVP

**Goal**: la home deja de parecer plantilla y comunica la identidad "deporte↔negocio" con paleta propia, jerarquía y cifras.

**Independent Test**: abrir solo la home; sin colores heredados, con contraste display↔cuerpo, hero con datos en vez de muro de texto, coherente en tema claro y oscuro.

- [X] T011 [P] [US1] Rediseñar `components/layout/Nav.tsx` + `Nav.module.css` con el nuevo sistema (color, tipografía, CTA ámbar), conservando la lógica de menú responsive y accesibilidad de 001
- [X] T012 [P] [US1] Rediseñar `components/layout/Footer.tsx` + `Footer.module.css` con tokens y tipografía nueva
- [X] T013 [P] [US1] Reformular `components/ui/Card.tsx` + `Card.module.css`: añadir índice (01/02/03), limitar a ≤4 etiquetas contenidas y reescalar texto (contract: component-inventory)
- [X] T014 [US1] Reformular `components/ui/HeroVideo.tsx` + `HeroVideo.module.css`: capa petróleo sobre el vídeo, composición de titular + roles; dejar huecos para cifras (estáticas por ahora; el conteo llega en US4)
- [X] T015 [US1] Rediseñar `app/page.tsx`: nueva composición del hero (titular + roles + cifras estáticas), reordenar y jerarquizar las secciones (intro deporte/negocio, "qué ofrezco" con `Card`, "sobre mí"), conservando el contenido textual e imágenes existentes (FR-011)
- [X] T016 [US1] Migrar las clases de sección de la home desde `app/legacy-ui.css` a CSS Modules propios (p.ej. `app/page.module.css`) y **eliminar** de `legacy-ui.css` las clases ya reemplazadas (research R3)
- [X] T017 [US1] Verificación de la home: `grep -rniE "#424549|#1f6fff|#da485a" app components` sin resultados en lo tocado; revisar jerarquía y ambos temas (quickstart A/B para la home)

**Checkpoint**: home totalmente rediseñada y desplegable como MVP.

---

## Phase 4: User Story 2 - Sistema coherente en todas las páginas (Priority: P1)

**Goal**: aplicar el mismo sistema a todas las páginas restantes y retirar por completo la piel heredada.

**Independent Test**: recorrer todas las páginas y comprobar tipografía, color, componentes (nav/pie) y ritmo compartidos; un artículo hereda el estilo sin ajustes propios.

- [X] T018 [P] [US2] Rediseñar `app/trayectoria/page.tsx` con el sistema (estructura y estilo; el detalle "hoja de récords" llega en US3) + su CSS Module
- [X] T019 [P] [US2] Rediseñar `app/proyectos/page.tsx` con el sistema + su CSS Module
- [X] T020 [P] [US2] Rediseñar `app/marketing/page.tsx` (índice blog marketing) con el sistema + su CSS Module
- [X] T021 [P] [US2] Rediseñar `app/gestion-deportiva/page.tsx` con el sistema + su CSS Module
- [X] T022 [P] [US2] Rediseñar `app/libros-recomendados/page.tsx` con el sistema + su CSS Module
- [X] T023 [P] [US2] Rediseñar `app/blog/page.tsx` (índice de blog) y el listado de artículos con el sistema
- [X] T024 [US2] Rediseñar `app/blog/[slug]/page.tsx` y aplicar estilos editoriales en `components/mdx/MDXComponents.tsx` (h1..h6, blockquote, code, img) para el cuerpo de artículos (FR-003)
- [X] T025 [P] [US2] Rediseñar `app/not-found.tsx` (404) con el sistema
- [X] T026 [US2] Crear `components/ui/SectionHeader.tsx` (eyebrow + title + kicker) y usarlo en las páginas para unificar cabeceras de sección (contract: component-inventory)
- [X] T027 [US2] Retirar las clases restantes de `app/legacy-ui.css`, **eliminar el archivo** y quitar `import './legacy-ui.css'` de `app/layout.tsx` (research R3)
- [X] T028 [US2] Simplificar/retirar el grid `.container/.row/.col-*` de `app/globals.css` y los componentes `Container/Row/Col` donde ya se usen layouts flex/grid con `gap`
- [X] T029 [US2] Verificación de coherencia: recorrer las 10+ rutas en tema claro y oscuro; `grep` de colores heredados sin resultados en todo `app`/`components` (SC-001, SC-002, SC-003)

**Checkpoint**: todo el sitio comparte el sistema; `legacy-ui.css` eliminado.

---

## Phase 5: User Story 3 - Recursos reformulados como datos (Priority: P2)

**Goal**: sustituir barras de progreso, estrellas y nube de tags por formatos editoriales con criterio.

**Independent Test**: no queda ninguna barra porcentual ni estrella; trayectoria como récords y referencias como citas editoriales, conservando la información.

- [X] T030 [P] [US3] Crear `components/ui/RecordList.tsx` + `RecordRow` + su CSS Module (fila periodo · hito · disciplina) según `data-model.md` (RecordEntry)
- [X] T031 [US3] Sustituir las barras de `ProgressBar` por `RecordList` en `app/trayectoria/page.tsx` y en la sección de fortalezas de `app/page.tsx`; **eliminar** `components/ui/ProgressBar.tsx` + `ProgressBar.module.css` (FR-006)
- [X] T032 [US3] Reformular las referencias a citas editoriales sin estrellas: crear `components/ui/Quote.tsx` (o `QuoteList`) con cita en serif + autoría; actualizar `app/page.tsx`; **eliminar** el campo `stars` de `components/ui/ReferenceCard.tsx` y retirar la valoración de `components/ui/ReferencesSlider.tsx` (data-model §6)
- [X] T033 [US3] Cifras del hero (10+/110%/2) y años/hitos de la hoja de récords **confirmados con el cliente** (2026-07-12): se dan por válidos; años de récords derivados de la trayectoria real
- [X] T034 [US3] Verificación: no existen barras de progreso porcentuales ni estrellas en el sitio; tarjetas con índice y ≤4 tags (SC-004, quickstart C)

**Checkpoint**: recursos-cliché eliminados y reformulados.

---

## Phase 6: User Story 4 - Experiencia viva, sobria y accesible (Priority: P2)

**Goal**: movimiento expresivo con un momento orquestado y microinteracciones, siempre accesible y desactivable.

**Independent Test**: carga con momento orquestado y revelados; con `prefers-reduced-motion` no hay animación y el contenido está completo; teclado con foco visible.

- [X] T035 [P] [US4] Crear `components/ui/Reveal.tsx`: wrapper con `IntersectionObserver` que revela una vez (opacidad + translate corto) y se auto-desconecta; estado final visible si no hay JS (research R4)
- [X] T036 [P] [US4] Crear `components/ui/StatFigure.tsx`: conteo único al entrar en viewport con `requestAnimationFrame`; con movimiento reducido muestra el valor final estático
- [X] T037 [US4] Integrar `StatFigure` en las cifras del hero (`app/page.tsx` / `HeroVideo`) e implementar el momento orquestado de carga (secuencia CSS escalonada de titular/roles/cifras, una sola vez)
- [X] T038 [US4] Aplicar `Reveal` a las secciones principales de la home y del resto de páginas para revelados al scroll
- [X] T039 [P] [US4] Añadir microinteracciones en CSS: hover eleva tarjetas + borde ámbar (`Card`), subrayado que crece en enlaces; usar `--motion-fast` y tokens
- [X] T040 [US4] Auditar y garantizar `:focus-visible` en todos los interactivos (nav, CTA, enlaces, `Reveal`/toggle) (FR-010, SC-008)
- [X] T041 [US4] Refinar el bloque `prefers-reduced-motion` para cubrir Reveal, StatFigure y la carga del hero mostrando estados finales (FR-009, SC-007)
- [X] T042 [P] [US4] (Opcional) Crear `components/ui/ThemeToggle.tsx` con persistencia en `localStorage` y script anti-flash inline en `<head>` de `app/layout.tsx` (research R2)
- [X] T043 [US4] Verificación de movimiento/accesibilidad: momento orquestado una vez, reduced-motion sin animaciones, teclado con foco visible (quickstart D)

**Checkpoint**: experiencia con movimiento expresivo y accesible.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: no-regresión, rendimiento y cierre.

- [X] T044 Ejecutar la checklist de no-regresión de la migración 001 (quickstart E): redirects 301 (`/blog.html`, `/gestionDeportiva.html`, `/librosRecomendados.html`), metadatos/OG/Twitter por página, `/sitemap.xml` y `/robots.txt`, gating de Consent Mode, apertura de Typeform, y cero peticiones a CDN de Webflow o de fuentes en runtime (FR-012, SC-006)
- [X] T045 Lighthouse ejecutado (2026-07-12, incógnito). Home **escritorio**: Rendimiento 94 · Accesibilidad 95 · Prácticas 96 · SEO 92. Home **móvil**: Rendimiento 87 · Accesibilidad 95 · Prácticas 100 · SEO 100. Accesibilidad ≥90 en ambos tras corregir el contraste de `--color-ink-3` (light `#8a857a`→`#6a655a`, dark `#7e7a70`→`#8f8b80`; AA en paper/paper-2/paper-3 verificado por cálculo). **Nota SC-005**: Rendimiento móvil = 87 (< umbral 90; causa: descarga eager del vídeo de fondo del hero ~1,35 MB) — **aceptado por el cliente**; el resto de categorías ≥90
- [X] T046 [P] Comprobar ausencia de scroll horizontal del body en 360px, 768px y 1280px en todas las páginas (FR-014, SC-009)
- [X] T047 [P] `grep -rniE "#424549|#1f6fff|#da485a" app components` final: sin resultados en todo el proyecto (SC-002)
- [X] T048 [P] Retirar código muerto: componentes/estilos no usados tras la retirada (ProgressBar, stars, grid legacy), imports huérfanos; `next build` y `next lint` limpios
- [X] T049 Revisión cualitativa con el cliente (2026-07-12): percepción aprobada (profesional/sobria, relato deporte↔negocio). Ajuste solicitado: iconos de tarjeta recoloreados a ámbar de marca (antes negro) para más contraste — aplicado en `Card` vía máscara CSS tintada, adaptativa a claro/oscuro
- [ ] T050 ⚠️ MANUAL Ejecutar la guía completa `specs/002-visual-redesign/quickstart.md` (A–F) como validación final — partes automatizables (build, grep de color, lint) ✓; verificación visual/navegador pendiente

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: sin dependencias — puede empezar ya.
- **Foundational (Phase 2)**: depende de Setup — **BLOQUEA** todas las user stories.
- **User Stories (Phase 3–6)**: dependen de Foundational. US1 es el MVP; US2 usa componentes compartidos de US1 (Nav/Footer/Card); US3 y US4 refinan sobre US1/US2.
- **Polish (Phase 7)**: depende de que las user stories deseadas estén completas.

### User Story Dependencies

- **US1 (P1)**: tras Foundational. Incluye Nav/Footer/Card compartidos → habilita al resto.
- **US2 (P1)**: tras Foundational; reutiliza Nav/Footer/Card de US1 (hacer US1 antes reduce retrabajo). Independientemente testable por página.
- **US3 (P2)**: tras US1/US2 (opera sobre páginas ya rediseñadas: trayectoria, home, referencias).
- **US4 (P2)**: tras US1/US2; el movimiento es una capa aditiva que degrada con elegancia, no bloquea el contenido.

### Within Each User Story

- Componentes compartidos antes que su uso en páginas.
- Migrar sección a CSS Module y **eliminar** su clase legacy en el mismo paso (mantener build verde).
- Verificación al cierre de cada story (tarea de "Verificación").

### Parallel Opportunities

- Setup: T003 y T004 en paralelo.
- US1: T011, T012, T013 en paralelo (archivos distintos); T014→T015→T016 secuenciales.
- US2: T018–T023 y T025 en paralelo (páginas independientes); T027/T028 tras completar las páginas.
- US3: T030 en paralelo con el resto; T031/T032 tras existir `RecordList`/`Quote`.
- US4: T035, T036, T039, T042 en paralelo; T037/T038 dependen de T035/T036.
- Polish: T046, T047, T048 en paralelo.

---

## Parallel Example: User Story 2

```bash
# Rediseño de páginas independientes en paralelo:
Task: "Rediseñar app/proyectos/page.tsx con el sistema + su CSS Module"
Task: "Rediseñar app/gestion-deportiva/page.tsx con el sistema + su CSS Module"
Task: "Rediseñar app/libros-recomendados/page.tsx con el sistema + su CSS Module"
Task: "Rediseñar app/not-found.tsx (404) con el sistema"
```

---

## Implementation Strategy

### MVP First (User Story 1)

1. Phase 1 Setup → 2. Phase 2 Foundational (sistema de tokens/temas/fuentes) → 3. Phase 3 US1 (home) → **PARAR y VALIDAR** la home aislada (quickstart A/B) → desplegar/demostrar.

### Incremental Delivery

1. Setup + Foundational → base lista.
2. US1 (home) → validar → demo (MVP).
3. US2 (resto de páginas + retirada de legacy) → validar → demo.
4. US3 (récords, citas, tarjetas) → validar → demo.
5. US4 (movimiento accesible) → validar → demo.
6. Polish (no-regresión + Lighthouse) → release.

Cada story añade valor sin romper las anteriores.

---

## Notes

- No hay tareas de test unitario por decisión del proyecto (sin framework de test); la validación es por `quickstart.md`.
- Regla de oro anti-regresión: **no tocar** `lib/seo.ts`, `lib/posts.ts`, `app/sitemap.ts`, `app/robots.ts`, la config de redirects ni el bloque de Consent Mode / `CookieConsent` (FR-012).
- `[P]` = archivos distintos, sin dependencias pendientes.
- Commit tras cada tarea o grupo lógico; parar en cada checkpoint para validar la story de forma independiente.
