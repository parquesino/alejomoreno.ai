---
version: alpha
name: Revista de Autor — alejomoreno.ai
description: "Sistema visual de alejomoreno.ai. Revista de autor: portada oscura con retrato a sangre, papel cálido, Fraunces en itálica, Geist y Geist Mono, acento bermellón y fotografía con grano."
colors:
  primary: "#191614"
  ink: "#191614"
  ink-soft: "#3B352F"
  cream: "#F0E7D8"
  cream-bright: "#F8F2E8"
  accent: "#C43E26"
  accent-soft: "#E8795C"
  accent-ink: "#A6331F"
  olive: "#5A6640"
  muted: "#6C6358"
  line: "#D7CBB8"
  on-accent: "#F8F2E8"
  on-ink: "#F0E7D8"
  on-ink-muted: "#A39B8E"
typography:
  display-xl:
    fontFamily: Fraunces
    fontSize: 94px
    fontWeight: 560
    lineHeight: 0.95
    letterSpacing: -0.03em
  display-lg:
    fontFamily: Fraunces
    fontSize: 70px
    fontWeight: 580
    lineHeight: 0.98
    letterSpacing: -0.03em
  display-italic:
    fontFamily: Fraunces
    fontSize: 54px
    fontWeight: 480
    lineHeight: 1.05
    letterSpacing: -0.02em
  display-md:
    fontFamily: Fraunces
    fontSize: 36px
    fontWeight: 560
    lineHeight: 1.12
    letterSpacing: -0.02em
  quote:
    fontFamily: Fraunces
    fontSize: 28px
    fontWeight: 420
    lineHeight: 1.3
    letterSpacing: -0.005em
  body-lg:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.65
  body-md:
    fontFamily: Geist
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: Geist
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.5
  label:
    fontFamily: Geist Mono
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.1em
  data-xl:
    fontFamily: Fraunces
    fontSize: 56px
    fontWeight: 560
    lineHeight: 1
    letterSpacing: -0.025em
  data-sm:
    fontFamily: Geist Mono
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
rounded:
  none: 0px
  xs: 4px
  sm: 6px
  pill: 999px
spacing:
  "2xs": 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  "2xl": 48px
  "3xl": 64px
  "4xl": 96px
  "5xl": 128px
motion:
  quick:
    duration: 160ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  base:
    duration: 280ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  slow:
    duration: 520ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  signature:
    duration: 900ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
components:
  button-on-dark:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: 16px
  button-on-dark-hover:
    backgroundColor: "{colors.cream-bright}"
    textColor: "{colors.primary}"
    rounded: "{rounded.pill}"
    padding: 16px
  button-on-light:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: 16px
  button-on-light-hover:
    backgroundColor: "{colors.ink-soft}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.pill}"
    padding: 16px
  button-accent:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: 16px
  button-accent-hover:
    backgroundColor: "{colors.accent-ink}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.pill}"
    padding: 16px
  body-copy:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.body-md}"
  link-inline:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.body-md}"
  label-on-light:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
  label-on-dark:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-ink-muted}"
    typography: "{typography.label}"
  accent-on-dark:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.accent-soft}"
    typography: "{typography.label}"
  accent-on-light:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.label}"
  olive-mark:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.olive}"
    typography: "{typography.label}"
  ink-card:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-ink}"
    typography: "{typography.quote}"
    rounded: "{rounded.xs}"
    padding: 24px
  figure-plate:
    backgroundColor: "{colors.cream-bright}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
  chip:
    backgroundColor: "{colors.cream-bright}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: 8px
  rule-hairline:
    backgroundColor: "{colors.line}"
    rounded: "{rounded.none}"
    height: 1px
  data-band:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-ink}"
    typography: "{typography.data-xl}"
    padding: 24px
---

## Overview

**Revista de autor.** alejomoreno.ai se presenta como un número de revista impresa: una portada oscura con retrato a sangre y una solapa de color, y un interior sobre papel cálido con tipografía serif en itálica, datos en mono y fotografía con grano. El visitante debe pensar "esto lo hizo alguien con criterio", no "esto lo generó una herramienta".

Decisiones que sostienen la dirección (todas visibles en `@mockups/b-revista.html` y ya aplicadas a la home):

