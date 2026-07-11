# Implementation Plan: Rediseño visual del portfolio — "del parqué a la dirección"

**Branch**: `002-visual-redesign` | **Date**: 2026-07-11 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/002-visual-redesign/spec.md`

> Nota: la rama git activa sigue siendo `001-webflow-nextjs-migration`; el trabajo del rediseño se realizará en una rama propia `002-visual-redesign` creada antes de implementar. El directorio de feature es la fuente de verdad (`.specify/feature.json`).

## Summary

Sustituir la piel heredada de la plantilla Webflow por un **sistema de diseño propio** (concepto "del parqué a la dirección de negocio"), aplicado de forma coherente a todas las páginas del proyecto Next.js ya migrado. El enfoque técnico: **reescribir la capa de estilo** —tokens en `globals.css`, retirada progresiva de `legacy-ui.css`, y CSS Modules por componente— sin tocar la capa de datos/SEO/analítica de la migración 001. Se introduce un sistema tipográfico de 4 roles (display grotesca, serif editorial, cuerpo humanista, utilidad monospace) autoalojado con `next/font`, temas claro/oscuro por tokens CSS, componentes reformulados (récords en lugar de barras, citas editoriales sin estrellas, tarjetas con índice) y una capa de movimiento expresiva pero accesible (`prefers-reduced-motion`). Todo el contenido y los assets existentes se conservan; es un rediseño de forma.

## Technical Context

**Language/Version**: TypeScript 5.7, React 19, Next.js 15.1 (App Router, output export estático)

**Primary Dependencies**: `next`, `react`, `@next/mdx` + `next-mdx-remote` (blog), `next/font/google` (fuentes autoalojadas), `sharp` (optimización de imágenes en build). **No se añaden librerías de UI ni de animación**: el movimiento se resuelve con CSS + una utilidad mínima de `IntersectionObserver`. Se retira `next/third-parties` únicamente si deja de usarse (no es objetivo de esta fase).

**Storage**: Sin base de datos. Contenido del blog en MDX (`content/blog`), assets autoalojados en `public/assets`. Sitio estático (`next export` → `out/`).

**Testing**: Sin framework de test unitario en el repo. Validación por: `next build` limpio, auditoría Lighthouse (perf/SEO/accesibilidad ≥90), verificación visual página a página y comprobaciones manuales de regresión (redirects, metadatos, consent). Ver `quickstart.md`.

**Target Platform**: Web estática desplegada en Netlify/Vercel; navegadores modernos evergreen (desktop + móvil). Dominio `www.robertosfweb.es`.

**Project Type**: Aplicación web (frontend estático con App Router). Estructura single-project existente.

**Performance Goals**: Mantener Lighthouse ≥90 en perf/SEO/accesibilidad (línea base de la migración 001). No introducir JS de terceros nuevo; CSS y fuentes sin bloqueo de render; imágenes ya optimizadas (AVIF/WebP).

**Constraints**: Contraste de texto AA en tema claro y oscuro; cero peticiones a CDN de Webflow o de fuentes en runtime; sin scroll horizontal del body en ningún breakpoint; toda animación no esencial desactivable por `prefers-reduced-motion`; foco de teclado visible; preservación total de rutas/redirects 301/metadatos/analítica/Typeform de la feature 001.

**Scale/Scope**: ~10 rutas de página + 6 artículos MDX + 2 índices de blog + 404. ~7 componentes UI existentes a reformular/crear, 3 de layout, sistema de tokens único.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

La constitución del proyecto (`.specify/memory/constitution.md`) está en estado plantilla (sin principios ratificados). **No hay gates formales que evaluar.** Se adoptan como principios de facto los ya demostrados en la migración 001 y exigidos por el spec:

| Principio de facto | Cumplimiento en este plan |
|---|---|
| No regresión sobre 001 (SEO, redirects, analítica, assets) | FR-012; capa de datos/rutas intacta, solo cambia estilo/marcado de presentación. Gate ✅ |
| Sin dependencias externas en runtime | Fuentes autoalojadas; sin librerías nuevas; movimiento en CSS + IO nativo. Gate ✅ |
| Accesibilidad (AA, foco, movimiento reducido) | FR-002/009/010; verificado en quickstart. Gate ✅ |
| Simplicidad (YAGNI) | Se reutiliza la arquitectura existente (globals + CSS Modules); no se introduce framework de estilos. Gate ✅ |

**Resultado**: PASS. Sin violaciones que justificar → sección Complexity Tracking vacía.

## Project Structure

### Documentation (this feature)

```text
specs/002-visual-redesign/
├── plan.md              # Este archivo (/speckit-plan)
├── research.md          # Fase 0: decisiones de tipografía, temas, movimiento
├── data-model.md        # Fase 1: entidades del design system (tokens, componentes)
├── quickstart.md        # Fase 1: guía de validación (build, Lighthouse, regresión)
├── contracts/
│   ├── design-tokens.md     # Contrato de tokens (color claro/oscuro, tipo, espacio)
│   └── component-inventory.md  # Contrato de componentes UI (props/estados/mapeo)
├── checklists/
│   └── requirements.md  # Checklist de calidad del spec (ya creado)
└── tasks.md             # Fase 2 (/speckit-tasks — NO lo crea /speckit-plan)
```

### Source Code (repository root)

Se trabaja sobre la estructura existente; el rediseño toca principalmente la capa de estilo y presentación:

```text
app/
├── globals.css          # ↻ REESCRIBIR: nuevos tokens (color claro/oscuro, tipo, espacio, movimiento)
├── legacy-ui.css        # ⌦ RETIRAR progresivamente: reemplazado por CSS Modules por sección
├── fonts.ts             # ↻ REEMPLAZAR familias: display grotesca + serif editorial + cuerpo + mono
├── layout.tsx           # ~ Ajuste menor: clases de fuente, sin tocar consent/metadata
├── page.tsx             # ↻ Rediseño home (hero con cifras, secciones reordenadas)
├── trayectoria/…        # ↻ Rediseño → "hoja de récords"
├── proyectos/…          # ↻ Rediseño
├── marketing/…          # ↻ Rediseño (índice blog marketing)
├── gestion-deportiva/…  # ↻ Rediseño
├── libros-recomendados/…# ↻ Rediseño
├── blog/… , blog/[slug] # ↻ Rediseño índice + artículo (tipografía editorial)
└── not-found.tsx        # ↻ Rediseño 404

