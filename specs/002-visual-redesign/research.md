# Research — Fase 0: Rediseño visual

Resuelve las decisiones técnicas abiertas del rediseño. La dirección visual (paleta, concepto, movimiento) ya está aprobada; aquí se decide **cómo** implementarla sin romper la migración 001.

---

## R1 — Sistema tipográfico y carga de fuentes

**Decision**: Cuatro roles servidos con `next/font` (autoalojado, sin CDN en runtime):
- **Display (titulares)**: grotesca de peso alto y tracking negativo. Producción: familia tipo *Neue Haas Grotesk Display* / *Söhne*; alternativa libre y autoalojable: **Archivo** (o *Anton*/*Space Grotesk* solo si el cliente valida). Se documentará la elegida.
- **Editorial (frases, citas, cifras)**: serif moderna con itálica de carácter. Alternativa libre: **Fraunces** (opsz variable) o **Newsreader**.
- **Cuerpo**: humanista legible, ~65 caracteres/línea. Se puede **reutilizar Source Sans 3** ya presente (reduce peso y riesgo) o migrar a **Inter/IBM Plex Sans**. Recomendado: mantener Source Sans 3.
- **Utilidad (etiquetas/meta)**: monospace en versalitas con tracking. Alternativa: **IBM Plex Mono** / **JetBrains Mono**.

**Rationale**: `next/font` ya se usa (Montserrat/Source Sans) y garantiza autoalojado + `font-display: swap` + subsetting, cumpliendo FR-015 y el objetivo de rendimiento. Reutilizar Source Sans 3 para el cuerpo baja el coste de migración. Las display+serif son las que aportan la personalidad nueva.

**Alternatives considered**: (a) `@font-face` manual con archivos en `public/` — más control pero más mantenimiento y riesgo de FOUT mal gestionado; `next/font` lo resuelve mejor. (b) Fuentes de sistema — descartado: no logran el contraste display↔editorial pedido.

**Riesgo/Coste**: cada familia nueva suma peso; se limita a los pesos realmente usados (p.ej. display 700/800, serif 400 italic + 500, mono 500). Verificar impacto en Lighthouse (SC-005).

---

## R2 — Temas claro/oscuro por tokens

**Decision**: Paleta como custom properties en `:root`; overrides por `@media (prefers-color-scheme: dark)` **y** por `:root[data-theme="dark"]` / `:root[data-theme="light"]` para permitir un conmutador que gane sobre la preferencia del SO. Los componentes se estilan **siempre a través de tokens**, nunca con colores literales dentro de la media query. El conmutador (`ThemeToggle`) es **opcional** en esta fase; si se incluye, persiste en `localStorage` y se aplica sin flash con un script inline mínimo en `<head>`.

**Rationale**: patrón robusto recomendado (token-level), evita duplicar reglas por componente y cumple FR-002 (ambos temas completos, AA). El sitio actual es tema único claro/oscuro mezclado; migrar a tokens es además la base de todo el sistema.

**Alternatives considered**: (a) solo `prefers-color-scheme` sin conmutador — más simple, pero el spec valora "responder al conmutador si se ofrece"; se deja el conmutador como opcional de baja prioridad. (b) Clases utilitarias por tema — descartado por no encajar con CSS Modules.

**Verificación AA**: cada par texto/fondo de la paleta se comprueba con un ratio ≥4.5 (texto normal) / ≥3 (texto grande). Ámbar `#B4601C` sobre papel `#FBFAF7` y sobre petróleo `#133C3A` se valida como color de acento/enlace, no como texto largo.

---

## R3 — Estrategia de desmantelado de `legacy-ui.css`

**Decision**: Retirada **incremental por sección**, no big-bang. Orden: (1) tokens nuevos en `globals.css` conviviendo temporalmente; (2) por cada bloque de página, crear/actualizar su CSS Module con el diseño nuevo y **eliminar** las clases legacy equivalentes; (3) borrar `legacy-ui.css` cuando ninguna página lo referencie; (4) quitar el `import './legacy-ui.css'` de `layout.tsx`. El grid `.container/.row/.col-*` de `globals.css` se conserva mientras haga falta y se sustituye por layouts flex/grid con `gap` sección a sección.

**Rationale**: permite `next build` verde en todo momento y validación página a página (US1/US2 independientes). Reduce riesgo de regresión visual masiva.

**Alternatives considered**: reescritura total de una vez — descartado: rompe la entregabilidad incremental y dificulta localizar regresiones.

---

## R4 — Capa de movimiento (expresivo pero accesible)

**Decision**: Sin librería de animación. Tres mecanismos:
1. **Momento orquestado** de carga en el hero: secuencia CSS (keyframes) de entrada escalonada de titular/roles/cifras, disparada al montar. Una sola vez.
2. **Revelados al scroll**: componente `Reveal` que usa `IntersectionObserver` para añadir una clase que activa una transición CSS (opacidad + translate corto). Se auto-desconecta tras revelar.
3. **Conteo de cifras** (`StatFigure`): al entrar en viewport (IO), anima el número una única vez con `requestAnimationFrame`; marca un flag para no repetir.

Microinteracciones (hover eleva tarjeta + borde ámbar, subrayado que crece) en CSS puro. **Todo** se envuelve en `@media (prefers-reduced-motion: reduce)` que anula transición/animación y muestra el estado final directamente; el conteo se sustituye por el valor final estático.

**Rationale**: cumple FR-008/009 sin añadir dependencias ni JS pesado; degrada con elegancia sin JS (el estado final es el contenido). IO es nativo y de coste mínimo.

**Alternatives considered**: (a) Framer Motion / GSAP — potentes pero añaden dependencia y peso, contra el objetivo de rendimiento y "sin dependencias runtime". (b) Solo CSS `animation-timeline: view()` — atractivo pero soporte de navegador aún desigual; se usa IO por compatibilidad.

---

## R5 — Recursos reformulados (mapeo cliché → dato)

**Decision**:
- **Barras de progreso** (`ProgressBar`, "Comunicador 90%") → **`RecordList`/`RecordRow`**: fila año/periodo · hito · disciplina (deporte/negocio). Se elimina la métrica porcentual arbitraria; las fortalezas se expresan como etiquetas o récords, no como % inventados.
- **Slider de referencias con estrellas** (`ReferencesSlider` + `ReferenceCard.stars`) → **citas editoriales** en serif con autoría/cargo, **sin estrellas**. Puede mantenerse un carrusel accesible o pasar a grid estático de citas.
- **Tarjetas "qué ofrezco"** (`Card` con `tags` como cadena larga) → **`Card` con índice (01/02/03) y set contenido de etiquetas** (máx. 3-4), texto reescalado.

**Rationale**: cumple FR-006 y el objetivo de madurez/sobriedad; convierte adornos de plantilla en información con criterio, reforzando el relato (US3). Conserva el contenido (los textos de las citas y de las tarjetas se mantienen).

**Alternatives considered**: mantener barras "estilizadas" — descartado: siguen leyéndose como cliché de portfolio.

**Nota de contenido**: las cifras del hero y los años/hitos de la hoja de récords deben **confirmarse con el cliente** (Assumptions del spec); hasta entonces son placeholders de dirección.

---

## R6 — Preservación de la migración 001 (no regresión)

**Decision**: El rediseño **no toca** `lib/seo.ts`, `lib/posts.ts`, `app/sitemap.ts`, `app/robots.ts`, la config de redirects (`next.config.mjs` / `public/_redirects` / `netlify.toml` / `vercel.json`), el bloque de Consent Mode ni `CookieConsent`, ni el enlace a Typeform (solo su estilo). Los cambios son de marcado de presentación y estilo. Cada página conserva su `export const metadata`/`generateMetadata`.

**Rationale**: FR-012/SC-006 exigen cero regresión. Aislar la capa de datos/SEO del cambio visual es la garantía más simple.

**Verificación**: checklist de regresión en `quickstart.md` (redirects 301, metadatos, sitemap/robots, consent gating, envío Typeform, cero peticiones a CDN de Webflow).

---

## Resumen de decisiones

| ID | Área | Decisión |
|----|------|----------|
| R1 | Tipografía | 4 roles vía `next/font`; reutilizar Source Sans 3 en cuerpo; display grotesca + serif editorial + mono nuevas |
| R2 | Temas | Tokens CSS + `prefers-color-scheme` + `data-theme`; conmutador opcional |
| R3 | Legacy CSS | Desmantelado incremental por sección; borrar `legacy-ui.css` al final |
| R4 | Movimiento | CSS + IntersectionObserver; sin librería; `prefers-reduced-motion` anula todo |
| R5 | Recursos | Barras→récords, estrellas→citas editoriales, tags→tarjetas con índice |
| R6 | No regresión | Capa datos/SEO/analítica intacta; solo cambia presentación |

Sin `NEEDS CLARIFICATION` pendientes.
