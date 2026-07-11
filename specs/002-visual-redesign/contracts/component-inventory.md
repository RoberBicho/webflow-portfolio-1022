# Contract — Inventario de componentes UI

Contrato de la capa de presentación. Cada componente se estila vía tokens (`design-tokens.md`) y expone los estados `default / hover / focus-visible` (+ `reduced-motion` si anima). "Origen" indica si se reforma un componente existente o se crea uno nuevo.

## Layout

| Componente | Origen | Props / contrato | Estados | Notas |
|---|---|---|---|---|
| `Nav` | reforma | `links[]`, `ctaHref` | hover, focus, `aria-current`, menú móvil abierto/cerrado | Conserva lógica de hamburguesa y accesibilidad de 001; cambia solo estilo |
| `Footer` | reforma | — | hover, focus | Rediseño visual |
| `Container/Row/Col` | reforma/retiro parcial | `span` | — | Se sustituyen por flex/grid con `gap` sección a sección; retirar cuando no se usen |
| `ThemeToggle` *(opcional)* | nuevo | — | hover, focus | Persiste `data-theme` en `localStorage`; script anti-flash en `<head>` |

## Contenido / secciones

| Componente | Origen | Props / contrato | Estados | Reemplaza a |
|---|---|---|---|---|
| `HeroVideo` | reforma | `children`, vídeo opcional | carga orquestada (load), reduced | Hero actual (muro de texto → titular + roles + `StatFigure`) |
| `SectionHeader` | nuevo | `eyebrow`, `title`, `kicker?` | reveal | Titulares sueltos actuales |
| `Card` | reforma | `index`, `title`, `text`, `tags[≤4]`, `icon?` | hover (elevar + borde acento), focus | `Card` con `tags` string largo |
| `RecordList` / `RecordRow` | nuevo | `entries: RecordEntry[]` | reveal | `ProgressBar` (barras %) |
| `StatFigure` | nuevo | `value`, `suffix?`, `label` | count-once (in-view), reduced=valor final | Barras/porcentajes decorativos |
| `Quote` (o `QuoteList`) | reforma | `quote`, `author` | reveal | `ReferencesSlider` + `ReferenceCard.stars` (sin estrellas) |
| `Reveal` | nuevo | `children`, `as?`, `delay?` | in-view once, reduced=visible | — |
| `MDXComponents` | reforma | overrides h1..h6, blockquote, code, img | — | Estilos editoriales del artículo |

## Retirados

| Componente | Motivo |
|---|---|
| `ProgressBar` | Barras de progreso porcentuales son cliché de plantilla (FR-006) |
| `ReferenceCard.stars` | Puntuación por estrellas resta madurez (FR-006) |
| `legacy-ui.css` | Reemplazado por CSS Modules por sección (R3) |

## Reglas transversales

- **Foco**: todo interactivo con `:focus-visible` visible y contrastado (FR-010).
- **Movimiento**: `Reveal`, `StatFigure` y la carga del hero respetan `prefers-reduced-motion` mostrando el estado final (FR-009); nunca ocultan contenido sin JS.
- **Responsive**: ningún componente provoca scroll horizontal del body; contenido ancho (código, tablas) scrollea en su propio contenedor (FR-014).
- **Sin dependencias nuevas**: animación con CSS + `IntersectionObserver` nativo (R4).
- **SEO/analítica intactas**: los componentes no alteran `metadata`, scripts de consent ni el enlace Typeform (FR-012).
