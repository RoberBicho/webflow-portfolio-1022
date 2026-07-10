# Feature Specification: Migración del portfolio Webflow a web moderna mantenible

**Feature Branch**: `001-webflow-nextjs-migration`

**Created**: 2026-07-10

**Status**: Draft

**Input**: User description: "Migrar el portfolio estático de Roberto Sánchez (exportación de Webflow) a una web moderna, manteniendo el diseño actual fiel 1:1, con blog gestionable, assets propios, SEO preservado e integraciones reimplementadas. Fuera de alcance: rediseño y contenido nuevo."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Visitante navega el sitio idéntico al actual (Priority: P1)

Una persona que visita el portfolio (posible empleador, cliente o contacto profesional) accede a la home y recorre las páginas (trayectoria, proyectos, libros, gestión deportiva) y los artículos del blog. Ve exactamente el mismo diseño, textos, imágenes y comportamiento que en el sitio actual, pero cargando más rápido y sin depender de servicios externos frágiles.

**Why this priority**: Es el núcleo del proyecto. Si el sitio migrado no reproduce fielmente la experiencia actual, la migración fracasa y se pierde el trabajo de diseño ya existente. Entrega valor por sí sola: un sitio equivalente pero sobre una base mantenible.

**Independent Test**: Abrir cada página del sitio migrado junto a su equivalente actual y comprobar paridad visual y de contenido; verificar que ninguna imagen ni recurso se sirve desde el CDN de Webflow.

**Acceptance Scenarios**:

1. **Given** el sitio migrado publicado, **When** el visitante abre la home, **Then** ve el mismo diseño, textos e imágenes que en el sitio actual, sin diferencias visuales perceptibles.
2. **Given** cualquiera de las páginas o artículos, **When** se cargan, **Then** todas las imágenes, iconos y el vídeo se sirven desde el propio dominio (no desde `uploads-ssl.webflow.com`).
3. **Given** los widgets interactivos (menú responsive, carrusel de referencias, barras de progreso), **When** el visitante interactúa con ellos, **Then** funcionan igual que en el sitio actual sin depender de jQuery ni de la librería de Webflow.

---

### User Story 2 - Buscadores y enlaces existentes siguen funcionando (Priority: P1)

Un motor de búsqueda o una persona que llega desde un enlace antiguo (indexado o compartido, con extensión `.html`) accede al contenido sin errores 404 y con la misma información SEO (título, descripción, tarjetas para redes sociales) que hoy posiciona el sitio.

**Why this priority**: El sitio depende del posicionamiento orgánico y de enlaces ya difundidos. Perder indexación o romper URLs antiguas destruiría el tráfico existente. Es tan crítico como la paridad visual.

**Independent Test**: Solicitar las URLs antiguas `*.html` y comprobar que redirigen (301) a las nuevas rutas limpias; inspeccionar los metadatos de cada página y compararlos con los actuales.

**Acceptance Scenarios**:

1. **Given** una URL antigua como `/blog.html`, **When** se solicita, **Then** el sistema redirige permanentemente (301) a la ruta nueva equivalente.
2. **Given** cualquier página, **When** un buscador o red social la rastrea, **Then** encuentra el mismo título, descripción, imagen Open Graph y tarjeta de Twitter que en el sitio actual.
3. **Given** el sitio migrado, **When** un rastreador accede, **Then** existe un sitemap y un archivo robots que exponen todas las páginas públicas.
4. **Given** los dos artículos actuales sobre "transformación digital" que hoy comparten título y descripción idénticos, **When** se publican, **Then** cada uno tiene metadatos únicos (o se consolidan en uno solo).

---

### User Story 3 - El propietario publica y edita artículos del blog fácilmente (Priority: P2)

Roberto (o quien mantenga el sitio) quiere añadir o editar un artículo del blog sin tocar plantillas ni maquetación, escribiendo el contenido en un formato sencillo con sus datos de título, descripción y categoría, y que aparezca automáticamente en el índice correspondiente (deportivo o marketing).

