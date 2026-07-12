# Implementation Plan: Actualización de perfil profesional y proyectos de negocio deportivo

**Branch**: `003-perfil-sport-business` | **Date**: 2026-07-12 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/003-perfil-sport-business/spec.md`

## Summary

Actualización de **contenido y estructura de información** del portfolio sobre el sistema de diseño ya existente (feature 002). Tres bloques: (A) corrección factual del estado profesional —HubIN como rol actual, Decathlon cerrado, máster finalizado—; (B) reposicionamiento narrativo hacia *sport business* con cifras reales en el hero; (C) reorganización de la página de Proyectos en dos bloques (negocio deportivo / software).

**Enfoque técnico**: editar el contenido allí donde vive hoy — arrays `const` tipados dentro de cada `page.tsx` (Server Components) y los componentes de presentación existentes (`RecordList`, `StatFigure`, timeline, tarjetas de proyecto). No se crean nuevos componentes visuales ni una capa de datos nueva; se reutilizan los tipos y componentes de 002. El contenido aún no confirmado (fichas de proyectos, AMS, métricas de GS360play, funciones definitivas de HubIN) se codifica como valores provisionales claramente marcados, sin enlaces rotos ni imágenes vacías.

## Technical Context

**Language/Version**: TypeScript 5.7, React 19

**Primary Dependencies**: Next.js 15 (App Router, Server Components), @next/mdx (blog), CSS Modules. Sin librerías de UI externas.

**Storage**: N/A — el contenido es estático, codificado como `const` tipados en los módulos de página (`app/**/page.tsx`). No hay base de datos ni CMS.

**Testing**: No hay suite de tests automatizados en el repo. Validación manual/visual mediante `next dev` y `next build` (lint + type-check). Ver `quickstart.md`.

**Target Platform**: Web estática/SSR desplegada (Next.js). Navegadores modernos, responsive, con soporte a `prefers-reduced-motion` y temas claro/oscuro heredados de 002.

**Project Type**: Web application (Next.js single-app, sin backend separado).

**Performance Goals**: Paridad con 002 — sin regresión de LCP/CLS. La animación de conteo (`StatFigure`) ya respeta `prefers-reduced-motion`. Cambios de solo contenido, impacto de rendimiento nulo o positivo.

**Constraints**: Reutilizar sistema de diseño y componentes de 002 (FR-019); no exponer email personal (FR-018); publicable con contenido provisional sin enlaces rotos ni imágenes vacías (FR-015, FR-020); coherencia factual entre páginas (FR-017).

**Scale/Scope**: 4 páginas afectadas (home, trayectoria, gestión deportiva, proyectos) + posibles retoques menores de CSS Modules para el bloque doble de proyectos. ~5 estructuras de datos de contenido tocadas. Sin nuevas rutas.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

El archivo `.specify/memory/constitution.md` está sin personalizar (plantilla con placeholders, sin principios ratificados). **No hay gates constitucionales definidos que evaluar.** Se aplican, por coherencia con el proyecto, los principios de facto de las features 001–002:

- ✅ **Reutilización del sistema de diseño**: no se introducen nuevos patrones visuales (FR-019).
- ✅ **Sin regresión**: cambios de contenido/estructura sobre componentes probados.
- ✅ **Simplicidad (YAGNI)**: se mantiene el patrón de `const` inline; no se añade una capa de datos/CMS que la escala actual no justifica.
- ✅ **Accesibilidad y temas**: heredados de componentes existentes, sin cambios.

**Resultado**: PASS (sin violaciones; sin necesidad de Complexity Tracking).

## Project Structure

### Documentation (this feature)

```text
specs/003-perfil-sport-business/
├── spec.md              # Especificación (/speckit-specify)
├── plan.md              # Este archivo (/speckit-plan)
├── research.md          # Fase 0 — decisiones de enfoque
├── data-model.md        # Fase 1 — entidades de contenido
├── quickstart.md        # Fase 1 — guía de validación
├── checklists/
│   └── requirements.md  # Checklist de calidad del spec
└── tasks.md             # Fase 2 (/speckit-tasks — NO en este comando)
```

> No se genera `contracts/`: la feature no expone interfaces externas (API, CLI, esquemas). Es contenido de UI puramente interno. Ver `research.md` (Decisión 5).

### Source Code (repository root)

```text
app/
├── page.tsx                    # Home — hero (ROLES, FIGURES), RECORDS, relato intro, REFERENCES
├── trayectoria/page.tsx        # Timeline EXPERIENCIAS/ESTUDIOS, STORY, CV
├── gestion-deportiva/page.tsx  # SECTIONS — respaldar con casos reales
└── proyectos/page.tsx          # PROJECTS — reorganizar en 2 bloques

components/ui/
├── StatFigure.tsx              # Cifras del hero (reutilizado; sin cambios de lógica)
├── RecordList.tsx              # Hoja de récords (reutilizado; sin cambios de lógica)
├── Card.tsx / Quote.tsx        # Reutilizados
└── (posible) módulo CSS de proyectos para el layout de dos bloques
```

**Structure Decision**: Web app Next.js de un solo proyecto. El contenido se mantiene como `const` tipados colocalizados en cada `page.tsx` (patrón vigente de 001–002); se editan esos arrays y, en Proyectos, se añade una separación por categoría (dos bloques) reutilizando el grid existente. Los tipos de contenido nuevos/ampliados (p. ej. categoría de proyecto) se declaran junto a su página o en el componente correspondiente, sin crear un directorio de datos central.

## Complexity Tracking

> No aplica. Constitution Check en PASS sin violaciones.
