# Data Model — Fase 1: Entidades del sistema de diseño

Este rediseño no introduce datos de dominio nuevos (el contenido y su modelo son los de la feature 001). Las "entidades" aquí son los **elementos del sistema de diseño** y las **estructuras de presentación** que sustituyen a los recursos-cliché. Sirven de fuente de verdad para `contracts/` y `tasks.md`.

---

## 1. DesignToken

Valor nombrado reutilizable; fuente de verdad en `app/globals.css` como custom property. Ver valores en `contracts/design-tokens.md`.

| Atributo | Descripción |
|---|---|
| `name` | Identificador (`--color-accent`, `--font-display`, `--space-6`…) |
| `category` | `color` \| `type` \| `space` \| `radius` \| `shadow` \| `motion` |
| `value-light` | Valor en tema claro |
| `value-dark` | Valor en tema oscuro (solo categoría `color`) |

**Reglas**: todo color usado por un componente MUST provenir de un token. Los tokens de color se redefinen en tres lugares (`:root`, `@media dark`, `:root[data-theme=…]`) y en ningún otro. Categorías no-color no varían por tema.

---

## 2. ColorTheme

Conjunto completo de valores de color para un modo.

| Atributo | Descripción |
|---|---|
| `mode` | `light` \| `dark` |
| `source` | `system` (media query) \| `user` (`data-theme`, gana sobre system) |
| `tokens` | Mapa de `--color-*` → hex |

**Reglas de validación**: cada par (texto, fondo) previsto MUST cumplir contraste AA (≥4.5 normal, ≥3 grande). Ámbar es acento/enlace/detalle, no texto de párrafo largo.

---

## 3. TypeRole

Rol tipográfico dentro de la escala.

| Atributo | Descripción |
|---|---|
| `role` | `display` \| `editorial` \| `body` \| `utility` |
| `family` | Familia autoalojada vía `next/font` |
| `weights` | Pesos cargados (solo los usados) |
| `usage` | Titulares / citas-cifras / cuerpo / etiquetas-meta |
| `measure` | Ancho de línea objetivo (cuerpo ≈ 65ch) |

---

## 4. UIComponent

Pieza visual reutilizable. Estados mínimos: `default`, `hover`, `focus-visible`; y `reduced-motion` donde haya animación. Inventario completo y props en `contracts/component-inventory.md`.

| Componente | Origen | Acción |
|---|---|---|
| `Nav` | existente | Rediseño (estilo, no lógica de menú) |
| `Footer` | existente | Rediseño |
| `Card` | existente | Reformular: índice + tags contenidos |
| `HeroVideo` | existente | Reformular: capa petróleo + cifras |
| `SectionHeader` | nuevo | Cabecera de sección con eyebrow + kicker |
| `RecordList` / `RecordRow` | nuevo (sustituye `ProgressBar`) | Hoja de récords año/hito/disciplina |
| `StatFigure` | nuevo | Cifra con conteo único al entrar en viewport |
| `Quote` / lista de citas | sustituye `ReferencesSlider`+`ReferenceCard` | Cita editorial sin estrellas |
| `Reveal` | nuevo | Wrapper de revelado al scroll (IO) |
| `ThemeToggle` | nuevo (opcional) | Conmutador de tema persistente |
| `MDXComponents` | existente | Estilos editoriales del cuerpo de artículos |
| `ProgressBar`, `ReferenceCard.stars` | existente | **Retirar** |

---

## 5. RecordEntry (estructura de contenido de presentación)

Unidad de la hoja de récords que sustituye a las barras de progreso.

| Campo | Tipo | Notas |
|---|---|---|
| `period` | string | Año o rango ("HOY", "2020→", "···") |
| `title` | string | Hito |
| `detail` | string? | Subtexto opcional |
| `discipline` | `deporte` \| `negocio` \| `formacion` | Etiqueta/acento |

**Origen del dato**: derivado del contenido actual (trayectoria, fortalezas). Valores concretos y años **a confirmar con el cliente** (placeholders de dirección).

---

## 6. Reference (reformulada)

Testimonio editorial. Igual que en 001 pero **sin** el campo de puntuación.

| Campo | Tipo | Cambio |
|---|---|---|
| `quote` | string | Se conserva |
| `author` | string | Se conserva (autor + cargo) |
| ~~`stars`~~ | — | **Eliminado** |

---

## 7. MotionRule

Regla de animación asociada a un componente.

| Atributo | Descripción |
|---|---|
| `trigger` | `load` (orquestado) \| `in-view` (IO) \| `hover` |
| `effect` | fade/translate/count/elevate |
| `once` | boolean (revelados y conteo: true) |
| `reduced` | Estado final estático cuando `prefers-reduced-motion: reduce` |

**Regla global**: ninguna MotionRule puede ocultar contenido si el JS no corre o el movimiento está reducido; el estado final es siempre el contenido legible.

---

## Relaciones

- `UIComponent` consume `DesignToken` (color/type/space) y puede declarar `MotionRule`.
- `ColorTheme` es una materialización de los `DesignToken` de categoría `color` para un `mode`.
- `RecordList` agrega `RecordEntry`; la sección de referencias agrega `Reference`.
- Ningún componente referencia colores literales: siempre vía token (invariante del sistema).
