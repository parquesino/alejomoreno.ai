---
version: alpha
name: Monografía Frontier
description: "Sistema visual de alejomoreno.ai. Monografía técnica — papel, tinta, rojo sello y azul de plano; serif con carácter, mono para datos, movimiento contenido."
colors:
  primary: "#14181D"
  ink: "#14181D"
  ink-soft: "#2E333B"
  paper: "#F2EDE3"
  paper-bright: "#FAF7F1"
  paper-deep: "#E7DFD0"
  stamp: "#BF3A2B"
  stamp-dark: "#9A2C20"
  blueprint: "#2A4A6B"
  olive: "#5A6640"
  muted: "#5E5D56"
  rule: "#CFC6B5"
  on-stamp: "#FAF7F1"
  on-ink: "#F2EDE3"
typography:
  display-xl:
    fontFamily: Fraunces
    fontSize: 76px
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: -0.02em
  display-lg:
    fontFamily: Fraunces
    fontSize: 54px
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: -0.015em
  display-md:
    fontFamily: Fraunces
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.55
  body-md:
    fontFamily: Geist
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.5
  label:
    fontFamily: Geist Mono
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.08em
  data-xl:
    fontFamily: Fraunces
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.02em
  data-sm:
    fontFamily: Geist Mono
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
rounded:
  none: 0px
  xs: 2px
  sm: 4px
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
  button-primary:
    backgroundColor: "{colors.stamp}"
    textColor: "{colors.on-stamp}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xs}"
    padding: 16px
  button-primary-hover:
    backgroundColor: "{colors.stamp-dark}"
    textColor: "{colors.on-stamp}"
    rounded: "{rounded.xs}"
    padding: 16px
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xs}"
    padding: 16px
  label-chip:
    backgroundColor: "{colors.paper-bright}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.xs}"
    padding: 8px
  figure-plate:
    backgroundColor: "{colors.paper-bright}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
  note-stamp:
    backgroundColor: "{colors.paper-bright}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xs}"
    padding: 16px
  ink-panel:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-ink}"
    typography: "{typography.body-md}"
  panel-paper-deep:
    backgroundColor: "{colors.paper-deep}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    padding: 24px
  body-copy:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.body-md}"
  link-inline:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.blueprint}"
    typography: "{typography.body-md}"
  rule-hairline:
    backgroundColor: "{colors.rule}"
    rounded: "{rounded.none}"
    height: 1px
  accent-olive:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.olive}"
    typography: "{typography.label}"
  data-row:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.data-sm}"
    padding: 16px
---

## Overview

**Monografía técnica de una Frontier Firm.** La web se trata como un documento impreso de autor: la parte editorial de una revista de negocios, la precisión de un plano de ingeniería y la textura de un cuaderno de campo. No es una landing de SaaS.

La belleza tiene que salir de cinco decisiones, no de una librería:

1. **Tipografía con carácter.** Fraunces para titulares y cifras grandes; Geist para texto e interfaz; Geist Mono para etiquetas, folios, captions y datos. Nunca Georgia, nunca Inter por defecto.
2. **Papel y tinta.** Fondo hueso, texto tinta casi negra, un solo acento fuerte (rojo sello) y un acento técnico frío (azul de plano). Sin degradados en texto ni halos.
3. **Material real.** Fotografía analógica o con tratamiento de película, documentos escaneados, anotaciones en rojo, capturas completas de la app con nombres ficticios. Nunca stock ni imágenes generadas de personas.
4. **Composición de monografía.** Retícula de 12 columnas usada de forma asimétrica; cada sección tiene una forma propia (tabla, plancha a sangre, artículo, diagrama anotado, columna). Nada de repetir la misma rejilla de tarjetas.
5. **Movimiento con una sola idea.** Un momento firma (los cuatro tiempos dibujándose con el scroll) y silencio en el resto. Sin fade-up en cada sección.

La referencia de dirección es `@mockups/a-monografia.html`. La alternativa cálida/cinematográfica está en `@mockups/b-revista.html` y solo se adopta si se decide cambiar de dirección.

## Colors

Reparto 60 / 30 / 8 / 2: mitad papel, buena parte tinta, rojo sello solo para lo que exige acción o atención, azul de plano solo para lo técnico (diagramas, enlaces, anotaciones); oliva en dosis mínimas.