1. **Portada de revista.** Fondo tinta, retrato en blanco y negro cálido ocupando la columna derecha de arriba abajo, un disco bermellón que asoma por detrás y titular con la segunda línea en itálica.
2. **Papel y tinta.** Fondo crema `#F0E7D8`, tinta `#191614` y un acento bermellón. Sin degradados en texto; el color se aplica en planos (disco, banda de métricas, tarjeta de tinta).
3. **Tipografía con voz.** Fraunces para titulares, cifras y citas (itálica generosa en los momentos emocionales); Geist para texto e interfaz; Geist Mono para etiquetas, folios, captions y datos. Nunca Georgia, nunca Inter.
4. **Fotografía y material real.** Retrato, imágenes de archivo con tratamiento de película, capturas completas de la app con nombres ficticios, citas reales. Nunca stock ni imágenes generadas de personas.
5. **Ritmo editorial.** Secciones con composiciones distintas: portada 7/5, apertura con titular grande, etapas como cronología con filete, banda de métricas a sangre, lista serif + tarjeta oscura, foto y texto a dos columnas, cierre centrado. Nada de repetir la misma rejilla de tarjetas.

## Colors

Reparto 60 / 30 / 8 / 2: papel, tinta, bermellón para lo que exige atención, y acentos menores.

