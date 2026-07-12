# Feature Specification: Actualización de perfil profesional y proyectos de negocio deportivo

**Feature Branch**: `003-perfil-sport-business`

**Created**: 2026-07-12

**Status**: Implementado (2026-07-12). GS360play **retirado por confidencialidad** a petición del titular (restaurable — ver comentario en `app/proyectos/page.tsx`). Contenido provisional pendiente de afinar: ficha de AMS, Sport Funnel y redacción definitiva de funciones de HubIN (FR-020)

**Input**: User description: "Actualización de perfil profesional y proyectos de negocio deportivo (feature 003), tras el rediseño visual (002). Corregir la información profesional desactualizada de la web y ampliarla con la trayectoria de sport business, cerrando el arco narrativo 'del parqué a la dirección' en el presente."

## Contexto

El sitio es el portfolio personal de Roberto Sánchez, ya migrado a Next.js (feature 001) y con el sistema visual rediseñado (feature 002). Las páginas relevantes son la home, `trayectoria`, `gestión deportiva` y `proyectos`.

El problema de negocio es que **el contenido está factualmente desactualizado**: la web presenta como empleo actual un puesto (Decathlon) que ya terminó, omite el rol profesional actual del titular (HubIN) y muestra el máster como "en curso" cuando está finalizado. Además, el relato "del parqué a la dirección" cuenta de dónde viene el titular pero no cierra el arco en el presente (consultoría de negocio deportivo), y la trayectoria de *sport business* real —con proyectos y logros concretos— no está representada.

Esta feature es una actualización de **contenido y estructura de información** sobre el sistema de diseño existente. **No** es un rediseño visual.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - La web refleja la situación profesional real y actual (Priority: P1)

Un visitante (reclutador, cliente potencial, contacto del sector) llega a la home o a la página de trayectoria y ve, sin ambigüedad, cuál es el puesto **actual** del titular, qué puestos son **pasados** y qué formación está **terminada**. Ningún dato desactualizado le induce a error.

**Why this priority**: Es el problema crítico. Presentar como "actual" un trabajo terminado hace más de un año y omitir el puesto de hoy daña la credibilidad y es factualmente incorrecto. Corregirlo es la razón de ser de la feature y aporta valor por sí solo.

**Independent Test**: Se puede probar de forma aislada revisando la timeline de trayectoria y la "Hoja de récords" de la home: HubIN aparece como rol actual, Decathlon como experiencia cerrada con su cargo final, y el máster como finalizado. No requiere ninguno de los bloques posteriores.

**Acceptance Scenarios**:

1. **Given** un visitante en la home, **When** consulta la "Hoja de récords", **Then** el hito marcado como actual/presente corresponde a HubIN (Project Manager & Sport Business Consultant), no a Decathlon ni al máster.
2. **Given** un visitante en la página de trayectoria, **When** consulta la timeline de experiencias, **Then** HubIN figura como experiencia más reciente y en curso, y Decathlon figura como experiencia cerrada con cargo final "Líder de segunda vida y servicio postventa".
3. **Given** un visitante que revisa la formación, **When** localiza el máster en Gestión empresarial del deporte, **Then** aparece como finalizado (2021–2022) y en ningún punto de la web se le describe como "en curso" ni con la etiqueta "HOY".
4. **Given** cualquier página del sitio, **When** un visitante busca el empleo actual del titular, **Then** no encuentra ninguna referencia a Decathlon como puesto vigente.

---

### User Story 2 - El relato posiciona al titular en "sport business" y cierra en el presente (Priority: P2)

Un visitante entiende, ya desde el hero de la home, que el titular es hoy un profesional del negocio deportivo (Sport Business Consultant / Project Manager / experto en automatizaciones) y no solo un ex-deportista reconvertido. El arco narrativo culmina en "hoy profesionaliza entidades deportivas aplicando negocio + tecnología", respaldado por cifras reales.

**Why this priority**: Consolida el posicionamiento. Una vez los datos son correctos (US1), el mensaje debe apuntar al presente y al valor diferencial. Aporta valor de marca personal, pero depende de que los hechos base sean correctos.

**Independent Test**: Se puede probar revisando el hero (roles y cifras), el lede y la sección intro de la home, y el texto "Conoce mi historia" de trayectoria: el discurso cierra en el presente y las tres cifras del hero son datos reales verificables, no placeholders.