- **Paper (#F2EDE3):** fondo base. Nunca blanco puro.
- **Paper-bright (#FAF7F1):** planchas de figuras, tarjetas y huecos de respiración sobre papel o tinta.
- **Ink / primary (#14181D):** texto principal, fondos de plancha (sección de caso), filetes.
- **Ink-soft (#2E333B):** párrafos largos y texto secundario.
- **Stamp (#BF3A2B):** acento primario: botón principal, cifras clave, sello. Contraste AA con `on-stamp`.
- **Stamp-dark (#9A2C20):** estado hover del acento.
- **Blueprint (#2A4A6B):** anotaciones técnicas, enlaces en línea, líneas de dimensión.
- **Olive (#5A6640):** tercera voz, solo en etiquetas o marcas pequeñas. Oscurecido para cumplir contraste AA sobre papel.
- **Muted (#5E5D56):** labels y metadatos sobre papel. Mínimo 4.5:1.
- **Rule (#CFC6B5):** filetes y separadores. Solo decorativo.

Prohibido: degradados de color en texto, sombras de neón, cristal (glassmorphism), paletas morado-azul, y el combo genérico crema + serif + terracota sin los demás elementos de este sistema.

## Typography

- **Display (Fraunces):** titulares, cifras grandes, citas. Peso 600, `letter-spacing` negativo, `line-height` 0.98–1.1. Balancear líneas con `text-wrap: balance`.
- **Texto (Geist):** párrafos y UI. Longitud de línea 52–68 caracteres. Peso 400; 600 solo para énfasis puntual.
- **Datos y etiquetas (Geist Mono):** etiquetas en mayúsculas, `letter-spacing` 0.08em, 10–12 px; folios, pies de figura, cifras de tabla, fechas. Los números en el cuerpo del texto pueden ir en mono para señalar que son dato, no adorno.
- Escala fluida con `clamp()` entre los tokens definidos. Mínimos: H1 nunca por debajo de 40 px en móvil; body nunca por debajo de 16 px.
- Captions de figura siempre en mono, con número (`Fig. 01`, `Tabla 01`) y crédito. Los labels de sección usan el formato `§ 01 — Nombre`.

## Layout

- Ancho de contenido 1240 px; márgenes laterales fluidos (24 px en móvil, 48–64 px en escritorio). Retícula de 12 columnas con `gap` de 24–32 px.
- Escala de espaciado de 8 pt: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Secciones con respiración vertical generosa (`96–128px` en escritorio, `64px` en móvil). Los filetes de 1 px separan; los bordes y tarjetas son la excepción, no la norma.
- Cada sección elige **una** composición dominante: portada 7/5, caso con plancha a la derecha y texto a la izquierda, tabla de datos a cuatro columnas, método como diagrama anotado, oferta como hoja de precios, FAQ como columna. Se prohíbe repetir la misma rejilla de tarjetas en secciones consecutivas.
- Breakpoints de verificación obligatoria: 1440, 1024, 820, 768 y 390 px.
- Márgenes utilizables para notas al margen, folios y anotaciones; el detalle humano vive ahí.

## Elevation & Depth

Casi plano. La profundidad se consigue con capas de papel, filetes, tramas y superposiciones de impresión, no con sombras difusas.

- Sombras solo bajo planchas de figura o capturas, cálidas y cortas (`0 18px 40px -24px rgba(20,24,29,.35)`).
- Sin `box-shadow` de neón ni bordes con brillo. Sin `backdrop-filter` salvo en el menú fijo, con fondo papel al 92 %.
- Las fotografías van a sangre o dentro de marcos rectangulares con marcas de corte; nada de máscaras redondeadas tipo blob.

## Shapes

- Radios de 0 a 4 px. Botones y planchas rectangulares o con 2 px. Sin píldoras de 999 px ni tarjetas con radio 16–24 px.
- Formas decorativas: filetes, marcas de corte, sellos rectangulares girados 2–5°, numeración de figura. Nada de iconos dentro de cuadrados redondeados.
- El símbolo de la A se usa como marca, sello o marca de agua; nunca repetido como patrón decorativo.

## Motion & Micro-interaction

- **Un solo momento firma por página:** el diagrama de los cuatro tiempos (el sistema ordena, la IA piensa, las reglas ejecutan, tú decides) se dibuja con el scroll con GSAP ScrollTrigger + DrawSVG/SplitText. El resto del movimiento es discreto.
- Entradas en cascada solo en la portada (una vez, 400–900 ms). Prohibido el fade-up repetido en cada sección.
- Hovers: subrayado que crece, flecha que avanza 3 px, cambio de color plano. Sin rebotes ni escalados de tarjetas.
- Transiciones entre páginas con View Transitions nativo cuando el navegador lo soporta.
- Duraciones: `quick` 160 ms, `base` 280 ms, `slow` 520 ms, `signature` 900 ms. Easing principal `cubic-bezier(0.16, 1, 0.3, 1)`.
- Animar solo `transform` y `opacity`. Respetar `prefers-reduced-motion: reduce` con versiones estáticas de todo.

## Voice & Content Strategy

- Español neutro, tuteo, sin "ustedes" ni modismos de España o Colombia.
- Hablar al dueño de servicios (firmas, consultoras, agencias, despachos) que quiere escalar. Conectar con la ambición, nunca con el miedo, el agotamiento ni la culpa. No hablar de "su agenda" ni culpar al empresario.
- Escenas y emociones antes que ideas abstractas. El copy se lee como alguien que ha estado en la trinchera, no como un folleto.
- Vocabulario de marca: **servicio** como palabra genérica; **Frontier Firm**; **Método Frontier Firm**; los tres documentos juntos (**actas, briefs y As-is**); **Diagnóstico** (un solo nombre, sin "de Orden").
- Precios cerrados en **US$** sin conversión. 5 cupos gratuitos de Diagnóstico. Sin claims de "3 clientes" ni "en construcción". El MCP se explica en la reunión, nunca con fechas prometidas.
- Prueba concreta: cifras del caso real (US$493 → US$14.000/mes, 28x, US$159.284 en 24 meses, +137 %, 64 casos/persona/mes, 90 automatizaciones, 3× capacidad, 5,0 en Google). Un dato vale más que un adjetivo.
- Capturas siempre completas y con nombres de clientes ficticios.

## Components

- **Botones** → `@mockups/a-monografia.html` — `button-primary`, `button-primary-hover`, `button-secondary`, enlaces con flecha.
- **Etiquetas y folios** → `@mockups/a-monografia.html` — `label-chip`, labels mono `§ 01`, pies de figura `Fig. 01`.
- **Plancha de figura** → `@mockups/a-monografia.html` — `figure-plate`: marco papel brillante, captura completa, caption en mono.
- **Nota al margen / sello** → `@mockups/a-monografia.html` — `note-stamp`: tarjeta de papel con filete rojo y texto en serif itálica; sello girado.
- **Tabla de datos** → `@mockups/a-monografia.html` — `data-row`: celdas con filete, cifra grande en Fraunces, label mono.
- **Panel de tinta** → `@mockups/a-monografia.html` — `ink-panel`: secciones de caso o manifiesto sobre tinta con papel.

## Do's and Don'ts

**Sí**

- Elegir una decisión fuerte por sección y ejecutarla con precisión.
- Usar fotografía real, documentos reales y capturas completas.
- Escribir el copy antes de maquetar; el texto manda.
- Medir rendimiento: LCP < 2,5 s, INP < 200 ms, CLS < 0,1. Todo el contenido debe leerse sin JavaScript.
- Accesibilidad WCAG AA: contraste, foco visible, navegación por teclado, texto alternativo, `prefers-reduced-motion`.
- Detalles de impresión: folios, marcas de corte, sellos, numeración de figuras, colofón.

**No**

- Degradados en titulares ni tipografía con `background-clip: text`.
- Rejillas infinitas de tarjetas redondeadas idénticas.
- Inter, Georgia, píldoras con halo, iconos en cuadrados redondeados, emojis como viñetas.
- Orbes 3D, partículas, glassmorphism, paletas morado-azul, estética de "consultor de IA".
- Animaciones en cada bloque, scroll secuestrado, cursores personalizados que estorban.
- Inventar clientes, métricas, fechas o funcionalidades. Nada de "en construcción".
