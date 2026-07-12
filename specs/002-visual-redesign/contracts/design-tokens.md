# Contract — Design Tokens

Fuente de verdad: `app/globals.css` como custom properties. Los componentes se estilan **solo** a través de estos tokens. Valores de color aprobados en la dirección visual; ver también la maqueta de pitch.

## Color — tema claro (`:root`)

| Token | Valor | Uso |
|---|---|---|
| `--color-paper` | `#FBFAF7` | Fondo base (off-white cálido, elegido) |
| `--color-paper-2` | `#F2EFE8` | Superficie de tarjeta |
| `--color-paper-3` | `#EAE6DC` | Superficie hundida |
| `--color-ink` | `#1A1815` | Texto principal (casi-negro cálido) |
| `--color-ink-2` | `#57524A` | Texto secundario (slate cálido) |
| `--color-ink-3` | `#8A857A` | Meta / captions |
| `--color-line` | `#E2DDD1` | Hairlines / bordes |
| `--color-accent` | `#B4601C` | **Acento único** (ámbar de resina): enlaces, detalle, dato |
| `--color-accent-soft` | `#F3E4D2` | Fondos suaves de acento |
| `--color-deep` | `#133C3A` | Bloques oscuros (petróleo) |
| `--color-on-deep` | `#EDE9E0` | Texto sobre petróleo |

## Color — tema oscuro (`@media (prefers-color-scheme: dark)` y `:root[data-theme="dark"]`)

| Token | Valor |
|---|---|
| `--color-paper` | `#121513` |
| `--color-paper-2` | `#1A1E1B` |
| `--color-paper-3` | `#232825` |
| `--color-ink` | `#F1EEE6` |
| `--color-ink-2` | `#ABA79C` |
| `--color-ink-3` | `#7E7A70` |
| `--color-line` | `#2B302C` |
| `--color-accent` | `#E19446` (ámbar aclarado para legibilidad sobre fondo oscuro) |
| `--color-accent-soft` | `#33261A` |
| `--color-deep` | `#0C2726` |
| `--color-on-deep` | `#E7E3DA` |

> `:root[data-theme="light"]` reafirma los valores claros para ganar sobre la media query cuando el usuario fuerza tema.

**Requisito de contraste (AA)**: verificar cada par texto/fondo real. Pares clave a validar: ink/paper, ink-2/paper, on-deep/deep, accent/paper (como enlace), accent/deep (como dato).

## Tipografía

| Token | Rol | Familia de producción (elegida) | Pesos cargados |
|---|---|---|---|
| `--font-display` | Titulares | **Archivo** (grotesca) vía `next/font` | 600, 700, 800 |
| `--font-editorial` | Citas/cifras/frases | **Fraunces** (serif, con itálica) | 400, 500, 600 (normal + italic) |
| `--font-body` | Cuerpo | **Source Sans 3** (reutilizada de 001) | 300, 400, 600, 700 (normal + italic) |
| `--font-mono` | Etiquetas/meta | **IBM Plex Mono** | 400, 500 |

> Todas se sirven autoalojadas por `next/font/google` (subsetting `latin`, `display: swap`), sin peticiones a CDNs de fuentes en runtime (FR-015). Definición en `app/fonts.ts`.

**Escala tipográfica** (fija, `clamp()` para fluidez): display `clamp(44px, 8vw, 108px)`; h2 `clamp(26px, 3.6vw, 40px)`; lede `clamp(19px, 2.2vw, 23px)`; body `16–17px / 1.6`; utility `11.5–13px`, versalitas, `letter-spacing` amplio. Cuerpo a ~65ch.

## Espacio, radio, sombra, movimiento

| Token | Valor orientativo |
|---|---|
| `--space-{1..8}` | escala 4/8/12/16/24/32/48/64… + `--gutter: clamp(20px,5vw,64px)` |
| `--radius-card` | 14–18px |
| `--shadow-lift` | sombra sutil para hover de tarjeta |
| `--motion-fast` / `--motion-reveal` | 150–250ms / 400–600ms, `ease` |

## Invariantes

1. Ningún componente usa un color hex literal; siempre `var(--color-*)`.
2. Los `--color-*` se redefinen únicamente en `:root`, `@media dark` y `:root[data-theme=…]`.
3. Los tres colores heredados (`#424549`, `#1f6fff`, `#da485a`) no aparecen en ninguna hoja (verificable por búsqueda → SC-002).