**Acceptance Scenarios**:

1. **Given** un visitante en el hero de la home, **When** lee los roles rotatorios/listados, **Then** son "Sport Business Consultant", "Project Manager" y "Experto en automatizaciones".
2. **Given** un visitante en el hero, **When** observa las tres cifras destacadas, **Then** reflejan datos reales verificables (p. ej. asistentes de un congreso coordinado, ponentes gestionados, años de deporte de élite) y no valores marcados como placeholder.
3. **Given** un visitante que lee el relato (lede del hero, intro deporte/negocio, "Conoce mi historia"), **When** llega al final del arco, **Then** el mensaje cierra en el presente profesional (profesionalización de entidades deportivas) y no en "dejé el deporte y me reconvertí".
4. **Given** un visitante en la página de Gestión Deportiva, **When** lee la metodología, **Then** esta aparece respaldada por al menos un caso real (GS360play y/o la coordinación del Galicia Sportech Congress) en lugar de ser exclusivamente abstracta.

---

### User Story 3 - Los proyectos de negocio deportivo son visibles y prioritarios (Priority: P3)

Un visitante interesado en el trabajo del titular entra en la página de Proyectos y encuentra, en primer lugar, los proyectos de **negocio deportivo** (AMS, GS360play, Galicia Sportech Congress, Sport Funnel, Plan Estratégico de Balonmano) y, en segundo plano, los proyectos de **software** (repos existentes de Angular/Node).

**Why this priority**: Amplía el portfolio con lo más relevante hoy, pero es lo más dependiente de contenido aún pendiente (fichas, enlaces, imágenes, métricas). Puede entregarse después de US1 y US2 sin bloquearlas.

**Independent Test**: Se puede probar revisando la página de Proyectos: existen dos bloques claramente separados, "Negocio deportivo" arriba y "Software" abajo, con los proyectos de negocio listados en el orden de prioridad definido y los repos de software conservados debajo.

**Acceptance Scenarios**:

1. **Given** un visitante en la página de Proyectos, **When** carga la página, **Then** ve primero un bloque "Negocio deportivo" y, debajo, un bloque "Software".
2. **Given** el bloque "Negocio deportivo", **When** el visitante lo recorre, **Then** aparecen AMS, GS360play, Galicia Sportech Congress, Sport Funnel y Plan Estratégico de Balonmano, en ese orden de prioridad.
3. **Given** el bloque "Software", **When** el visitante lo recorre, **Then** conserva los proyectos de software actuales (repos de Angular/Node) sin pérdida de información.
4. **Given** un proyecto de negocio con enlace/imagen disponible, **When** el visitante interactúa, **Then** puede acceder al recurso público; **y** cuando un proyecto aún no tiene enlace/imagen, se muestra como ficha de solo texto sin enlaces rotos ni imágenes vacías.
5. **Given** el proyecto Galicia Sportech Congress, **When** el visitante lee su ficha, **Then** refleja coordinación de las ediciones 2025 (y 2026 en marcha) y ponencia en la edición 2024.

---

### Edge Cases

- **Contenido pendiente**: varios proyectos de negocio (especialmente AMS y las métricas de GS360play) y la redacción definitiva de las funciones de HubIN aún no están confirmados. La web debe poder publicarse con fichas de solo texto / copy provisional sin enlaces rotos, imágenes vacías ni cifras inventadas.
- **Datos no publicables**: si una métrica resulta confidencial o no verificable, se omite en lugar de estimarse.
- **Coherencia entre páginas**: un mismo hecho (p. ej. estado del máster, rol actual) no debe aparecer con dos estados distintos en home vs. trayectoria.
- **Fechas sin precisar**: el fin de Decathlon se muestra sin fecha exacta (rango 2022–2025); la representación temporal no debe exigir un día/mes concreto.
- **Cifras del hero pendientes de afinar**: las etiquetas de las cifras pueden requerir ajuste fino; deben poder editarse sin romper el layout ni la animación de conteo.

## Requirements *(mandatory)*

### Functional Requirements

**Bloque A — Corrección factual**

