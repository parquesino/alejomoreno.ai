# Mockups de dirección de arte

Dos propuestas visuales para la home y la sección de caso, con el mismo contenido y las mismas imágenes reales. No forman parte del build de producción: son piezas HTML autocontenidas que sirvieron para elegir dirección.

**Dirección elegida: `b-revista.html` — Revista de autor.** Aplicada a la home en `src/QuienSoy.jsx` y `src/styles/revista.css`; el contrato de diseño es `../DESIGN.md`. El mockup A se conserva como referencia descartada.

- **`a-monografia.html` — Monografía técnica (descartada).** Papel hueso, tinta, rojo sello y azul de plano. Fraunces + Geist + Geist Mono. Retícula asimétrica, filetes, tablas, marcas de corte, sellos y planchas de figura. Sección de caso sobre tinta.
- **`b-revista.html` — Revista de autor.** Portada oscura con retrato a sangre, solapa de color, serif itálica grande y fotografía protagonista. Caso en papel con un 28x gigante, captura superpuesta a una cita y banda de métricas a sangre.

El sistema de diseño está en [`../DESIGN.md`](../DESIGN.md) (formato abierto DESIGN.md de Google Labs; validado con `npx -p @google/design.md designmd lint DESIGN.md`, 0 errores y 0 avisos).

## Cómo verlas

Con el servidor de desarrollo en marcha:

```bash
npm run dev -- --port 5199
```

- http://localhost:5199/mockups/a-monografia.html
- http://localhost:5199/mockups/b-revista.html

Las fuentes se cargan de Google Fonts (Fraunces, Geist, Geist Mono) y las imágenes de `/public`. Abrir con el servidor parado o desde `file://` hará que falten las imágenes.
