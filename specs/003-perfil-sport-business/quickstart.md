# Quickstart / Guía de validación (003)

Cómo verificar que la actualización de perfil funciona de extremo a extremo. Al ser una feature de contenido, la validación es principalmente **visual y factual** más el paso de calidad de build.

## Prerrequisitos

- Node instalado; dependencias ya presentes (`package.json`).
- Estar en la rama `003-perfil-sport-business`.

## Puesta en marcha

```bash
npm run dev      # servidor de desarrollo (http://localhost:3000)
```

Para la comprobación de calidad antes de dar por terminado:

```bash
npm run lint     # ESLint (next lint)
npm run build    # type-check + build de producción (debe pasar sin errores)
```

> Nota: `prebuild` ejecuta `optimize:images`; si se añaden imágenes nuevas de proyectos, colócalas en `public/assets/img/` antes del build.

---

## Escenarios de validación

Cada escenario mapea a una historia de usuario y sus criterios de éxito.

### US1 — Verdad factual (P1) · `/` y `/trayectoria`

1. Abrir `/`. En la **Hoja de récords**, el hito presente es **HubIN** (Project Manager & Sport Business Consultant), etiqueta *Negocio*. → SC-001, FR-002.
2. En ninguna parte de `/` aparece Decathlon como empleo vigente ni el máster como "HOY/en curso". → SC-001, SC-002.
3. Abrir `/trayectoria` → pestaña *Experiencias*: **HubIN** es el ítem más reciente y en curso; **Decathlon** figura cerrado (2022–2025) con cargo "Líder de segunda vida y servicio postventa", sin "Actualidad". → FR-003, FR-004.
4. Pestaña *Estudios*: el máster aparece **finalizado** (2021–2022), sin "Actualidad". → FR-005, SC-002.
5. Contrastar `/` vs `/trayectoria`: el estado de HubIN, Decathlon y máster es idéntico en ambas. → FR-017, SC-007.

**Esperado**: cero referencias contradictorias; el rol actual se identifica en <10 s en la home (SC-003).

### US2 — Posicionamiento (P2) · `/`, `/trayectoria`, `/gestion-deportiva`

1. Hero de `/`: los roles son **Sport Business Consultant · Project Manager · Experto en automatizaciones**. → FR-007.
2. Hero de `/`: las tres cifras muestran datos reales (p. ej. 500 asistentes / 30+ ponentes / 10+ años); ninguna es placeholder. Verificar que la animación de conteo funciona y que con `prefers-reduced-motion: reduce` se muestran estáticas. → FR-008, FR-009, SC-004.
3. Leer lede del hero + intro deporte/negocio + `STORY` de trayectoria: el relato **cierra en el presente** (profesionalización de entidades deportivas), no en "me reconvertí". → FR-010.
4. `/gestion-deportiva`: la metodología cita al menos un **caso real** (GS360play y/o Galicia Sportech Congress). → FR-011.

### US3 — Proyectos (P3) · `/proyectos`

1. La página muestra **dos bloques**: "Negocio deportivo" arriba, "Software" abajo. → FR-012, SC-005.
2. Bloque negocio, en orden: **AMS, GS360play, Galicia Sportech Congress, Sport Funnel, Plan Estratégico de Balonmano**. → FR-013.
3. Bloque software: conserva los repos de Angular/Node actuales y el "Coming soon…". → FR-014.
4. Fichas sin enlace/imagen: se muestran como **texto**, sin enlaces rotos ni imágenes vacías (revisar consola/red: sin 404 de imágenes; sin `<a href="undefined">`). → FR-015, SC-006.
5. Ficha del **Galicia Sportech Congress**: refleja coordinación 2025 (y 2026 en marcha) y ponencia 2024. → FR-016.

### Transversal

- Buscar en todo el sitio: el email personal **no** aparece; contacto solo vía Typeform/LinkedIn. → FR-018.
- Comparación visual con 002: sin cambios de tema, tipografía ni layout salvo el contenido y el bloque doble de proyectos. → FR-019, SC-008.
- `npm run build` pasa sin errores de tipos ni lint.

---

## Datos provisionales (esperado, no es un fallo)

Mientras no lleguen los datos externos, es **correcto** que:
- Las métricas de GS360play y la ficha de AMS aparezcan con copy provisional / sin enlace ni imagen.
- Las funciones de HubIN sean las tres provisionales.

Esto cumple FR-015 y FR-020 siempre que no haya enlaces rotos ni imágenes vacías. La actualización factual (US1) debe estar 100 % completa aunque el contenido de negocio siga provisional.