- **FR-001**: El sistema MUST presentar HubIN como el puesto profesional actual del titular, con cargo "Project Manager & Sport Business Consultant", inicio en febrero de 2025, ubicación Vigo y modalidad híbrida.
- **FR-002**: El puesto de HubIN MUST aparecer tanto en la timeline de la página de trayectoria como en la "Hoja de récords" de la home, como hito actual/presente.
- **FR-003**: El sistema MUST presentar Decathlon como experiencia **cerrada** (rango 2022–2025, sin fecha exacta de fin) y MUST eliminar cualquier etiqueta de "Actualidad" asociada a Decathlon.
- **FR-004**: El cargo mostrado para Decathlon MUST ser "Líder de segunda vida y servicio postventa" (sustituyendo al actual "Desarrollador de negocio - Ventas").
- **FR-005**: El sistema MUST presentar el máster en Gestión empresarial del deporte como **finalizado** (2021–2022) y MUST eliminar todo estado "en curso" o etiqueta "HOY" asociado al máster, tanto en la home como en trayectoria.
- **FR-006**: Las funciones de HubIN mostradas MUST ser (de forma provisional): liderazgo de la plataforma de streaming GS360play; diseño y coordinación de proyectos para entidades deportivas; coordinación del Galicia Sportech Congress. Esta redacción es provisional y se refinará en una iteración posterior.

**Bloque B — Narrativa y posicionamiento**

- **FR-007**: El hero de la home MUST mostrar como roles del titular "Sport Business Consultant", "Project Manager" y "Experto en automatizaciones", sustituyendo a los actuales ("Marketing digital / Desarrollador de negocio / SDR").
- **FR-008**: Las tres cifras destacadas del hero MUST reflejar datos reales verificables aportados por el titular, sustituyendo los placeholders actuales (10+/110%/2). Datos disponibles: ~500 asistentes del Galicia Sportech Congress coordinado; 30+ ponentes de la sala de innovación coordinada en The Way Startup Summit (~1.000 asistentes); 10+ años de deporte de élite.
- **FR-009**: El sistema MUST NOT mostrar cifras marcadas como placeholder o sin respaldo real en el hero de la home.
- **FR-010**: El relato del sitio (lede del hero, sección intro deporte/negocio de la home y texto "Conoce mi historia" de trayectoria) MUST cerrar el arco en el presente profesional, transmitiendo "hoy profesionalizo entidades deportivas aplicando negocio + tecnología" en lugar de terminar en la reconversión tras el deporte.
- **FR-011**: La página de Gestión Deportiva MUST respaldar su metodología con al menos un caso real (GS360play y/o coordinación del Galicia Sportech Congress), reduciendo el carácter puramente abstracto actual.

**Bloque C — Proyectos de negocio deportivo**

- **FR-012**: La página de Proyectos MUST organizarse en dos bloques diferenciados: "Negocio deportivo" (primero) y "Software" (segundo).
- **FR-013**: El bloque "Negocio deportivo" MUST listar, en este orden de prioridad: AMS (Athlete Management System), GS360play, Galicia Sportech Congress, Sport Funnel y Plan Estratégico de Balonmano.
- **FR-014**: El bloque "Software" MUST conservar los proyectos de software existentes (repos de Angular/Node) sin pérdida de información respecto al estado actual.
- **FR-015**: Cada ficha de proyecto de negocio MUST poder representarse solo con texto cuando no haya enlace público ni imagen disponibles, sin generar enlaces rotos ni espacios de imagen vacíos.
- **FR-016**: La ficha del Galicia Sportech Congress MUST reflejar coordinación de las ediciones 2025 (y 2026 en preparación) y ponencia en la edición 2024.

**Transversales**

- **FR-017**: El sistema MUST mantener la coherencia factual entre páginas: cada hecho (rol actual, estado del máster, estado de Decathlon) se presenta con un único estado consistente en toda la web.
- **FR-018**: El sistema MUST NOT exponer el email personal del titular; el contacto se mantiene a través de los canales existentes (Typeform y LinkedIn).
- **FR-019**: Los cambios MUST reutilizar el sistema visual y los componentes existentes (feature 002) sin introducir un rediseño visual.
- **FR-020**: El copy y los datos aún no confirmados (fichas de proyectos de negocio, ficha completa de AMS, métricas de GS360play, redacción definitiva de funciones de HubIN) MUST poder marcarse como provisionales sin bloquear la publicación del resto de correcciones.

### Key Entities

