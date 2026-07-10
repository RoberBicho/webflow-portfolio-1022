# Quickstart — Validación end-to-end

Guía para levantar el sitio migrado y verificar que cumple la especificación. No contiene código de implementación; solo pasos de arranque y comprobación.

## Prerrequisitos

- Node.js 20 LTS + npm.
- Repo con el scaffold Next.js (Fase 1 del plan) y los HTML originales en `legacy/`.

## Arranque

```bash
npm install
npm run dev        # desarrollo en http://localhost:3000
# o
npm run build      # genera el sitio estático (output: 'export' → ./out)
npx serve out      # sirve el build estático para pruebas realistas
```

## Escenarios de validación

### V1 — Paridad visual 1:1 (US1 / SC-001)
1. Abrir cada ruta nueva junto a su equivalente en `legacy/*.html`.
2. Comparar diseño, textos e imágenes. Sin diferencias visuales perceptibles.
3. Rutas: `/`, `/trayectoria`, `/proyectos`, `/libros-recomendados`, `/gestion-deportiva`, `/blog`, `/marketing`, un `/blog/{slug}`, y 404.

### V2 — Sin dependencias de Webflow/jQuery (US1 / SC-002)
1. DevTools → Network, recargar cada página.
2. **0** peticiones a `uploads-ssl.webflow.com`, `d3e54v103j8qbb.cloudfront.net` (jQuery), ni `script.js` de Webflow.
3. Confirmar que imágenes y vídeo cargan desde el propio dominio (`/assets/...`).

### V3 — Widgets sin jQuery (US1 / FR-004)
1. Menú responsive: abre/cierra en móvil, accesible por teclado (Tab/Escape).
2. Slider de referencias: navega entre referencias.
3. Barras de progreso: se muestran/animan como en el actual.

### V4 — Redirecciones 301 (US2 / SC-003)
```bash
curl -I https://<deploy>/blog.html          # 301 → /blog
curl -I https://<deploy>/librosRecomendados.html  # 301 → /libros-recomendados
curl -I https://<deploy>/gestionDeportiva.html    # 301 → /gestion-deportiva
```
Todas las filas de `contracts/routes.md` devuelven 301 al destino correcto.

### V5 — SEO por página (US2 / SC-004)
1. Ver código fuente servido (no solo DOM hidratado) de cada ruta.
2. Contiene `<title>`, `meta description`, OG y Twitter equivalentes al legacy (ver `contracts/page-metadata.md`).
3. `GET /sitemap.xml` lista todas las páginas; `GET /robots.txt` lo referencia.

### V6 — Blog editable (US3 / SC-006)
1. Crear `content/blog/prueba.mdx` con frontmatter válido (`category: marketing`).
2. `npm run build` → aparece en `/marketing` y en `/blog/prueba` con su SEO.
3. No se editó ningún `page.tsx` ni plantilla.

### V7 — Integraciones (US4)
1. Con cookies aceptadas, GTM (`dataLayer`, contenedor `GTM-5BSMRQG`) se carga y registra pageview.
2. Aviso de cookies aparece a un visitante nuevo y condiciona la analítica.
3. El formulario Typeform (`F6NDrINa`) se muestra y envía.

### V8 — Rendimiento (SC-005 / SC-008)
1. Lighthouse en `/` y en un artículo: Performance, SEO y Accessibility ≥ 90.
2. Peso transferido y nº de peticiones menores que el sitio actual.

### V9 — Resiliencia de assets (SC-007)
1. Confirmar que todos los `src` de imágenes/vídeo son locales.
2. El sitio se ve completo aunque el sitio Webflow original esté caído (assets autoalojados).

## Salida esperada

Todos los escenarios V1–V9 pasan → la migración cumple la spec y está lista para desplegar en producción (`www.robertosfweb.es`).
