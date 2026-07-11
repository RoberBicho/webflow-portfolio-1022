# Feature Specification: Rediseño visual del portfolio — identidad propia "del parqué a la dirección"

**Feature Branch**: `002-visual-redesign`

**Created**: 2026-07-11

**Status**: Draft

**Input**: User description: "Rediseño visual completo del portfolio de Roberto Sánchez sobre la base Next.js ya migrada (feature 001). Pasar de un port 1:1 de plantilla Webflow a una identidad propia, moderna, profesional, madura, sobria y elegante. Concepto aprobado: «Del parqué a la dirección de negocio» — la dualidad deporte↔negocio como eje visual. Dirección visual aprobada por el cliente (acento ámbar de resina + petróleo, tipografía display↔editorial, recursos-cliché reformulados como datos, movimiento expresivo con un momento orquestado, tema claro y oscuro). Alcance: todas las páginas. Sin romper lo conseguido en la migración 001 (SEO, redirects, analítica, Typeform, assets, Lighthouse ≥90). Rediseño de forma, no de contenido."

## Clarifications

### Session 2026-07-11 (dirección visual aprobada en sesión de brainstorming previa)

- Acento único: **ámbar de resina `#B4601C`** (tomado del balón de balonmano), con **verde petróleo `#133C3A`** para bloques oscuros. Descartados: petróleo protagonista y oxblood.
- Peso del relato deportivo: **eje central** — la dualidad deporte↔negocio vertebra todo el sitio, no solo una sección.
- Nivel de movimiento: **expresivo** — se permite un momento orquestado (secuencia de carga y/o hero con presencia) además de microinteracciones; siempre desactivable con `prefers-reduced-motion`.
- Alcance: **todas las páginas** del sitio reciben el nuevo sistema de forma coherente.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - El visitante percibe una marca propia y madura, no una plantilla (Priority: P1)

Un posible empleador, cliente o contacto profesional entra en la home y recorre el sitio. En lugar del aspecto genérico de plantilla Webflow (gris neutro, azul de enlace, rojo alarma, barras de progreso, texto centrado), encuentra una identidad coherente y con criterio: una paleta propia, jerarquía tipográfica clara, mucho aire y un relato visual que conecta la trayectoria deportiva de élite con el perfil de negocio. La impresión es de un profesional serio y contemporáneo.

**Why this priority**: Es el núcleo del rediseño y la razón de ser de esta fase. Sin este cambio percibido, el resto de mejoras no aportan valor. Entrega valor por sí sola: aunque solo se rediseñara la home, ya comunicaría la nueva imagen.

**Independent Test**: Abrir la home rediseñada y comprobar que (a) no aparecen los colores heredados `#424549/#1f6fff/#da485a`, (b) existe contraste tipográfico visible entre titulares y cuerpo, (c) el hero comunica la dualidad deporte/negocio con jerarquía y datos en lugar de un muro de texto centrado, y (d) el conjunto se percibe coherente con la dirección aprobada.

**Acceptance Scenarios**:

1. **Given** la home rediseñada publicada, **When** el visitante la abre, **Then** ve la paleta aprobada (papel cálido, tinta, ámbar como único acento, petróleo en bloques oscuros) y ninguno de los tres colores heredados de la plantilla.
2. **Given** cualquier página del sitio, **When** el visitante la recorre, **Then** percibe el mismo sistema visual (color, tipografía, ritmo, componentes) de forma coherente entre páginas.
3. **Given** el hero de la home, **When** carga, **Then** presenta la propuesta de valor con jerarquía tipográfica y cifras destacadas en lugar del bloque de texto largo actual.
4. **Given** el mismo contenido textual e imágenes del sitio actual, **When** se rediseña una página, **Then** el mensaje se conserva (reordenado y jerarquizado), sin reescritura del contenido editorial.

---

### User Story 2 - El sistema visual es coherente y reutilizable en todas las páginas (Priority: P1)

Quien mantiene el sitio necesita que el rediseño no sea un maquillaje página a página, sino un sistema de diseño con fundamentos compartidos (color, tipografía, espaciado, componentes) que se aplique de forma uniforme a home, trayectoria, proyectos, marketing, gestión deportiva, libros, índices y artículos de blog, y la página 404, y que facilite futuros añadidos.

