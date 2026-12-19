// Server-render every route into static HTML so the first paint matches the real app.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const { render, routes, pageMeta } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href);
const fonts = fs.readdirSync(path.join(dist, 'assets')).filter((f) => /-latin-wght-normal-.*\.woff2$/.test(f));
const preload = fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${f}">`).join('\n    ');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const route of ['/', ...routes]) {
  let html = template;
  html = html.replace('</head>', `  ${preload}\n  </head>`);
  const meta = pageMeta(route);
  if (meta) {
    html = html
      .replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`)
      .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${esc(meta.description)}" />`)
      .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${esc(meta.title)}" />`)
      .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${esc(meta.description)}" />`);
  }
  html = html.replace('<div id="root"></div>', `<div id="root">${render(route)}</div>`);
  const out = route === '/' ? dist : path.join(dist, route.slice(1));
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'index.html'), html);
}
fs.copyFileSync(path.join(dist, 'index.html'), path.join(dist, '404.html'));
fs.rmSync(path.resolve('dist-ssr'), { recursive: true, force: true });
console.log('prerendered', ['/', ...routes].join(' '));
