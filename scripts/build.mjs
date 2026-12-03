// Gerador estático: src/ -> dist/
// - páginas HTML (uma pasta por rota, URLs idênticas às do site antigo)
// - assets/site.css e assets/site.js (concatenados e minificados de forma simples)
// - fontes locais, sitemap.xml, robots.txt, llms.txt, 404.html
import { mkdir, writeFile, readFile, readdir, cp, rm, copyFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { SITE, CITIES_MAIN, CITIES_REMOTE, NAV } from '../src/data/site.mjs';
import { POSTS } from '../src/content/posts.mjs';
import { home } from '../src/pages/home.mjs';
import { portfolio } from '../src/pages/portfolio.mjs';
import { quemSou } from '../src/pages/quem-sou.mjs';
import { cityMain, cityRemote } from '../src/pages/cities.mjs';
import { consultoria } from '../src/pages/consultoria.mjs';
import { blogIndex, postPage, notFound } from '../src/pages/blog.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const CSS_ORDER = ['tokens', 'base', 'layout', 'components', 'sections', 'pages', 'immersive'];
const JS_ORDER = ['core', 'nav', 'reveal', 'hero', 'strip', 'lightbox', 'filter', 'immersive'];

await rm(dist, { recursive: true, force: true });
await mkdir(path.join(dist, 'assets', 'fonts'), { recursive: true });

const write = async (route, html) => {
  const file = route === '/404.html' ? path.join(dist, '404.html') : path.join(dist, route, 'index.html');
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
};

// ---------- páginas ----------
const posts = POSTS.map((p) => ({ ...p }));
const routes = [['/', home(posts)], ['/portfolio/', portfolio()], ['/quem-sou/', quemSou()], ['/consultoria-porto-seguro/', consultoria()], ['/blog/', blogIndex(posts)]];
for (const c of CITIES_MAIN) routes.push([`/arquiteto-em-${c.slug}/`, cityMain(c.slug)]);
for (const c of CITIES_REMOTE) routes.push([`/arquiteto-em-${c.slug}/`, cityRemote(c)]);
for (const p of posts) routes.push([`/post/${p.slug}/`, postPage(p)]);
for (const [r, html] of routes) await write(r, html);
await write('/404.html', notFound());

// ---------- CSS / JS ----------
const minCss = (s) => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{};:,>])\s*/g, '$1').replace(/;}/g, '}').trim();
const css = (await Promise.all(CSS_ORDER.map((n) => readFile(path.join(root, 'src/css', `${n}.css`), 'utf8')))).map(minCss).join('\n');
await writeFile(path.join(dist, 'assets/site.css'), css);
const js = (await Promise.all(JS_ORDER.map((n) => readFile(path.join(root, 'src/js', `${n}.js`), 'utf8')))).join('\n');
await writeFile(path.join(dist, 'assets/site.js'), `(()=>{'use strict';\n${js}\n})();`);

// ---------- fontes ----------
const fonts = [
  ['@fontsource-variable/geist/files/geist-latin-wght-normal.woff2'],
];
for (const [f] of fonts) await copyFile(path.join(root, 'node_modules', f), path.join(dist, 'assets/fonts', path.basename(f)));

// ---------- public/ (imagens, vídeo) ----------
if (existsSync(path.join(root, 'public'))) await cp(path.join(root, 'public'), dist, { recursive: true });

// ---------- SEO ----------
const urls = routes.map(([r]) => r);
const lastmod = new Date().toISOString().slice(0, 10);
const enc = (r) => r.split('/').map((s) => encodeURIComponent(s)).join('/');
await writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE.url}${enc(u)}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n')}\n</urlset>\n`);
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
await writeFile(path.join(dist, 'llms.txt'), `# ${SITE.brand}\n\n> Arquiteto em Porto Seguro (BA), CAU ${SITE.cau}. Arquitetura humanizada: casas, reformas e interiores na Costa do Descobrimento (Porto Seguro, Santa Cruz Cabrália, Santo André, Trancoso, Arraial d'Ajuda), com projeto legal e executivo em BIM. Atende também à distância. Não recebe reserva técnica.\n\n## Páginas\n${NAV.map((n) => `- [${n.label}](${SITE.url}${n.href})`).join('\n')}\n${CITIES_MAIN.map((c) => `- [Arquiteto em ${c.name}](${SITE.url}/arquiteto-em-${c.slug}/)`).join('\n')}\n\n## Contato\n- WhatsApp: ${SITE.phoneDisplay}\n- E-mail: ${SITE.email}\n- Endereço: ${SITE.address.street}, ${SITE.address.district}, ${SITE.address.city}-${SITE.address.state}\n- Instagram: @${SITE.instagram}\n`);

console.log(`Build ok: ${routes.length + 1} páginas em dist/`);