**Why this priority**: Habilita la fase posterior de "añadir más información" y elimina el cuello de botella actual (editar en Webflow y reexportar). No es imprescindible para la paridad inicial, por eso es P2.

**Independent Test**: Crear un artículo nuevo en el formato de contenido definido y comprobar que aparece publicado, con su SEO y en el índice de su categoría, sin editar código de plantillas.

**Acceptance Scenarios**:

1. **Given** un artículo nuevo escrito en el formato de contenido, **When** se construye el sitio, **Then** aparece publicado con su propia URL y metadatos.
2. **Given** un artículo etiquetado como "deportivo" o "marketing", **When** se publica, **Then** aparece automáticamente en el índice de blog correspondiente.

---

### User Story 4 - Analítica, formulario y consentimiento siguen operativos (Priority: P2)

El propietario necesita seguir midiendo visitas, recibir mensajes por el formulario de contacto y cumplir con el consentimiento de cookies, igual que en el sitio actual.

**Why this priority**: Son funciones de negocio activas (medición y captación), pero secundarias respecto a la paridad visual y el SEO.

**Independent Test**: Cargar el sitio y comprobar que la analítica registra la visita, que el formulario envía correctamente y que el aviso de cookies aparece y gobierna la analítica.

**Acceptance Scenarios**:

1. **Given** el sitio publicado, **When** un visitante navega, **Then** la analítica (contenedor de etiquetas actual) registra la visita.
2. **Given** el formulario de contacto, **When** el visitante lo envía, **Then** el mensaje llega a su destino como hoy.
3. **Given** un visitante nuevo, **When** entra por primera vez, **Then** ve el aviso de cookies y su elección condiciona la activación de la analítica.

---

### Edge Cases

- **Ruta inexistente**: al pedir una URL que no existe, el sistema muestra la página 404 equivalente a la actual.
- **Sitio Webflow dado de baja**: aunque el sitio original desaparezca, la web migrada sigue mostrando todas sus imágenes, iconos y vídeo (autoalojados).
- **Visitante sin JavaScript o con conexión lenta**: el contenido principal (textos, imágenes) sigue siendo legible; los adornos interactivos degradan con elegancia.
- **Enlace antiguo con mayúsculas** (`/librosRecomendados.html`, `/gestionDeportiva.html`): la redirección funciona pese al cambio a rutas en minúsculas.
- **Contenido SEO duplicado** entre artículos: se detecta y resuelve para no penalizar el posicionamiento.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sitio migrado MUST reproducir de forma visualmente fiel (1:1) el diseño, la maquetación, los textos y las imágenes de las 15 páginas actuales, sin rediseño.
- **FR-002**: El sistema MUST servir todas las imágenes, iconos, favicon y el vídeo desde el propio dominio, sin ninguna dependencia en tiempo de ejecución del CDN de Webflow.
- **FR-003**: El sistema MUST optimizar los recursos gráficos (formatos modernos y tamaños adecuados) para mejorar el tiempo de carga respecto al sitio actual.
- **FR-004**: El sitio MUST reimplementar los componentes interactivos (menú de navegación responsive, carrusel/slider de referencias, barras de progreso, tarjetas) sin usar jQuery ni la librería de Webflow, manteniendo su comportamiento actual.
- **FR-005**: El sistema MUST eliminar las dependencias obsoletas del sitio actual (jQuery, cargador de fuentes por CDN, compatibilidad con navegadores heredados tipo IE8, widget de autenticación no usado, gestor de cookies de terceros) sustituyéndolas por soluciones propias o modernas.
- **FR-006**: Cada página MUST exponer los mismos metadatos SEO que hoy (título, descripción, Open Graph, Twitter card) y ser rastreable por buscadores en el contenido servido inicialmente.
- **FR-007**: El sistema MUST redirigir permanentemente (301) cada URL antigua con extensión `.html` a su nueva ruta limpia equivalente, incluyendo las que hoy usan mayúsculas.
- **FR-008**: El sistema MUST generar un sitemap y un archivo robots que incluyan todas las páginas públicas y apunten al dominio de producción `www.robertosfweb.es`.
- **FR-009**: El contenido del blog (6 artículos actuales) MUST poder crearse y editarse en un formato de contenido sencillo, sin modificar plantillas ni maquetación, con sus metadatos (título, descripción, imagen, fecha, categoría).
- **FR-010**: Los índices de blog MUST listar automáticamente los artículos según su categoría (deportivo / marketing).
- **FR-011**: El sistema MUST mantener operativa la analítica actual (contenedor de etiquetas GTM existente) y el envío del formulario de contacto (Typeform).
- **FR-012**: El sistema MUST presentar un aviso de consentimiento de cookies que gobierne la activación de la analítica.
- **FR-013**: El sistema MUST resolver el contenido SEO duplicado entre los dos artículos de "transformación digital" (metadatos únicos o consolidación).
- **FR-014**: El sistema MUST conservar los archivos originales de Webflow como referencia (no publicados) durante la migración.
- **FR-015**: El sitio MUST mostrar una página de error 404 equivalente a la actual para rutas inexistentes.

