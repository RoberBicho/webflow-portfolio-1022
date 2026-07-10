# Portfolio Roberto Sánchez — Sitio web (export de Webflow)

Sitio web personal / portfolio de **Roberto Sánchez** (desarrollador de negocio, marketing digital y ex-jugador de balonmano). El sitio recoge su trayectoria profesional, proyectos, libros recomendados y un blog sobre gestión deportiva y marketing.

- **Idioma:** Español
- **Tipo:** Sitio estático (HTML/CSS/JS) exportado desde **Webflow**
- **Sitio Webflow origen:** `robertosfweb.webflow.io`
- **Dominio de producción:** `www.robertosfweb.es`

---

## 1. Qué es este proyecto

Es una **exportación estática de Webflow**, no un proyecto con código fuente propio. Todo el HTML, el `style.css` (321 KB) y el `script.js` (~3,9 MB, la librería front-end estándar de Webflow + webpack bundle) fueron generados por Webflow. Las imágenes **no** están en el repositorio: se sirven desde el CDN de Webflow (`uploads-ssl.webflow.com`).

Esto implica que el sitio **no se edita a mano de forma habitual**: el flujo natural es editar en Webflow y volver a exportar. Editar el HTML/CSS generado directamente es posible pero frágil (clases autogeneradas como `.w-...`).

---

## 2. Estructura de archivos

```
webflow-portfolio-1022/
├── index.html          Home / presentación
├── trayectoria.html    Trayectoria profesional + CV
├── proyectos.html      Proyectos de software (Angular, Node.js, GraphQL…)
├── librosRecomendados.html   Libros recomendados
├── blog.html           Índice del blog deportivo
├── marketing.html      Índice del blog de marketing
├── gestionDeportiva.html     Metodología de gestión deportiva
├── error404.html       Página 404
│
│  Artículos del blog:
├── balance-competitivo.html
├── deporte-como-experiencia-deportiva.html
├── gestion-deportiva-profesionalizacion-deporte.html
├── modelos-de-organizacion-deportiva.html
├── transformacion-digital-en-el-deporte.html
├── webflow-netlify.html      (guía: publicar Webflow en Netlify con Udesly)
│
├── style.css           CSS generado por Webflow (normalize + estilos)
├── script.js           Librería front-end de Webflow (bundle webpack)
│
├── .gitignore
├── .mcp.json           ⚠️ Config MCP (Stitch) con API key — IGNORADO por git
└── .agents/            Librería de skills instalada localmente — IGNORADO por git
```

### Páginas y contenido

| Archivo | Título | Contenido |
|---|---|---|
| `index.html` | Roberto Sanchez Portfolio | Home: Marketing digital, Desarrollador de negocio, SDR, fortalezas/debilidades, referencias |
| `trayectoria.html` | Trayectoria | Carta de presentación y descarga de CV |
| `proyectos.html` | Proyectos | Desarrollos web frontend/backend alojados en Git |
| `librosRecomendados.html` | Libros recomendados | Lecturas de crecimiento personal, coaching, negocio y deporte |
| `blog.html` | Blog deportivo | Índice de entradas sobre gestión y organización del deporte |
| `marketing.html` | Blog Marketing | Entradas y herramientas de marketing |
| `gestionDeportiva.html` | Metodología deportiva | Enfoque *customer centric* de gestión empresarial deportiva |
| `balance-competitivo.html` | Balance competitivo | Artículo sobre balance competitivo en el deporte |
| `deporte-como-experiencia-deportiva.html` | Deporte como experiencia | Experiencia vs. fenómeno fan |
| `gestion-deportiva-profesionalizacion-deporte.html` | Transformación digital en el deporte | Profesionalización y staff empresarial |
| `modelos-de-organizacion-deportiva.html` | Modelos organización deportiva | El deporte como producto |
| `transformacion-digital-en-el-deporte.html` | Transformación digital en el deporte | Innovación tecnológica en el deporte |
| `webflow-netlify.html` | Webflow → Netlify | Guía técnica de publicación con Udesly |
| `error404.html` | 404 | Página de error |

> Nota: `gestion-deportiva-profesionalizacion-deporte.html` y `transformacion-digital-en-el-deporte.html` comparten el mismo `<title>` y `<meta description>` (posible contenido duplicado a revisar para SEO).

---

## 3. Navegación

El menú principal (en `index.html`) enlaza a:
`trayectoria.html` · `proyectos.html` · `librosRecomendados.html` · `blog.html` · `marketing.html` · `gestionDeportiva.html`

Los enlaces internos usan rutas absolutas (`/pagina.html`), lo que **requiere servir el sitio desde la raíz de un dominio** (no abrir por `file://` ni desde un subdirectorio).

---

## 4. Integraciones y servicios externos

- **Google Tag Manager:** `GTM-5BSMRQG` (analítica/tracking)
- **Formularios:** Typeform (`form.typeform.com/to/F6NDrINa`)
- **Imágenes y assets:** CDN de Webflow (`uploads-ssl.webflow.com`)
- **Librerías CDN:** jQuery (googleapis/jsdelivr/cdnjs/cloudfront), authpack.io
- **Enlaces sociales / externos:** LinkedIn, Twitter, Facebook, YouTube, GitHub, Google Drive (CV), Wikipedia
- **Referencias en artículos:** nocoders.academy, udesly.com, webflow.com

---

## 5. Cómo ejecutar en local

Al usar rutas absolutas, sirve el directorio como raíz web. Por ejemplo:

```bash
# Python
python -m http.server 8000

# o Node
npx serve .
```

Luego abre `http://localhost:8000/`. (Las imágenes se cargan desde el CDN de Webflow, así que necesitas conexión a internet para verlas.)

---

## 6. Despliegue

Sitio estático → cualquier hosting de estáticos (Netlify, Vercel, GitHub Pages, etc.). El artículo `webflow-netlify.html` documenta el flujo original Webflow → Netlify vía **Udesly**. Dominio de producción: `www.robertosfweb.es`.

---

## 7. Notas de mantenimiento y avisos

- **`.mcp.json` contiene una API key** (Stitch / Google) en texto plano. Está correctamente incluido en `.gitignore`, pero **la clave está expuesta en el disco**; convendría rotarla si el archivo se ha compartido alguna vez.
- `.agents/` (95 skills instaladas) y `.mcp.json` **no forman parte del proyecto web**; son herramientas locales del entorno y están ignoradas por git.
- Editar el HTML/CSS exportado a mano es frágil por las clases autogeneradas de Webflow. Preferible **editar en Webflow y re-exportar**.
- Posible **contenido SEO duplicado** entre los dos artículos de "transformación digital".
- No hay build ni gestor de dependencias: es HTML/CSS/JS plano.
```