**Why this priority**: La coherencia es lo que separa "una marca" de "una colección de páginas bonitas". Además protege el mantenimiento futuro (nuevos artículos, nuevas secciones heredan el sistema). Es tan crítico como la primera impresión.

**Independent Test**: Recorrer las páginas listadas y verificar que comparten tokens (colores, tipos, escalas), componentes comunes (navegación, pie, tarjetas, citas) y ritmo de espaciado; que un artículo de blog nuevo hereda el estilo sin trabajo de diseño adicional.

**Acceptance Scenarios**:

1. **Given** el sistema de diseño definido, **When** se aplica a dos páginas distintas, **Then** ambas usan los mismos tokens de color y tipografía y los mismos componentes compartidos (navegación, pie, tarjetas, cita).
2. **Given** un artículo de blog existente, **When** se visualiza tras el rediseño, **Then** adopta la tipografía editorial y el ritmo del sistema sin ajustes específicos por artículo.
3. **Given** la navegación y el pie, **When** el visitante cambia de página, **Then** se mantienen consistentes en posición, estilo e interacción.

---

### User Story 3 - Los recursos de plantilla se reformulan como contenido con criterio (Priority: P2)

El visitante encuentra que los elementos que antes delataban una plantilla —barras de progreso "Comunicador 90%", nube de tags en las tarjetas, carrusel de citas con estrellas— han sido sustituidos por formas más maduras: la trayectoria como una "hoja de récords" (año/hito/disciplina), las cifras del perfil como datos destacados, y las referencias como citas editoriales sin puntuación de estrellas.

**Why this priority**: Aporta la madurez y sobriedad pedidas y refuerza el relato deportivo, pero depende de que el sistema base (US1, US2) exista. Se puede entregar después sin bloquear la nueva imagen.

**Independent Test**: Comprobar que en el sitio rediseñado no existen barras de progreso genéricas ni estrellas de valoración, y que la trayectoria y las referencias se presentan con los formatos editoriales acordados conservando la información original.

**Acceptance Scenarios**:

1. **Given** la sección de fortalezas/trayectoria, **When** se visualiza, **Then** la información aparece como récords o datos jerarquizados, no como barras de progreso porcentuales.
2. **Given** la sección de referencias, **When** se visualiza, **Then** las citas se muestran en formato editorial (tipografía serif destacada, autoría) sin puntuación de estrellas.
3. **Given** las tarjetas de "qué ofrezco", **When** se visualizan, **Then** presentan un índice/orden y un conjunto contenido de etiquetas, sin nube extensa de tags.

---

### User Story 4 - La experiencia se siente viva pero sobria y accesible (Priority: P2)

El visitante percibe movimiento intencionado —un momento orquestado al cargar y/o en el hero, revelados suaves al hacer scroll, microinteracciones al pasar el cursor y un conteo de cifras la primera vez que entran en pantalla— que refuerza el carácter de rendimiento sin resultar ruidoso. Quien navega con "movimiento reducido" activado, o sin ratón, obtiene una experiencia equivalente y cómoda.

**Why this priority**: Eleva la percepción de calidad y encaja con el relato deportivo (energía, rendimiento), pero es secundario respecto a tener la imagen y el sistema. Debe implementarse sin comprometer accesibilidad ni rendimiento.

**Independent Test**: Cargar el sitio y observar el momento orquestado y las microinteracciones; activar `prefers-reduced-motion` y comprobar que las animaciones se desactivan manteniendo el contenido usable; navegar con teclado y verificar foco visible.

**Acceptance Scenarios**:

1. **Given** un visitante con animaciones habilitadas, **When** carga la home, **Then** ve el momento orquestado (secuencia de entrada/hero) una sola vez y microinteracciones discretas al interactuar.
2. **Given** un visitante con `prefers-reduced-motion` activado, **When** navega, **Then** no se ejecutan animaciones no esenciales y el contenido permanece completo y legible.
3. **Given** un visitante que usa teclado, **When** tabula por la página, **Then** cada elemento interactivo muestra un estado de foco visible.
4. **Given** las cifras del hero, **When** entran en el viewport, **Then** el conteo se anima una única vez y no se repite en scrolls posteriores.

---

### Edge Cases

