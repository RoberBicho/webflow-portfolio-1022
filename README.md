# Portfolio Roberto Sánchez — Next.js

Sitio web personal / portfolio de **Roberto Sánchez** (desarrollador de negocio, marketing digital y ex-jugador de balonmano): trayectoria profesional, proyectos, libros recomendados y un blog sobre gestión deportiva y marketing.

- **Idioma:** Español
- **Stack:** Next.js 15 (App Router) + TypeScript + React 19, exportado como sitio estático
- **Contenido del blog:** MDX (`content/blog/`)
- **Dominio de producción:** `www.robertosfweb.es`

> Migrado desde una exportación estática de Webflow. Los HTML originales se conservan en `legacy/` como **verdad de referencia visual** (no se despliegan). La especificación completa de la migración está en `specs/001-webflow-nextjs-migration/`.

---

## 1. Stack y decisiones clave

- **Next.js 15 App Router** con `output: 'export'` → genera un sitio **100 % estático** en `out/`, desplegable en cualquier hosting de estáticos.
- **TypeScript** + **React 19**. Componentes de UI propios (sin jQuery, WebFont loader, Finsweet ni el runtime de Webflow).
- **Imágenes autoalojadas** en `public/assets/`. Como el optimizador on-demand de Next no existe en export estático, se **preoptimizan a WebP/AVIF en build** (`scripts/optimize-images.mjs`, `sharp`) y se sirven con `images.unoptimized: true`.
- **Fuentes autoalojadas** vía `next/font` (`app/fonts.ts`), sin CDN de fuentes en runtime. Sistema tipográfico de cuatro roles del rediseño 002 «del parqué a la dirección»:
  - **Display** (titulares): _Archivo_ — grotesca de peso alto (600/700/800). Variable `--font-display`.
  - **Editorial** (citas, cifras, frases): _Fraunces_ — serif moderna con itálica (400/500/600, normal+italic). Variable `--font-editorial`.
  - **Cuerpo** (~65ch): _Source Sans 3_ — humanista legible, reutilizada de la migración 001. Variable `--font-body`.
  - **Utilidad** (etiquetas/metadatos): _IBM Plex Mono_ — monospace en versalitas (400/500). Variable `--font-mono`.
- **Blog en MDX**: cada artículo es un archivo en `content/blog/`. Añadir un artículo = crear un `.mdx`; no se tocan plantillas.
- **Analítica con consentimiento**: GTM (`GTM-5BSMRQG`) cargado condicionado al consentimiento propio (Google Consent Mode), reemplazando Finsweet.

---

## 2. Estructura del proyecto

```
webflow-portfolio-1022/
├── app/                      Rutas (App Router)
│   ├── layout.tsx            Layout raíz: fuentes, metadata base, GTM, cookie consent
│   ├── page.tsx              Home
│   ├── trayectoria/          /trayectoria (+ descarga de CV)
│   ├── proyectos/            /proyectos
│   ├── libros-recomendados/  /libros-recomendados
│   ├── gestion-deportiva/    /gestion-deportiva
│   ├── blog/
│   │   ├── page.tsx          Índice del blog deportivo
│   │   └── [slug]/page.tsx   Artículo (generateStaticParams + generateMetadata)
│   ├── marketing/            Índice del blog de marketing
│   ├── not-found.tsx         404
│   ├── sitemap.ts            /sitemap.xml
│   ├── robots.ts             /robots.txt
│   └── fonts.ts              Fuentes autoalojadas
│
├── components/
│   ├── layout/               Nav, Footer, Container/Row/Col
│   ├── ui/                   Card, ProgressBar, ReferencesSlider, Tabs, HeroVideo, Picture…
│   ├── mdx/                  Componentes de renderizado de artículos MDX
│   └── analytics/            CookieConsent (+ Google Consent Mode)
│
├── content/blog/             Artículos del blog en MDX (fuente de contenido)
├── lib/                      posts.ts (colección MDX), seo.ts (metadata por página)
├── public/                   assets/ (img, video), cv/, favicons, _redirects (Netlify)
├── scripts/                  optimize-images.mjs (preoptimización en build)
├── legacy/                   HTML/CSS/JS originales de Webflow (referencia, no desplegable)
├── specs/                    Especificación de la migración (spec, plan, tasks, contracts…)
│
├── next.config.mjs           output:'export', MDX, mapa de redirecciones 301
├── vercel.json               Redirecciones 301 (Vercel)
├── .mcp.json                 ⚠️ Config MCP con API key — IGNORADO por git
└── .agents/                  Skills locales del entorno — IGNORADO por git
```

