---
description: "Task list — Actualización de perfil profesional y proyectos de negocio deportivo (003)"
---

# Tasks: Actualización de perfil profesional y proyectos de negocio deportivo

**Input**: Design documents from `specs/003-perfil-sport-business/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, quickstart.md

**Tests**: No se generan tareas de test. El repo no tiene suite automatizada; la validación es visual/factual + `lint`/`build` (ver quickstart.md). Sin TDD solicitado.

**Organization**: Tareas agrupadas por historia de usuario (US1–US3) para entrega incremental e independiente.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Puede ejecutarse en paralelo (archivo distinto, sin dependencias pendientes).
- **[Story]**: Historia a la que pertenece (US1, US2, US3).
- Rutas de archivo exactas incluidas en cada tarea.

⚠️ **Nota sobre archivo compartido**: US1 y US2 editan ambas `app/page.tsx` (consts distintas). Dentro de ese archivo NO son paralelas entre sí; respetar el orden US1 → US2.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Confirmar punto de partida verde en la rama 003 antes de tocar contenido.

- [X] T001 Verificar baseline en la rama `003-perfil-sport-business`: ejecutar `npm run dev` y comprobar que home, `/trayectoria`, `/gestion-deportiva` y `/proyectos` renderizan sin errores; anotar el estado visual actual como referencia de no-regresión (SC-008).

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Prerrequisitos que bloquean cualquier historia.

**⚠️ CRITICAL**: Esta feature es de contenido sobre componentes ya existentes (feature 002). **No hay código de infraestructura compartida que crear**: `RecordList`, `StatFigure`, `Timeline`, tarjetas y CSS Modules ya existen y no cambian su firma. El único cambio de tipo (extender `Project`) es específico de US3 y vive en su fase.

- [X] T002 Revisar `specs/003-perfil-sport-business/data-model.md` y confirmar el mapeo const→archivo de cada cambio (RECORDS/ROLES/FIGURES en `app/page.tsx`; EXPERIENCIAS/ESTUDIOS/STORY en `app/trayectoria/page.tsx`; SECTIONS en `app/gestion-deportiva/page.tsx`; PROJECTS en `app/proyectos/page.tsx`) antes de editar.

**Checkpoint**: Mapeo confirmado — las historias pueden comenzar.

---

## Phase 3: User Story 1 - Verdad factual (Priority: P1) 🎯 MVP

**Goal**: La web deja de mostrar datos profesionales incorrectos: HubIN como rol actual, Decathlon cerrado con su cargo final, máster finalizado. Coherente entre home y trayectoria.

**Independent Test**: Recorrer `/` (Hoja de récords) y `/trayectoria` (Experiencias/Estudios) y verificar que HubIN es el presente, Decathlon está cerrado con "Líder de segunda vida y servicio postventa", y el máster figura finalizado; ambos coinciden. No depende de datos pendientes.

### Implementation for User Story 1

- [X] T003 [P] [US1] En `app/trayectoria/page.tsx` (const `EXPERIENCIAS`): añadir HubIN como primer ítem (más reciente, `start: true`) — `title`: "Project Manager & Sport Business Consultant", `date`: "Feb. 2025 - Actualidad", `location`: "HubIN - Vigo (híbrido)", `lines`: las 3 funciones provisionales (FR-006); y quitar `start: true` del ítem que hoy la tiene. (FR-001, FR-002, FR-006)
- [X] T004 [US1] En `app/trayectoria/page.tsx` (const `EXPERIENCIAS`, ítem Decathlon): cambiar `date` a rango cerrado "Marzo 2022 - 2025" (sin "Actualidad"), `title` a "Líder de segunda vida y servicio postventa" y revisar `lines`/`start`. (FR-003, FR-004)
- [X] T005 [US1] En `app/trayectoria/page.tsx` (const `ESTUDIOS`, ítem máster): marcar finalizado — `date` "Octubre 2021 - Junio 2022" (sin "Actualidad") y retirar la marca de "presente" (`start`). (FR-005)
- [X] T006 [P] [US1] En `app/page.tsx` (const `RECORDS`): reemplazar el hito `period: 'HOY'` (hoy el máster "en curso") por HubIN — `period: 'HOY'`, `title`: "Project Manager & Sport Business Consultant", `detail`: "HubIN", `discipline: 'negocio'`. (FR-002, SC-001)
- [X] T007 [US1] En `app/page.tsx` (const `RECORDS`): pasar el máster a rango cerrado (p. ej. `period: '2021–2022'`, `discipline: 'formacion'`, sin marca de presente) y ajustar Decathlon (`'2022→'`) a rango cerrado. (FR-005, FR-003)
- [X] T008 [US1] Verificar coherencia transversal (depende de T003–T007): que HubIN aparezca como actual y el máster como finalizado con el **mismo estado** en `app/page.tsx` y `app/trayectoria/page.tsx`; buscar en el sitio cualquier "Actualidad"/"HOY"/"en curso" residual ligado a Decathlon o al máster y corregirlo. (FR-017, SC-001, SC-002, SC-007)

**Checkpoint**: US1 completa y verificable de forma independiente. Es el MVP entregable — no requiere ningún dato pendiente.

---

## Phase 4: User Story 2 - Posicionamiento sport business (Priority: P2)

**Goal**: El mensaje sitúa al titular como profesional del negocio deportivo y cierra el arco en el presente, con cifras reales en el hero y casos reales en Gestión Deportiva.

**Independent Test**: En el hero de `/` los roles y las tres cifras son los nuevos (reales), el relato (hero/intro/STORY) cierra en presente, y `/gestion-deportiva` cita ≥1 caso real.

### Implementation for User Story 2

- [X] T009 [US2] En `app/page.tsx` (const `ROLES`): reemplazar por `['Sport Business Consultant', 'Project Manager', 'Experto en automatizaciones']`. (FR-007)
- [X] T010 [US2] En `app/page.tsx` (const `FIGURES`): reemplazar los placeholders por 3 cifras reales — 500 (asistentes del Galicia Sportech Congress coordinado), 30+ (ponentes de la sala de innovación de The Way Startup Summit) y 10+ (años de deporte de élite); etiquetas afinables. Eliminar el comentario de "placeholders a confirmar". (FR-008, FR-009, SC-004)
- [X] T011 [US2] En `app/page.tsx`: reescribir el `heroLede` y los textos de la sección intro Deporte/Negocio (`duoText`) para que el arco cierre en el presente ("hoy profesionalizo entidades deportivas aplicando negocio + tecnología"). (FR-010)
- [X] T012 [P] [US2] En `app/trayectoria/page.tsx` (const `STORY`): reescribir el cierre del relato para culminar en el presente profesional (sport business), no en "me reconvertí"; mantener el tono. (FR-010)
- [X] T013 [P] [US2] En `app/gestion-deportiva/page.tsx` (const `SECTIONS`): respaldar la metodología con ≥1 caso real (GS360play y/o coordinación del Galicia Sportech Congress), reduciendo el carácter abstracto. (FR-011)

**Checkpoint**: US1 + US2 funcionan de forma independiente. El posicionamiento presente queda visible en la home.

---

## Phase 5: User Story 3 - Proyectos de negocio deportivo (Priority: P3)

**Goal**: La página de Proyectos prioriza el negocio deportivo (dos bloques: Negocio deportivo arriba, Software abajo), tolerando contenido provisional sin enlaces rotos ni imágenes vacías.

**Independent Test**: `/proyectos` muestra el bloque "Negocio deportivo" (AMS, GS360play, Congress, Sport Funnel, Plan Estratégico) sobre el bloque "Software" (repos actuales), sin 404 de imágenes ni enlaces rotos.

### Implementation for User Story 3

- [X] T014 [US3] En `app/proyectos/page.tsx`: extender el tipo `Project` con `category: 'negocio' | 'software'`, `role?: string`, `status?: 'confirmado' | 'provisional'` y hacer `img?` opcional. (data-model §5, FR-015)
- [X] T015 [US3] En `app/proyectos/page.tsx`: marcar los proyectos de software existentes con `category: 'software'` (sin perder información) y conservar el bloque "Coming soon…". (FR-014)
- [X] T016 [US3] En `app/proyectos/page.tsx`: añadir los 5 proyectos de negocio con `category: 'negocio'` en orden AMS → GS360play → Galicia Sportech Congress → Sport Funnel → Plan Estratégico de Balonmano; copy provisional con `status: 'provisional'` donde falten datos, `href`/`img` omitidos si no existen. Ficha del Congress: coordinación 2025 (y 2026 en marcha) + ponencia 2024. (FR-013, FR-016, FR-020)
- [X] T017 [US3] En `app/proyectos/page.tsx`: particionar el render en dos secciones con encabezado — "Negocio deportivo" (primero) y "Software" (después) — reutilizando el grid/tarjetas actuales; render condicional para tarjetas sin `href` (no enlazadas) y sin `img` (sin hueco de imagen). (FR-012, FR-015, SC-005, SC-006)
- [X] T018 [P] [US3] En `app/proyectos/proyectos.module.css`: añadir/ajustar estilos del segundo encabezado de bloque si el layout lo requiere, sin introducir patrones visuales nuevos (reutilizar tipografía/tokens de 002). (FR-019)

**Checkpoint**: Las tres historias funcionan de forma independiente.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Verificación transversal y no-regresión.

- [X] T019 [P] Buscar en todo el repo que el email personal NO aparezca en contenido publicado (grep `@gmail` / `rember.sanchez`); confirmar que el contacto sigue siendo solo Typeform/LinkedIn. (FR-018)
- [X] T020 Ejecutar `npm run lint` y `npm run build`; resolver cualquier error de tipos/lint introducido por los cambios de contenido. (Constraints del plan)
- [X] T021 Ejecutar la validación de `specs/003-perfil-sport-business/quickstart.md` (escenarios US1–US3 + transversal); confirmar cero enlaces rotos e imágenes vacías. (SC-006)
- [X] T022 Comprobación de paridad visual con 002: sin cambios de tema/tipografía/layout salvo el contenido y el bloque doble de proyectos; verificar animación de `StatFigure` y `prefers-reduced-motion`. (SC-008, FR-019)
- [X] T023 Marcar las tareas completadas en este `tasks.md` y actualizar el `Status` del spec a "Implementado" cuando corresponda; anotar en Assumptions qué contenido sigue provisional (GS360play/AMS/funciones HubIN). (FR-020)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: sin dependencias.
- **Foundational (Phase 2)**: tras Setup. No bloquea con código; solo confirma el mapeo.
- **US1 (Phase 3)**: tras Phase 2. **Sin dependencias de datos pendientes → MVP.**
- **US2 (Phase 4)**: tras Phase 2. Edita `app/page.tsx` (compartido con US1) → ejecutar después de US1.
- **US3 (Phase 5)**: tras Phase 2. Archivo propio (`app/proyectos/*`) → independiente de US1/US2.
- **Polish (Phase 6)**: tras las historias que se vayan a entregar.

### User Story Dependencies

- **US1 (P1)**: independiente. Entregable por sí sola.
- **US2 (P2)**: independiente en resultado, pero comparte `app/page.tsx` con US1 → orden US1 → US2.
- **US3 (P3)**: totalmente independiente (otro archivo). Puede hacerse en paralelo a US1/US2 por otra persona.

### Within Each User Story

- US1: T003 y T006 son [P] (archivos distintos: trayectoria vs home); T004–T005 siguen a T003 (mismo archivo); T007 sigue a T006 (mismo archivo); T008 depende de T003–T007.
- US2: T009–T011 son secuenciales (mismo archivo `app/page.tsx`); T012 y T013 son [P] (archivos distintos).
- US3: T014→T015→T016→T017 secuenciales (mismo archivo `app/proyectos/page.tsx`); T018 [P] (CSS).

### Parallel Opportunities

- US1: T003 ∥ T006 (trayectoria ∥ home).
- US2: T012 ∥ T013 (trayectoria ∥ gestión).
- US3: T018 ∥ resto (CSS ∥ TSX una vez definido el layout).
- A nivel equipo: US3 puede avanzar en paralelo con US1/US2 (archivos disjuntos).

---

## Parallel Example: User Story 1

```text
# Editar en paralelo (archivos distintos):
Task T003: HubIN en EXPERIENCIAS  → app/trayectoria/page.tsx
Task T006: HubIN en RECORDS       → app/page.tsx
# Luego, secuencial por archivo: T004/T005 (trayectoria), T007 (home)
# Finalmente T008: verificación de coherencia (depende de todo lo anterior)
```

---

## Implementation Strategy

### MVP First (solo US1)

1. Phase 1 (Setup) → Phase 2 (Foundational).
2. Phase 3 (US1): corregir los datos factuales.
3. **PARAR y VALIDAR**: recorrer home + trayectoria (quickstart US1).
4. Desplegar: la web ya es factualmente correcta. **No requiere ningún dato pendiente.**

### Incremental Delivery

1. Setup + Foundational → base lista.
2. US1 → validar → desplegar (MVP: verdad factual).
3. US2 → validar → desplegar (posicionamiento + cifras reales).
4. US3 → validar → desplegar (proyectos de negocio; el contenido provisional se afina cuando lleguen los datos externos de GS360play/AMS).

### Notas

- Contenido provisional (FR-020) es esperado, no un fallo, siempre que no genere enlaces rotos ni imágenes vacías.
- Commit tras cada tarea o grupo lógico.
- Evitar tocar `app/page.tsx` desde US1 y US2 a la vez (conflicto de archivo).