- **Experiencia profesional**: puesto ocupado por el titular. Atributos: periodo, cargo, entidad, ubicación, modalidad, estado (actual/cerrado), funciones/líneas. Se muestra en timeline de trayectoria y "Hoja de récords" de la home.
- **Formación**: estudio o titulación. Atributos: periodo, título, entidad, estado (finalizado/en curso), líneas/temario.
- **Hito de la "Hoja de récords"**: entrada resumida de la trayectoria en la home. Atributos: periodo/etiqueta temporal, título, detalle, disciplina (deporte/formación/negocio).
- **Cifra destacada del hero**: dato numérico verificable. Atributos: valor, sufijo, etiqueta, fuente/respaldo.
- **Proyecto de negocio deportivo**: iniciativa profesional del ámbito sport business. Atributos: nombre, categoría (negocio deportivo), descripción, rol del titular, enlace público (opcional), imagen (opcional), estado (confirmado/provisional), prioridad de orden.
- **Proyecto de software**: repo existente. Atributos: nombre, descripción, enlace, imagen. (Sin cambios de contenido.)
- **Rol/etiqueta del hero**: descriptor profesional mostrado en el hero.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de las referencias al empleo actual del titular en el sitio apuntan a HubIN; ninguna presenta Decathlon como puesto vigente.
- **SC-002**: El estado del máster es "finalizado" en el 100 % de las páginas donde aparece; cero apariciones de "en curso" o "HOY" asociadas al máster.
- **SC-003**: Un visitante puede identificar el rol profesional actual del titular en menos de 10 segundos desde que carga la home (visible en hero y/o "Hoja de récords").
- **SC-004**: Las tres cifras del hero corresponden a datos reales verificables aportados por el titular; cero cifras marcadas como placeholder.
- **SC-005**: La página de Proyectos presenta el bloque "Negocio deportivo" antes que el de "Software", con los cinco proyectos de negocio en el orden de prioridad definido.
- **SC-006**: Cero enlaces rotos e imágenes vacías en las fichas de proyectos, incluidas las que aún tienen contenido provisional.
- **SC-007**: Ningún hecho clave (rol actual, estado del máster, estado de Decathlon) aparece con dos estados contradictorios entre home y trayectoria.
- **SC-008**: La actualización se completa sin cambios en el sistema visual/tema respecto a la feature 002 (paridad visual salvo el contenido modificado).

## Assumptions

- El titular (Roberto Sánchez) es la fuente de verdad de los datos profesionales; los valores confirmados en la sesión de validación prevalecen sobre el informe de LinkedIn de origen.
- El fin de Decathlon se representa como rango 2022–2025 sin día/mes exacto, por decisión del titular.
- Las funciones de HubIN son provisionales y se refinarán con un informe posterior; se publican como aproximación válida entretanto.
- Las métricas de GS360play y la ficha completa de AMS se recabarán mediante un cuestionario a una fuente externa (agente/asistente del titular) y llegarán después; hasta entonces se representan como contenido provisional de solo texto.
- Las etiquetas exactas de las tres cifras del hero pueden ajustarse en implementación sin cambiar la naturaleza (datos reales verificables).
- Se reutilizan los componentes y tokens del sistema de diseño existente (feature 002); no se crean nuevos patrones visuales.
- El alcance es contenido/estructura de información; no incluye nuevos proyectos de software, ni cambios de diseño visual, ni las meta-mejoras del perfil de LinkedIn (posicionamiento, fechas anómalas), que quedan fuera.

## Out of Scope

- Exponer el email personal del titular o añadir nuevos canales de contacto.
- Rediseño visual, cambios de tema o de sistema de diseño (cubiertos por feature 002).
- Creación de nuevos proyectos de software.
- Incorporar las críticas/meta-observaciones del informe de LinkedIn sobre el propio perfil.
- Redacción definitiva de funciones de HubIN, fichas cerradas de AMS y métricas finales de GS360play (llegarán en una iteración posterior con nuevos datos).

## Dependencias

- Datos pendientes del titular / fuente externa: fichas (descripción, rol, enlace, imagen) de los proyectos de negocio; ficha completa de AMS; métricas publicables de GS360play; redacción definitiva de funciones de HubIN.
- Sistema de diseño y componentes de la feature 002 (hero, StatFigure, RecordList, timeline, tarjetas de proyecto).