- **Contenido largo variable**: títulos, citas o textos más largos de lo previsto no deben romper la jerarquía ni desbordar horizontalmente (el cuerpo de la página nunca hace scroll lateral).
- **Imágenes heredadas de baja resolución o proporción distinta**: el nuevo layout debe encuadrarlas con dignidad sin deformarlas.
- **Tema del sistema**: el sitio debe verse correcto tanto en preferencia clara como oscura del sistema operativo, y responder al conmutador de tema si se ofrece.
- **Sin JavaScript o carga lenta**: el contenido y la jerarquía visual principal se mantienen; el movimiento es un adorno que degrada con elegancia.
- **Página sin datos "de récord"** (p.ej. una sección sin cifras): el formato debe funcionar igualmente sin huecos vacíos.
- **Regresión sobre la migración**: aplicar el rediseño no debe reintroducir dependencias externas ni romper redirecciones, metadatos o analítica ya resueltos.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sitio MUST sustituir la paleta heredada (gris `#424549`, azul `#1f6fff`, rojo `#da485a`) por la paleta aprobada: papel cálido, tinta, ámbar de resina `#B4601C` como acento único usado con mesura, verde petróleo `#133C3A` para bloques oscuros, y neutros de apoyo (slate, líneas).
- **FR-002**: El sitio MUST ofrecer tema claro y tema oscuro completos, respetando la preferencia del sistema y manteniendo contraste de texto suficiente (nivel AA) en ambos.
- **FR-003**: El sitio MUST implementar un sistema tipográfico con contraste real entre roles: una familia display para titulares (peso alto, tracking ajustado), una serif editorial para frases destacadas, citas y cifras, una familia de cuerpo legible (~65 caracteres por línea) y una familia de utilidad (versalitas/monospace) para etiquetas y metadatos, sobre una escala tipográfica fija.
- **FR-004**: El sitio MUST rediseñar el hero de la home para comunicar la propuesta de valor mediante jerarquía tipográfica y cifras destacadas del relato deporte↔negocio, sustituyendo el muro de texto largo actual (que se conserva de forma resumida/reubicada).
- **FR-005**: El sistema visual MUST aplicarse de forma coherente a TODAS las páginas: home, trayectoria, proyectos, marketing, gestión deportiva, libros recomendados, índices de blog, artículos de blog y página 404.
- **FR-006**: El sitio MUST reformular los recursos-cliché: la sección de fortalezas/trayectoria se presenta como datos/récords en lugar de barras de progreso porcentuales; las referencias como citas editoriales sin estrellas; las tarjetas de "qué ofrezco" con índice y etiquetas contenidas.
- **FR-007**: El sitio MUST definir componentes compartidos reutilizables (navegación, pie, tarjetas, cita/testimonio, cabeceras de sección, listado de blog) que garanticen la coherencia entre páginas y el estilado automático de contenido nuevo.
- **FR-008**: El sitio MUST incorporar movimiento expresivo con un momento orquestado (secuencia de carga y/o presencia en el hero) y microinteracciones discretas (elevación de tarjetas y borde de acento al pasar el cursor, revelados al hacer scroll, conteo de cifras una única vez al entrar en viewport).
- **FR-009**: El sitio MUST desactivar todas las animaciones no esenciales cuando el visitante tenga activada la preferencia de movimiento reducido, conservando el contenido completo y legible.
- **FR-010**: Todos los elementos interactivos MUST presentar un estado de foco visible y ser operables con teclado.
- **FR-011**: El rediseño MUST conservar el contenido textual y las imágenes existentes (rediseño de forma, no de contenido): se reordena y jerarquiza, no se reescribe el mensaje ni se añade contenido editorial nuevo.
- **FR-012**: El rediseño MUST preservar íntegramente lo conseguido en la migración 001: rutas limpias, redirecciones 301 de las URLs `.html` antiguas (incluidas las de mayúsculas), metadatos SEO/Open Graph/Twitter por página, sitemap y robots, analítica GTM con consent mode, consentimiento de cookies propio, envío del formulario Typeform y assets autoalojados sin dependencias del CDN de Webflow.
- **FR-013**: El sitio rediseñado MUST mantener o mejorar las puntuaciones de rendimiento, SEO y accesibilidad (≥90 sobre 100) en la home y en un artículo del blog respecto a la línea base de la migración.
- **FR-014**: El layout rediseñado MUST ser responsive y no producir scroll horizontal del cuerpo de la página en ningún tamaño de pantalla objetivo (móvil, tablet, escritorio).
- **FR-015**: El sitio MUST documentar las familias tipográficas de producción elegidas (display grotesca, serif editorial, cuerpo, utilidad) y su modo de carga autoalojada, sin depender de CDNs de fuentes en tiempo de ejecución.