components/
├── layout/  Nav, Footer, Container, Row, Col   # ↻ Nav/Footer rediseño; grid puede simplificarse
├── ui/      Card, HeroVideo, ProgressBar, ReferencesSlider, ReferenceCard, Tabs, Picture, ProgressBar
│            # ↻ Card (índice+tags), HeroVideo (capa petróleo+cifras), ReferencesSlider→citas editoriales
│            # ⌦ ProgressBar (sustituido por componente Record/Stat), ReferenceCard (sin estrellas)
│            # ✚ NUEVOS: RecordList/RecordRow, StatFigure (conteo), SectionHeader, Reveal (IO), ThemeToggle (opcional)
└── mdx/     MDXComponents                       # ↻ Estilos editoriales para el cuerpo de artículos

public/assets/…          # = Sin cambios de contenido (imágenes/vídeo reutilizados)
lib/  posts.ts, seo.ts   # = SIN CAMBIOS (datos, SEO): protege FR-012
```

**Structure Decision**: Se mantiene el **single-project** existente. El rediseño se implementa como **capa de estilo y presentación** sobre la arquitectura de la migración: `globals.css` pasa a ser el sistema de tokens (fuente de verdad), `legacy-ui.css` se desmantela sección a sección migrando cada bloque a un CSS Module de su componente, y `lib/` (datos/SEO) permanece intacto para garantizar cero regresión. No se introduce framework CSS ni librería de animación: se reutiliza el patrón CSS Modules + tokens ya presente.

## Complexity Tracking

> Sin violaciones de la Constitution Check. Sección intencionadamente vacía.
