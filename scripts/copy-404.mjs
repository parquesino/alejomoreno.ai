import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const index = path.join(dist, 'index.html');

if (!fs.existsSync(index)) {
  console.error('No existe dist/index.html. Ejecuta el build primero.');
  process.exit(1);
}

// Rutas estáticas de la web. Cada una recibe su propio index.html para que
// GitHub Pages responda 200 (y no 404) al entrar directamente.
const routes = [
  'frontier-firms',
  'quien-soy',
  'servicios',
  'manifiesto',
  'blog',
  'blog/la-ia-me-cambio-las-leyes-de-la-fisica',
  'blog/ia-orden-negocio-google-ads',
  'blog/cada-keyword-es-un-mercado',
  'agenda',
];

for (const route of routes) {
  const dir = path.join(dist, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(index, path.join(dir, 'index.html'));
}

// Fallback para rutas no listadas.
fs.copyFileSync(index, path.join(dist, '404.html'));

console.log(`Rutas generadas: ${routes.length} + 404.html`);