- **Cream (#F0E7D8):** fondo del artículo. El papel nunca es blanco puro.
- **Cream-bright (#F8F2E8):** marcos de figuras, chips y realces de papel.
- **Ink / primary (#191614):** portada, banda de métricas, tarjetas oscuras, texto principal.
- **Ink-soft (#3B352F):** párrafos y texto secundario sobre papel.
- **Accent (#C43E26):** bermellón: disco de la portada, cifras grandes y fondos de botón. Sobre papel solo en cuerpos grandes (≥24 px) o como fondo con `on-accent`.
- **Accent-soft (#E8795C):** texto y etiquetas pequeñas sobre tinta (itálica del H1, números destacados de la banda). Contraste AA sobre `primary`.
- **Accent-ink (#A6331F):** etiquetas, números de lista y enlaces pequeños sobre papel. Contraste AA sobre `cream`.
- **Olive (#5A6640):** tercera voz, uso mínimo en etiquetas. Oscurecido para AA sobre papel.
- **Muted (#6C6358):** metadatos y labels sobre papel.
- **Line (#D7CBB8):** filetes decorativos.
- **On-ink-muted (#A39B8E):** labels y captions sobre tinta.

Prohibido: degradados de color en texto, sombras de neón, cristal (glassmorphism), paletas morado-azul, y el combo genérico crema + serif + terracota sin el resto del sistema.

## Typography

- **Display (Fraunces):** portada con peso 560 y `letter-spacing` -0.03em; la segunda línea en itálica (480). En secciones, títulos en itálica Fraunces 460–480. Cifras grandes con peso 560. Equilibrar líneas con `text-wrap: balance`.
- **Texto (Geist):** párrafos de 17–18 px, longitud de línea 52–64 caracteres, `line-height` 1.65–1.68. Peso 400; 600 para énfasis puntual. La entradilla de portada puede llegar a 20 px.
- **Datos y etiquetas (Geist Mono):** mayúsculas, 10–11 px, `letter-spacing` 0.08–0.1em. Folios `01 — El momento`, cifras de tablas, captions, fechas, créditos.
- Escala fluida con `clamp()` entre tokens. Mínimos: H1 42 px en móvil; cuerpo 16 px.
- Autohospedadas en `/public/fonts` (subset latin, variables, `font-display: swap`) y precargadas en `index.html`.

## Layout

- Contenedor 1280 px; márgenes laterales fluidos (20–24 px en móvil, 48 px en escritorio, hasta 80 px en pantallas anchas).
- Escala de espaciado de 8 pt: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Secciones con respiración vertical generosa (`56–96 px`); filetes de 1 px como separador por defecto.
- Composición de la portada: columna de texto ~53 % y columna visual ~47 %, retrato a sangre. El texto llega hasta donde empieza la foto; el titular nunca se solapa con la solapa de color.
- Artículo: alternar una columna amplia con asides; cronología 3/8 con años en mono; banda de métricas a 4 columnas; cierre centrado de 920 px.
- Breakpoints de verificación obligatoria: 1440, 1024, 820, 768 y 390 px.

## Elevation & Depth

Profundidad editorial, no de app: planos de color, superposiciones y fotografía.

- Sombra suave y larga solo bajo capturas y tarjetas flotantes (`0 36px 70px -46px rgba(25,22,20,.55)`).
- La solapa bermellón y las bandas de tinta son planos sin sombra.
- Grano de película sutil sobre la home (SVG `feTurbulence`, `mix-blend-mode: multiply`, opacidad ~0.28) y tratamiento de fotografía: `grayscale` + `sepia(.18)` + contraste.
- Sin `backdrop-filter` salvo en la navegación fija de la portada.

## Shapes

- Radios pequeños (4–6 px) en fotos y tarjetas; botones tipo píldora (`999px`) con círculo interior para la flecha; etiqueta de portada en píldora con borde claro.
- El disco de color de la portada es un círculo perfecto que asoma por detrás del retrato.
- Sin tarjetas con radio 16–24 px, sin iconos en cuadrados redondeados, sin blobs.

## Motion & Micro-interaction

- **Un solo momento firma por página** (en la home ya está: entrada en cascada de la portada, una vez, 0,06–0,33 s de retardo, 1 s de duración). El resto es silencio.
- Hovers: la píldora se aclara y su círculo cambia a bermellón y avanza 2 px; los enlaces subrayados se intensifican. Sin rebotes ni escalados de tarjetas.
- Prohibido el fade-up repetido en cada sección.
- Transiciones entre páginas con View Transitions nativo cuando el navegador lo soporta.
- Duraciones: `quick` 160 ms, `base` 280 ms, `slow` 520 ms, `signature` 900 ms; easing `cubic-bezier(0.16, 1, 0.3, 1)`.
- Animar solo `transform` y `opacity`. Respetar `prefers-reduced-motion: reduce`: todo el contenido se muestra en su estado final.

## Voice & Content Strategy

- Español neutro, tuteo, sin "ustedes" ni modismos de España o Colombia.
- Hablar al dueño de servicios (firmas, consultoras, agencias, despachos) que quiere escalar. Conectar con la ambición, nunca con el miedo, el agotamiento ni la culpa. No hablar de "su agenda" ni culpar al empresario.
- Escenas y emociones antes que ideas abstractas. El copy se lee como alguien que ha estado en la trinchera, no como un folleto.
- Vocabulario de marca: **servicio** como palabra genérica; **Frontier Firm**; **Método Frontier Firm**; los tres documentos juntos (**actas, briefs y As-is**); **Diagnóstico** (un solo nombre, sin "de Orden").
- Precios cerrados en **US$** sin conversión. 5 cupos gratuitos de Diagnóstico. Sin claims de "3 clientes" ni "en construcción". El MCP se explica en la reunión, nunca con fechas prometidas.
- Prueba concreta: cifras del caso real (US$493 → US$14.000/mes, 28x, US$159.284 en 24 meses, +137 %, 64 casos/persona/mes, 90 automatizaciones, 3× capacidad, 5,0 en Google). Un dato vale más que un adjetivo.
- Capturas siempre completas y con nombres de clientes ficticios.

## Components

- **Botones** → `@mockups/b-revista.html` y `@src/styles/revista.css` — `button-on-dark` (píldora clara con círculo y flecha), `button-on-light` (píldora tinta), enlaces con subrayado.
- **Etiquetas y folios** → mono mayúsculas: `Perfil · Nº 01 — 2026`, `01 — El momento`, `Fig. 02`, `label-on-dark`, `label-on-light`.
- **Tarjeta de tinta** → `ink-card`: fondo tinta, radio 4 px, etiqueta accent-soft, lista con checks circulares.
- **Cita** → bloque oscuro con comilla grande, texto Fraunces itálica y crédito en mono (ver el caso en el mockup).
- **Banda de métricas** → `data-band`: fondo tinta a sangre, dividida en 4 columnas con filetes translúcidos; primera cifra en accent-soft.
- **Figura** → `figure-plate`: imagen con radio 4 px, filtro de película y caption mono con número.
- **Chips** → `chip`: píldora con borde claro sobre foto (etiqueta `Empresario · Arquitecto`).

## Do's and Don'ts

**Sí**

- Tratar la portada como una cubierta de revista: foto grande, titular con carácter, una idea de color.
- Usar la itálica de Fraunces para lo emocional y los números grandes; Geist Mono para lo exacto.
- Fotografía real y capturas completas; documentos con nombres ficticios.
- Escribir el copy antes de maquetar; el texto manda.
- Rendimiento: LCP < 2,5 s, INP < 200 ms, CLS < 0,1. Todo el contenido debe leerse sin JavaScript.
- Accesibilidad WCAG AA: contraste, foco visible, navegación por teclado, texto alternativo, `prefers-reduced-motion`.
- Detalles de imprenta: folios, numeración de figuras, captions, créditos.

**No**

- Degradados en titulares ni tipografía con `background-clip: text`.
- Rejillas infinitas de tarjetas redondeadas idénticas.
- Inter, Georgia, iconos en cuadrados redondeados, emojis como viñetas.
- Orbes 3D, partículas, glassmorphism, paletas morado-azul, estética de "consultor de IA".
- Animaciones en cada bloque, scroll secuestrado, cursores personalizados que estorban.
- Inventar clientes, métricas, fechas o funcionalidades. Nada de "en construcción".
