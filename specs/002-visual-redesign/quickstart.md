# Quickstart — Validación del rediseño

Guía para verificar que el rediseño cumple el spec **sin romper** la migración 001. No contiene código de implementación; son escenarios ejecutables de validación.

## Prerrequisitos

- Node y dependencias instaladas (`npm install`).
- Rama `002-visual-redesign` con el rediseño aplicado.

## Arranque y build

```bash
npm run dev      # desarrollo local (http://localhost:3000)
npm run build    # build de producción (debe terminar sin errores ni warnings de tipos)
```

**Esperado**: `next build` verde; export estático generado en `out/`.

---

## A. Validación del sistema visual (US1, US2)

1. **Paleta**: abrir home y ≥3 páginas más. Comprobar visualmente la paleta ámbar/petróleo/papel.
   - **Búsqueda de regresión de color** — no debe quedar ningún hex heredado en las hojas:
     ```bash
     grep -rniE "#424549|#1f6fff|#da485a" app components   # esperado: sin resultados (SC-002)
     ```
2. **Coherencia**: navegar entre home, trayectoria, proyectos, marketing, gestión deportiva, libros, índice de blog, un artículo y la 404. Verificar que todas comparten tipografía, color, componentes (nav/pie) y ritmo (SC-001).
3. **Jerarquía del hero**: la home abre con titular + roles + cifras, no con el muro de texto anterior (FR-004).
4. **Tipografía**: contraste visible display↔cuerpo; cuerpo ~65ch; citas en serif (FR-003).

## B. Temas claro/oscuro (FR-002, SC-003)

1. Con el SO en **claro** y luego en **oscuro** (o el `ThemeToggle` si se implementó), recorrer las páginas.
2. Verificar que ambos temas están completos y el texto mantiene contraste AA.
   - Comprobar pares clave con una herramienta de contraste: ink/paper, on-deep/deep, accent como enlace.

## C. Recursos reformulados (US3, SC-004)

1. No debe existir **ninguna barra de progreso porcentual** ni **ninguna estrella** de valoración en el sitio.
2. La trayectoria/fortalezas se muestran como hoja de récords; las referencias como citas editoriales con autoría.
3. Las tarjetas de "qué ofrezco" muestran índice y ≤4 etiquetas.

## D. Movimiento y accesibilidad (US4, SC-007, SC-008)

1. **Con animación**: al cargar la home se ve el momento orquestado una vez; al hacer scroll, revelados suaves; las cifras cuentan una sola vez al entrar en viewport; hover eleva tarjetas.
2. **Movimiento reducido**: activar `prefers-reduced-motion` (DevTools › Rendering › Emulate CSS prefers-reduced-motion). Recargar: no se ejecutan animaciones no esenciales, las cifras muestran su valor final, todo el contenido es visible y legible.
3. **Teclado**: navegar con `Tab`. Cada elemento interactivo (enlaces, nav, CTA, conmutador) muestra foco visible.
4. **Sin scroll horizontal**: en 360px, 768px y 1280px de ancho, el body no scrollea lateralmente (FR-014, SC-009).

## E. No regresión sobre la migración 001 (FR-012, SC-006) — CRÍTICO

| Comprobación | Cómo | Esperado |
|---|---|---|
| Redirecciones 301 | Solicitar `/blog.html`, `/gestionDeportiva.html`, `/librosRecomendados.html` | 301 a la ruta limpia correcta |
| Metadatos por página | Ver `<title>`, description, OG, Twitter en home y un artículo | Iguales a los de 001 |
| Sitemap / robots | Abrir `/sitemap.xml` y `/robots.txt` | Presentes y con todas las páginas |
| Consent Mode | Cargar sin aceptar cookies → aceptar | GTM no activa analítica hasta aceptar; aviso de cookies aparece |
| Formulario | Pulsar "¿Hablamos?" | Abre Typeform correctamente |
| Cero CDN Webflow | DevTools › Network, recargar | Ninguna petición a `uploads-ssl.webflow.com` ni a CDNs de fuentes en runtime |

## F. Rendimiento y SEO (SC-005)

1. Ejecutar Lighthouse sobre la home y sobre un artículo del blog (móvil y escritorio).
2. **Esperado**: Performance, SEO y Accesibilidad **≥90**, iguales o mejores que la línea base de 001.

### Línea base previa al rediseño (T002)

Capturar **antes** de aplicar el rediseño (rama `main`/001) para comparar al final (T045). Ejecutar `npm run build && npx serve out` y pasar Lighthouse:

| Página | Dispositivo | Performance | SEO | Accesibilidad |
|---|---|---|---|---|
| Home (`/`) | Móvil | _pendiente_ | _pendiente_ | _pendiente_ |
| Home (`/`) | Escritorio | _pendiente_ | _pendiente_ | _pendiente_ |
| Artículo blog | Móvil | _pendiente_ | _pendiente_ | _pendiente_ |
| Artículo blog | Escritorio | _pendiente_ | _pendiente_ | _pendiente_ |

> **Nota**: la captura de Lighthouse requiere navegador y es un paso manual del responsable del despliegue. Rellenar la tabla antes de cerrar la Fase 7.

---

## Criterio de aceptación global

Todas las secciones A–F pasan, y una revisión cualitativa con el cliente confirma que el sitio se percibe **profesional, maduro, sobrio y elegante** y transmite el relato deporte↔negocio (SC-010).