### Key Entities *(include if feature involves data)*

- **Página**: unidad de contenido navegable (home, trayectoria, proyectos, libros, gestión deportiva, índices de blog, 404). Atributos: título, descripción, metadatos sociales, ruta, contenido.
- **Artículo de blog**: entrada de contenido editorial. Atributos: título, descripción, imagen destacada, fecha, categoría (deportivo/marketing), cuerpo, ruta (slug).
- **Recurso (asset)**: imagen, icono o vídeo autoalojado. Atributos: nombre legible, formato optimizado, ubicación en el dominio propio.
- **Redirección**: correspondencia entre una URL antigua `.html` y su ruta nueva, de tipo permanente (301).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100% de las 15 páginas actuales tiene su equivalente en el sitio migrado, con paridad visual y de contenido validada página a página.
- **SC-002**: El 0% de las peticiones del sitio publicado se dirige al CDN de Webflow ni a jQuery/librería de Webflow (verificable en el panel de red del navegador).
- **SC-003**: El 100% de las URLs antiguas `.html` responde con una redirección 301 a la ruta nueva correcta.
- **SC-004**: Cada página migrada conserva título, descripción y tarjetas sociales equivalentes a las del sitio actual (100% de paridad de metadatos).
- **SC-005**: La web migrada obtiene una puntuación de rendimiento, SEO y accesibilidad ≥ 90 (sobre 100) en una auditoría estándar, en la home y en un artículo del blog.
- **SC-006**: Añadir un artículo nuevo requiere editar un único archivo de contenido y ningún archivo de plantilla o maquetación.
- **SC-007**: El sitio sigue mostrando todas las imágenes y el vídeo aunque se desactive el sitio Webflow original.
- **SC-008**: El tiempo de carga percibido de la home mejora respecto al sitio actual (menor peso transferido y menos peticiones de terceros).

## Assumptions

- El diseño actual se considera la referencia de verdad; cualquier incoherencia visual existente se replica salvo que sea claramente un error roto (se documenta si se corrige).
- El widget de autenticación (authpack) presente en el sitio actual no aporta funcionalidad viva; se retira tras confirmarlo. Si resultara estar en uso, se replantea.
- El formulario de contacto seguirá gestionándose con el proveedor externo actual (Typeform); no se construye backend propio de formularios.
- La analítica continúa a través del contenedor de etiquetas GTM existente; no se cambia la configuración de medición, solo su forma de carga.
- El dominio de producción es `www.robertosfweb.es` y el despliegue se hará en una plataforma de hosting de sitios estáticos/modernos.
- El rediseño visual y la incorporación de contenido nuevo (más proyectos, artículos o secciones) quedan explícitamente fuera de esta especificación y se abordarán en fases posteriores.
- Las imágenes y el vídeo actualmente accesibles en el CDN de Webflow siguen disponibles para su descarga durante la migración.