### Key Entities *(include if data involved)*

- **Sistema de diseño (design system)**: conjunto de decisiones visuales compartidas. Atributos: tokens de color (claro/oscuro), escala y roles tipográficos, escala de espaciado, radios, sombras, reglas de movimiento.
- **Token de diseño**: valor nombrado reutilizable (color, tipo, espacio) que actúa como fuente de verdad para todas las páginas y componentes.
- **Componente de UI**: pieza visual reutilizable (navegación, pie, tarjeta, cita, cabecera de sección, listado de blog) con estados (normal, hover, foco).
- **Página**: unidad navegable que compone contenido existente con el nuevo sistema (home, trayectoria, proyectos, marketing, gestión deportiva, libros, índices y artículos de blog, 404).
- **Récord de trayectoria**: unidad de la "hoja de récords" (año/periodo, hito, disciplina deporte/negocio) que sustituye a las barras de progreso.
- **Referencia**: testimonio editorial (cita, autoría/cargo) sin puntuación de estrellas.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100% de las páginas del sitio (home, trayectoria, proyectos, marketing, gestión deportiva, libros, índices y artículos de blog, 404) aplica el nuevo sistema visual de forma coherente.
- **SC-002**: El 0% de la superficie visible del sitio usa los tres colores heredados de la plantilla (`#424549`, `#1f6fff`, `#da485a`).
- **SC-003**: El sitio se muestra correcto y con contraste de texto AA tanto en preferencia de tema claro como oscuro (100% de páginas verificadas en ambos temas).
- **SC-004**: No queda en el sitio ninguna barra de progreso porcentual ni ninguna puntuación por estrellas; la trayectoria y las referencias usan los formatos editoriales acordados (verificable página a página).
- **SC-005**: La home y un artículo del blog mantienen puntuaciones ≥90 en rendimiento, SEO y accesibilidad en una auditoría estándar, iguales o mejores que la línea base de la migración.
- **SC-006**: El 100% de las redirecciones 301, metadatos SEO por página, sitemap/robots, analítica, consentimiento y formulario que funcionaban tras la migración siguen funcionando tras el rediseño (sin regresiones).
- **SC-007**: Con "movimiento reducido" activado, el 100% del contenido sigue disponible y legible y no se ejecutan animaciones no esenciales.
- **SC-008**: Navegando solo con teclado, el 100% de los elementos interactivos muestra foco visible y es operable.
- **SC-009**: Ningún tamaño de pantalla objetivo (móvil/tablet/escritorio) produce scroll horizontal del cuerpo de la página.
- **SC-010**: Un revisor externo, comparando el sitio con la versión anterior, identifica el nuevo como "profesional, maduro, sobrio y elegante" y percibe el relato deporte↔negocio (evaluación cualitativa de aceptación con el cliente).

## Assumptions

- La dirección visual (paleta, tipografía, tono, nivel de movimiento, alcance) quedó **aprobada** en la sesión de brainstorming previa; este spec la formaliza y no la reabre.
- El contenido textual e imágenes actuales son la fuente de verdad de contenido; el rediseño trabaja sobre ellos sin generar contenido editorial nuevo.
- La base técnica es el proyecto Next.js resultante de la migración 001, que se conserva; el rediseño se aplica de forma incremental sobre ella.
- Las familias tipográficas de producción se autoaljan (como ya se hace con las fuentes actuales), sin dependencia de CDNs en tiempo de ejecución.
- El dominio de producción sigue siendo `www.robertosfweb.es` y la plataforma de despliegue no cambia.
- Las cifras del relato (p.ej. "10+ años", "110%") se confirmarán/ajustarán con el cliente durante la implementación; son placeholders de dirección, no datos verificados.
- Fuera de alcance: nuevo contenido editorial, nuevos proyectos o secciones, rediseño de la arquitectura de información (el mapa de páginas se mantiene) y cualquier backend propio.
