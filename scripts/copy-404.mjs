import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const index = path.join(dist, 'index.html');

if (!fs.existsSync(index)) {
  console.error('No existe dist/index.html. Ejecuta el build primero.');
  process.exit(1);
}

const SITE = 'https://alejomoreno.ai';
const baseHtml = fs.readFileSync(index, 'utf8');

const escapeHtml = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const injectMeta = (html, { title, description, url, noindex = false }) => {
  let out = html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/i,
      `<meta name="description" content="${escapeHtml(description)}" />`
    )
    .replace(/<meta\s+name="robots"[^>]*\/?>/gi, '')
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/i,
      `<meta property="og:title" content="${escapeHtml(title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/i,
      `<meta property="og:description" content="${escapeHtml(description)}" />`
    );

  if (url) {
    out = out
      .replace(/<link\s+rel="canonical"[^>]*\/?>/i, `<link rel="canonical" href="${url}" />`)
      .replace(/<meta\s+property="og:url"[^>]*\/?>/i, `<meta property="og:url" content="${url}" />`);
  } else {
    out = out
      .replace(/<link\s+rel="canonical"[^>]*\/?>/i, '')
      .replace(/<meta\s+property="og:url"[^>]*\/?>/gi, '');
  }

  if (noindex) {
    out = out.replace('</head>', '    <meta name="robots" content="noindex" />\n  </head>');
  }
  return out;
};

// Rutas estáticas de la web. Cada una recibe su propio index.html con su
// title, description y canonical en la URL con barra final (que es la que
// GitHub Pages sirve con 200; sin barra responde 301).
const routes = [
  {
    route: 'frontier-firms',
    title: 'Método Frontier Firm: convierte lo que sabes en una empresa que escala | alejomoreno.ai',
    description:
      'Tú en la dirección. Un sistema en la operación. Ordena tu firma, automatiza lo repetible e instala IA que ejecuta con tu criterio. Diagnóstico gratuito para los 5 primeros.',
  },
  {
    route: 'servicios',
    title: 'Otros servicios: IA, automatización, web y crecimiento | alejomoreno.ai',
    description:
      'Sistema, IA y Crecimiento para empresas de servicios: automatizaciones, web, SEO+AIO, SEM y social ads con criterio. Precios cerrados en US$.',
  },
  {
    route: 'manifiesto',
    title: 'Manifiesto: orden antes que IA | alejomoreno.ai',
    description:
      'El sistema ordena. La IA piensa. Las reglas ejecutan. Tú decides. Lo que creo sobre construir empresas que escalan de verdad.',
  },
  {
    route: 'agenda',
    title: 'Hablemos 30 minutos | alejomoreno.ai',
    description:
      'Reserva una llamada de 30 minutos para ver si encajamos. No es una llamada de ventas: entiendo tu negocio y te digo el siguiente paso.',
  },
  {
    route: 'blog',
    title: 'Blog: ideas sobre empresas que escalan de verdad | alejomoreno.ai',
    description:
      'Lo que aprendo construyendo sistemas: SEO, IA, estructura y las decisiones que hacen que una empresa crezca sin romperse.',
  },
  {
    route: 'blog/la-ia-me-cambio-las-leyes-de-la-fisica',
    title: 'La IA me cambió las leyes de la física | alejomoreno.ai',
    description:
      'Llevo 20 años haciendo SEO. Grabé un debate con una versión mía de hace dos décadas para entender por qué mis sitios técnicamente perfectos se estaban quedando atrás.',
  },
  {
    route: 'blog/ia-orden-negocio-google-ads',
    title: 'Cómo ordeno Google Ads con su API y mi agente de IA | alejomoreno.ai',
    description:
      'Revisar 300 búsquedas al día a mano no es trabajo de estratega: es trabajo de peón. Conecté la API de Google Ads a un agente y 139 términos basura cayeron en un par de clics.',
  },
  {
    route: 'blog/cada-keyword-es-un-mercado',
    title: 'Cada keyword es un mercado | alejomoreno.ai',
    description:
      'Llevo meses con un prototipo que lee todos los search terms de una cuenta y reconstruye lo que rodea a cada búsqueda. La limpieza ya me ahorra horas. Ahora quiero que escriba.',
  },
];

for (const { route, title, description } of routes) {
  const dir = path.join(dist, route);
  fs.mkdirSync(dir, { recursive: true });
  const html = injectMeta(baseHtml, {
    title,
    description,
    url: `${SITE}/${route}/`,
  });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

// Ruta antigua que ahora vive en la portada: redirección estática.
const oldDir = path.join(dist, 'quien-soy');
fs.mkdirSync(oldDir, { recursive: true });
fs.writeFileSync(
  path.join(oldDir, 'index.html'),
  `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <title>Redirigiendo… | alejomoreno.ai</title>
    <link rel="canonical" href="${SITE}/" />
    <meta name="robots" content="noindex" />
    <meta http-equiv="refresh" content="0; url=/" />
  </head>
  <body>
    <p>Esta página se ha movido a <a href="/">${SITE}/</a>.</p>
    <script>location.replace('/');</script>
  </body>
</html>
`
);

// Fallback para rutas no listadas. El SPA pinta su propia página 404.
const notFound = injectMeta(baseHtml, {
  title: 'Página no encontrada | alejomoreno.ai',
  description: 'La página que buscas no existe o ha cambiado de sitio.',
  noindex: true,
});
fs.writeFileSync(path.join(dist, '404.html'), notFound);

console.log(`Rutas generadas: ${routes.length} + quien-soy (redirección) + 404.html`);
