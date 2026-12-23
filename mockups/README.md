# Mockups de dirección de arte

Dos propuestas visuales para la home y la sección de caso, con el mismo contenido y las mismas imágenes reales. Las piezas `c-` y `d-` son propuestas posteriores para mostrar la operación del loop: `c-` no entra al build y `d-` se sirve en `/loop/` (sin enlace público y con `noindex, nofollow`). No forman parte del build de producción salvo `d-`: son piezas HTML autocontenidas.

**Dirección elegida: `b-revista.html` — Revista de autor.** Aplicada a la home en `src/QuienSoy.jsx` y `src/styles/revista.css`; el contrato de diseño es `../DESIGN.md`. El mockup A se conserva como referencia descartada.

- **`a-monografia.html` — Monografía técnica (descartada).** Papel hueso, tinta, rojo sello y azul de plano. Fraunces + Geist + Geist Mono. Retícula asimétrica, filetes, tablas, marcas de corte, sellos y planchas de figura. Sección de caso sobre tinta.
- **`b-revista.html` — Revista de autor.** Portada oscura con retrato a sangre, solapa de color, serif itálica grande y fotografía protagonista. Caso en papel con un 28x gigante, captura superpuesta a una cita y banda de métricas a sangre.
- **`c-diario-operacion.html` — Diario de la operación (propuesta, 22-dic-2026).** Página editorial para alejomoreno.ai que muestra un día real del loop: correspondencia entre conversaciones (handoffs), firmas (quién escribe), decisiones humanas y lo que sigue abierto. Usa el sistema Revista de autor y datos reales del hub al 21–22 dic 2026. No forma parte del build.
- **`d-interfaz-loop.html` — Interfaz Loop (propuesta, 22-dic-2026).** Aplicación editorial local con cuatro vistas: Conversaciones (rol, objetivos o «Sin objetivos», turnos y actividad de hoy, estado ahora), Outcomes (estudios, páginas, campañas con preview y contenido; enlaces en todo menos campañas), Decisiones (bandeja pendiente/decidida con acción) y Handoffs (bandeja con aprobación y rechazo). Datos de ejemplo con hechos reales del hub al 22 dic 2026; el estado de la demo vive en `localStorage` y se limpia con «Reiniciar demo». Fuente de `/loop/`: `scripts/copy-loop.mjs` la copia a `dist/loop/index.html` en `npm run build` y añade `noindex, nofollow`.

El sistema de diseño está en [`../DESIGN.md`](../DESIGN.md) (formato abierto DESIGN.md de Google Labs; validado con `npx -p @google/design.md designmd lint DESIGN.md`, 0 errores y 0 avisos).

## Cómo verlas

Con el servidor de desarrollo en marcha:

```bash
npm run dev -- --port 5199
```

- http://localhost:5199/mockups/a-monografia.html
- http://localhost:5199/mockups/b-revista.html
- http://localhost:5199/mockups/c-diario-operacion.html
- http://localhost:5199/mockups/d-interfaz-loop.html

Las fuentes se cargan de `/fonts` (autoalojadas) y las imágenes de `/public`. Abrir con el servidor parado o desde `file://` hará que falten las fuentes y las imágenes.
