# Data Model: contenido del perfil (003)

Todas las "entidades" son estructuras de datos de contenido estático (arrays `const` tipados en TypeScript), no tablas ni registros persistidos. Se documentan sus campos, reglas de validación (derivadas de los FR) y estados.

---

## 1. Experiencia profesional (`TLItem` — `app/trayectoria/page.tsx`)

Ítem de la timeline de experiencias.

| Campo | Tipo | Notas |
|-------|------|-------|
| `date` | string | Rango o "…- Actualidad". HubIN: "Feb. 2025 - Actualidad". Decathlon: "2022 - 2025" (sin "Actualidad"). |
| `title` | string | Cargo. Decathlon → "Líder de segunda vida y servicio postventa". HubIN → "Project Manager & Sport Business Consultant". |
| `lines` | string[] | Funciones/detalles. HubIN: 3 funciones provisionales (FR-006). |
| `location` | string? | HubIN: "HubIN - Vigo (híbrido)". |
| `start` | boolean? | `true` en el ítem más reciente (marca de inicio de timeline). Pasa de Decathlon a HubIN. |

**Reglas**:
- Debe existir exactamente **un** ítem con estado actual y ese es HubIN (FR-001, FR-002).
- Ningún ítem de Decathlon contiene "Actualidad" (FR-003).
- HubIN es el primero de la lista (más reciente).

**Cambios vs. estado actual**:
- ➕ Nuevo ítem HubIN (primero, `start: true`).
- ✏️ Decathlon: quitar "Actualidad" de `date`, `start: false`, `title` = cargo final, revisar `lines`.

---

## 2. Formación (`TLItem` — bloque `ESTUDIOS`, y récord de la home)

Mismo tipo `TLItem`. El máster en Gestión empresarial del deporte.

**Reglas**:
- Estado **finalizado** (FR-005): `date` = "2021 - 2022" (o equivalente cerrado), sin "Actualidad" ni `start` que lo marque como presente.
- Cero apariciones de "en curso"/"HOY" para el máster en toda la web (SC-002).

**Cambios vs. estado actual**:
- ✏️ `ESTUDIOS[0]` (máster): `date` "Octubre 2021 - Actualidad" → cerrado; quitar `start: true` como "presente" (o reasignar la marca de inicio al estudio más reciente ya finalizado).

---

## 3. Hito de la "Hoja de récords" (`RecordEntry` — `components/ui/RecordList.tsx`, usado en `app/page.tsx`)

| Campo | Tipo | Notas |
|-------|------|-------|
| `period` | string | "2012–2018", "2022→", "HOY", etc. |
| `title` | string | Hito. |
| `detail` | string? | Subtexto (entidad). |
| `discipline` | `'deporte' \| 'negocio' \| 'formacion'` | Etiqueta de color. |

**Reglas**:
- El hito de mayor recencia/"presente" corresponde a **HubIN** (`discipline: 'negocio'`), no al máster (FR-002, SC-001).
- El máster aparece como formación **cerrada** (sin `period: 'HOY'`).
- Coherente con la timeline de trayectoria (FR-017).

**Cambios vs. estado actual (`RECORDS` en `app/page.tsx`)**:
- ✏️ Entrada `period: 'HOY'` (hoy = máster "en curso") → HubIN como negocio presente.
- ✏️ Máster → `period` de rango cerrado.
- ✏️ Decathlon (`'2022→'`) → rango cerrado si procede.

---

## 4. Cifra destacada del hero (`FIGURES` → `StatFigure` — `app/page.tsx`)

| Campo | Tipo | Notas |
|-------|------|-------|
| `value` | number | Entero (lo anima `StatFigure`). |
| `suffix` | string | "", "+". |
| `label` | string | Descriptor verificable. |

**Reglas**:
- Las 3 cifras son datos reales verificables; **ninguna** placeholder (FR-008, FR-009, SC-004).
- Valores propuestos: 500 (asistentes congreso), 30+ (ponentes summit), 10+ (años deporte). Etiquetas afinables (FR-008).

**Cambios vs. estado actual**:
- ✏️ Reemplazar `FIGURES` (10+/110%/2, marcados como placeholder en el código) por las tres cifras reales.

---

## 5. Proyecto (`Project` — `app/proyectos/page.tsx`)

| Campo | Tipo | Notas |
|-------|------|-------|
| `category` | `'negocio' \| 'software'` | **NUEVO**. Determina el bloque. |
| `title` | string | Nombre del proyecto. |
| `description` | string | Copy; provisional para proyectos de negocio nuevos. |
| `role` | string? | **NUEVO (opcional)**. Rol del titular (negocio). |
| `href` | string? | Enlace público. **Opcional**: sin él, tarjeta no enlazada (FR-015). |
| `img` | string? | Imagen. **Opcional**: sin ella, sin hueco de imagen (FR-015). |
| `imgWidth` | number? | Existente. |
| `status` | `'confirmado' \| 'provisional'`? | **NUEVO (opcional)**. Marca contenido pendiente (FR-020). |

**Reglas**:
- Bloque "Negocio deportivo" primero; "Software" después (FR-012).
- Orden de negocio: AMS, GS360play, Galicia Sportech Congress, Sport Funnel, Plan Estratégico de Balonmano (FR-013).
- Proyectos de software actuales intactos (FR-014).
- Ninguna ficha genera enlace roto ni imagen vacía (SC-006).
- Ficha del Galicia Sportech Congress: coordinación ediciones 2025 (y 2026 en marcha), ponencia 2024 (FR-016).

**Cambios vs. estado actual**:
- ➕ Extender tipo `Project` con `category`, `role?`, `status?` y hacer `img?` opcional.
- ➕ 5 proyectos de negocio (AMS/GS360play/Congress/Sport Funnel/Plan Estratégico), mayoría con `status: 'provisional'`.
- ✏️ Marcar los repos existentes como `category: 'software'`.
- ✏️ Particionar el render en dos bloques.

---

## 6. Rol del hero (`ROLES` — `app/page.tsx`)

Array de strings mostrados como roles del titular.

**Reglas**: `['Sport Business Consultant', 'Project Manager', 'Experto en automatizaciones']` (FR-007).

**Cambios**: ✏️ Reemplazar `['Marketing digital', 'Desarrollador de negocio', 'SDR']`.

---

## 7. Relato / copy narrativo (`STORY`, lede del hero, intro deporte/negocio, `SECTIONS` de gestión)

Texto libre (strings / JSX) en `app/page.tsx`, `app/trayectoria/page.tsx`, `app/gestion-deportiva/page.tsx`.

**Reglas**:
- El arco cierra en el presente profesional: "hoy profesionalizo entidades deportivas aplicando negocio + tecnología" (FR-010).
- Gestión Deportiva respalda la metodología con ≥1 caso real: GS360play y/o coordinación del Galicia Sportech Congress (FR-011).
- No exponer email personal (FR-018).

**Cambios**: ✏️ Reescritura de lede del hero, textos intro deporte/negocio, `STORY` de trayectoria (cierre en presente) y refuerzo de `SECTIONS` de gestión con caso(s) real(es).

---

## Relaciones y coherencia transversal

- **HubIN** aparece en (1) Experiencia (timeline) y (3) Hoja de récords → deben coincidir en estado "actual" (FR-017).
- **Máster** aparece en (2) Formación y (3) Hoja de récords → deben coincidir en estado "finalizado" (FR-017, SC-002, SC-007).
- **GS360play** y **Galicia Sportech Congress** aparecen como (5) Proyectos, como funciones de HubIN (1), como casos en Gestión (7) y como fuente de las cifras del hero (4) → nombres y hechos consistentes.
