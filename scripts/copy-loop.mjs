import fs from 'node:fs';
import path from 'node:path';

const src = path.resolve('mockups/d-interfaz-loop.html');
const distDir = path.resolve('dist/loop');
const out = path.join(distDir, 'index.html');

if (!fs.existsSync(src)) {
  console.error('No existe mockups/d-interfaz-loop.html. Es la fuente de la Interfaz Loop.');
  process.exit(1);
}

fs.mkdirSync(distDir, { recursive: true });
let html = fs.readFileSync(src, 'utf8');

if (!/<meta\s+name="robots"[^>]*noindex/i.test(html)) {
  html = html.replace('</head>', '  <meta name="robots" content="noindex, nofollow" />\n</head>');
}

fs.writeFileSync(out, html);
console.log('Interfaz Loop generada en dist/loop/index.html (noindex)');
