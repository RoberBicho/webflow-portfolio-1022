# Contract — Frontmatter de artículos MDX

Cada `content/blog/{slug}.mdx` DEBE empezar con frontmatter YAML que valide contra este esquema. `lib/posts.ts` lo valida en build y falla si un artículo no cumple.

## Esquema

```yaml
---
title: string            # requerido. <title> y H1 del artículo
description: string       # requerido. meta description / OG description
date: YYYY-MM-DD          # requerido. fecha de publicación (ISO)
category: deportivo|marketing   # requerido. determina el índice donde aparece
slug: string              # opcional. por defecto = nombre de archivo
coverImage: /assets/img/... # opcional. imagen de portada
ogImage: /assets/img/...  # opcional. por defecto = coverImage
draft: boolean            # opcional (default false). si true, se excluye del build
---
```

## Reglas

- `category` ∈ {`deportivo`, `marketing`}. Cualquier otro valor → error de build.
- `date` parseable como fecha ISO válida.
- `slug` (o nombre de archivo) único en toda la colección.
- `title` y `description` no vacíos.
- Rutas de imágenes empiezan por `/assets/` (autoalojadas, nunca `uploads-ssl.webflow.com`).

## Ejemplo válido

```mdx
---
title: "Balance competitivo y cómo afecta al deporte"
description: "El debate eterno sobre la competitividad de las ligas y su impacto en el aficionado."
date: 2022-09-28
category: deportivo
coverImage: /assets/img/balance-competitivo.webp
---

El **balance competitivo** es...
```

## Consumo

- `lib/posts.ts`:
  - `getAllPosts()` → lista ordenada por `date` desc, excluyendo `draft`.
  - `getPostsByCategory(category)` → filtra para índices `/blog` y `/marketing`.
  - `getPostBySlug(slug)` → para `blog/[slug]/page.tsx` (`generateStaticParams` + `generateMetadata`).
