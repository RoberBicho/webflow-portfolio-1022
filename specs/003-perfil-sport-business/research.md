# Research: enfoque de la actualización de perfil (003)

Feature de solo contenido/estructura. No hay incógnitas tecnológicas: el stack (Next.js 15 / React 19 / CSS Modules) y los componentes ya existen desde 001–002. La investigación se centra en **cómo** aplicar los cambios con mínima fricción y máxima coherencia. Ninguna decisión requiere `NEEDS CLARIFICATION` técnico; los datos pendientes son de negocio y están acotados por FR-020.

---

## Decisión 1 — Dónde vive el contenido: `const` inline vs. capa de datos

**Decisión**: Mantener el contenido como arrays `const` tipados colocalizados en cada `page.tsx`.

**Rationale**: Es el patrón vigente en todo el sitio (home, trayectoria, proyectos, gestión). La escala (4 páginas, contenido de una sola persona) no justifica un CMS ni un directorio `data/`. Introducirlo sería complejidad contra YAGNI y rompería la homogeneidad. Editar in situ minimiza superficie de cambio y riesgo de regresión.

**Alternativas consideradas**:
- *Directorio `content/` o `data/` central en JSON/TS*: mejor si varias páginas compartieran los mismos datos, pero aquí el solapamiento es mínimo (solo el hito HubIN aparece en home y trayectoria). Rechazado por sobrecoste.
- *CMS / MDX para perfil*: desproporcionado. MDX ya se usa solo para el blog.

---

## Decisión 2 — Representación del contenido provisional (FR-015, FR-020)

**Decisión**: Codificar los proyectos de negocio con un tipo que haga **opcionales** `href` e `img`, y renderizar condicionalmente: sin `href` → tarjeta no enlazada; sin `img` → sin hueco de imagen (no placeholder gráfico). El copy provisional se marca con un comentario `// TODO(003): confirmar …` y, donde aporte, un `status: 'provisional'` para poder filtrarlo/afinarlo después.

**Rationale**: Cumple "cero enlaces rotos e imágenes vacías" (SC-006) y permite publicar el Bloque A/B sin esperar a los datos de GS360play/AMS. El patrón de opcionalidad ya existe (`Project.href?`, `imgWidth?` en `proyectos/page.tsx`).

**Alternativas consideradas**:
- *Ocultar por completo los proyectos sin datos*: contradice la prioridad de darles visibilidad (US3). Mejor mostrarlos como ficha de texto.
- *Placeholder de imagen genérico*: introduce ruido visual y viola SC-006 en espíritu. Rechazado.

---

## Decisión 3 — Cifras del hero con datos reales (FR-008, FR-009)

**Decisión**: Sustituir `FIGURES` por tres cifras verificables reutilizando `StatFigure` (soporta `value` numérico + `suffix`). Mapeo propuesto (etiquetas a afinar, FR-008):
- `{ value: 500, suffix: '', label: 'asistentes en el congreso que coordiné' }` (Galicia Sportech Congress)
- `{ value: 30, suffix: '+', label: 'ponentes en la sala de innovación que dirigí' }` (The Way Startup Summit)
- `{ value: 10, suffix: '+', label: 'años de deporte de élite' }` (se mantiene)

**Rationale**: `StatFigure` anima un entero de 0 al valor; encaja con cifras "duras". Elimina placeholders no respaldados (SC-004). Las etiquetas se validan con el titular en implementación sin tocar la lógica del componente.

**Alternativas consideradas**:
- *Usar 1.000 asistentes de The Way en vez de 30+ ponentes*: ambas son reales; se prioriza mostrar dos eventos distintos (congreso + summit) para amplitud de trayectoria. Ajustable.
- *Cifras de GS360play*: pendientes (cuestionario externo); no se usan hasta confirmarse.

---

## Decisión 4 — Estado temporal (HubIN actual, Decathlon cerrado, máster finalizado)

**Decisión**: Reflejar el estado con los mecanismos ya presentes:
- **Home / `RECORDS`**: el hito "presente" (hoy `period: 'HOY'` = máster) pasa a ser HubIN con `discipline: 'negocio'`; el máster pasa a un `period` de rango cerrado (`'2021–2022'`) sin marca de presente. Decathlon se ajusta a rango cerrado.
- **Trayectoria / `EXPERIENCIAS`**: nuevo ítem HubIN con `start: true` (marca de inicio de timeline = más reciente); Decathlon pierde "Actualidad" en `date` y actualiza `title` al cargo final; `EXPERIENCIAS`/`ESTUDIOS` dejan de mostrar el máster como "Actualidad".
- **Coherencia (FR-017)**: un único estado por hecho, revisado en ambas páginas.

**Rationale**: `RecordList` y la `Timeline` ya modelan periodo y marca de inicio; no requieren cambios de componente, solo de datos. El campo `start` de la timeline y el `period` textual del récord son suficientes.

**Alternativas consideradas**:
- *Añadir un flag `current: boolean` a los tipos*: innecesario; el orden + texto ya comunican el presente. Se evita ampliar el modelo.

---

## Decisión 5 — Sin contratos de interfaz (Fase 1)

**Decisión**: No generar `contracts/`.

**Rationale**: La feature no expone API, CLI ni esquemas a terceros; es contenido de UI renderizado por Server Components. El "contrato" relevante son las *props* de componentes ya existentes (`RecordList`, `StatFigure`, tarjetas), que no cambian su firma. Se documentan las estructuras de datos en `data-model.md`.

---

## Decisión 6 — Reorganización de Proyectos en dos bloques (FR-012–FR-014)

**Decisión**: Añadir un campo `category: 'negocio' | 'software'` a los proyectos y renderizar dos secciones (encabezado "Negocio deportivo" y "Software") reutilizando el grid y las tarjetas actuales. Los proyectos de negocio conservan opcionalidad de `href`/`img` (Decisión 2). El bloque software conserva íntegros los repos actuales (FR-014) y el "Coming soon…".

**Rationale**: Cambio mínimo sobre `proyectos/page.tsx`: extender el tipo `Project`, particionar el array y mapear dos veces. El CSS Module admite un segundo encabezado de sección con estilos existentes (`PageHero`/`SectionHeader` o títulos ya presentes).

**Alternativas consideradas**:
- *Dos páginas separadas*: el titular eligió explícitamente la opción de un solo listado en dos bloques (C3-b). Rechazado.
- *Tabs (como en trayectoria)*: añade interacción innecesaria; el orden vertical prioriza mejor "negocio primero". Rechazado.

---

## Resumen de incógnitas

| Incógnita | Estado | Resolución |
|-----------|--------|------------|
| Stack / componentes | Resuelto | Reutilizar 002 (Next 15, StatFigure, RecordList, tarjetas) |
| Contenido provisional | Resuelto | Opcionalidad de campos + marca `status`/TODO (FR-020) |
| Cifras del hero | Resuelto (etiquetas a afinar) | 500 / 30+ / 10+ reales |
| Fichas de proyectos, AMS, métricas GS360play, funciones HubIN | **Pendiente (negocio)** | Contenido provisional; llegan por cuestionario externo. No bloquean. |