### Rutas y redirecciones

Las URLs antiguas `.html` de Webflow redirigen **301** a las rutas limpias nuevas. La fuente única del mapa es `specs/001-webflow-nextjs-migration/contracts/routes.md`, replicada en tres sitios:

- `next.config.mjs` (`redirectMap`) — para `next dev` y como documentación.
- `vercel.json` — se aplica en producción en Vercel.
- `public/_redirects` — se aplica en producción en Netlify.

> Con `output: 'export'`, la función `redirects()` de Next **no** se ejecuta en runtime; el fichero nativo del hosting es el que aplica.

---

## 3. Requisitos

- **Node.js 20 LTS** + npm.

## 4. Scripts

```bash
npm install

npm run dev              # desarrollo en http://localhost:3000
npm run build            # genera el sitio estático en ./out (prebuild optimiza imágenes)
npm run optimize:images  # preoptimiza imágenes a WebP/AVIF (lo ejecuta prebuild)
npm run lint             # ESLint (next lint)
npm run format           # Prettier --write

# Servir el build estático para pruebas realistas:
npx serve out            # o: python -m http.server 4321 --directory out
```

---

## 5. Flujo de contenidos (blog)

Añadir o editar un artículo **no requiere tocar código**:

1. Crea `content/blog/mi-articulo.mdx`.
2. Frontmatter obligatorio (ver `specs/.../contracts/blog-frontmatter.schema.md`):

   ```yaml
   ---
   title: "Título del artículo"
   description: "Descripción para SEO y OG."
   date: 2026-01-11
   category: deportivo        # deportivo | marketing
   coverImage: /assets/img/mi-portada.jpg
   ---
   ```

3. `npm run build`. El artículo aparece automáticamente en `/blog/mi-articulo`, con su SEO, y listado en el índice de su categoría (`/blog` o `/marketing`) y en el sitemap.

---

## 6. Integraciones

- **Google Tag Manager:** `GTM-5BSMRQG`, cargado **solo tras aceptar cookies** (Google Consent Mode; `consent-default` denegado en `<head>`).
- **Consentimiento de cookies:** componente propio (`components/analytics/CookieConsent.tsx`), decisión persistida en `localStorage`.
- **Formulario:** Typeform (`form.typeform.com/to/F6NDrINa`), enlazado desde la navegación.

---

## 7. Despliegue

Sitio estático (`out/`) → Vercel o Netlify (dominio de producción `www.robertosfweb.es`):

- **Vercel:** framework Next.js autodetectado; `vercel.json` aplica las redirecciones 301.
- **Netlify:** build `npm run build`, publish `out/`; `public/_redirects` aplica las redirecciones.

Tras desplegar, validar con `specs/001-webflow-nextjs-migration/quickstart.md` (escenarios V1–V9), en particular los redirects 301 con `curl -I` (V4) y la analítica en runtime (V7).

---

## 8. Notas de mantenimiento y avisos

- **`.mcp.json` contiene una API key** en texto plano. Está en `.gitignore`, pero **la clave está expuesta en el disco**; conviene rotarla si el archivo se ha compartido alguna vez.
- `.agents/` y `.mcp.json` son herramientas locales del entorno, **no** forman parte del sitio web.
- La **verdad de referencia visual** es `legacy/`. Cualquier cambio de UI debe compararse contra ella (paridad 1:1).
- Limitaciones de accesibilidad heredadas del diseño de marca (contraste de algunos textos, tamaño táctil de los puntos del carrusel) se conservan por paridad; el sitio puntúa ≥90 en Lighthouse (Performance/SEO/Accessibility/Best-practices) en Home y artículos.
