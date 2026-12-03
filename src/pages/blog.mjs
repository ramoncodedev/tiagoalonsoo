import { page, pic, waLink, breadcrumb, esc } from '../lib/html.mjs';
import { SITE } from '../data/site.mjs';

export function blogIndex(posts) {
  const [first, ...rest] = posts;
  const lead = `
  <a class="post-lead" href="/post/${first.slug}/" data-reveal>
    <span class="frame">${pic(first.cover, { sizes: '(max-width:900px) 100vw, 55vw', eager: true })}</span>
    <span class="post-lead__text"><time>${first.dateLabel} · ${first.read}</time><span class="display-md">${esc(first.title)}</span><span class="link-arrow">Ler <span aria-hidden="true">→</span></span></span>
  </a>`;
  const list = rest.map((p, i) => `
    <li data-reveal style="--d:${(i % 3) * 60}ms"><a href="/post/${p.slug}/"><time>${p.dateLabel}</time><span class="rows__title">${esc(p.title)}</span><span class="rows__go" aria-hidden="true">→</span></a></li>`).join('');

  const body = `
<section class="page-hero page-hero--plain">
  <p class="eyebrow">Blog</p>
  <h1 class="display-lg">Arquitetura no litoral baiano</h1>
  <p class="lede">Textos de quem projeta e acompanha obras na Costa do Descobrimento.</p>
</section>
<section class="section">${lead}
  <ul class="rows rows--blog">${list}
  </ul>
</section>`;
  return page({
    title: 'Blog de Arquitetura no Litoral Baiano | Tiago Alonso',
    description: 'Artigos do arquiteto Tiago Alonso sobre projeto, legislação urbanística, custos, ética e arquitetura humanizada na Costa do Descobrimento.',
    path: '/blog/',
    active: '/blog/',
    body,
    ogImage: first.cover,
    jsonld: [breadcrumb([['Início', '/'], ['Blog', '/blog/']])],
  });
}

export function postPage(p) {
  const path = `/post/${p.slug}/`;
  const html = p.paragraphs.map((b) => (b.startsWith('## ') ? `<h2>${esc(b.slice(3))}</h2>` : `<p>${esc(b)}</p>`)).join('\n');
  const body = `
<article class="post">
  <header class="post__head">
    <p class="eyebrow"><a href="/blog/">Blog</a> · ${p.dateLabel} · ${p.read}</p>
    <h1 class="display-lg">${esc(p.title)}</h1>
  </header>
  <div class="post__cover"><span class="frame">${pic(p.cover, { sizes: '(max-width:1100px) 100vw, 1000px', eager: true })}</span></div>
  <div class="prose prose--post">
${html}
    <p class="post__sign">Tiago Alonso — Arquiteto e Urbanista | CAU ${SITE.cau}</p>
  </div>
</article>
<section class="band">
  <p class="display-md">Vai construir ou reformar?</p>
  ${waLink('Conversar com o Tiago', { cls: 'btn btn--solid btn--lg' })}
</section>`;
  return page({
    title: `${p.title} | Tiago Alonso`,
    description: p.description,
    path,
    body,
    ogImage: p.cover,
    jsonld: [
      breadcrumb([['Início', '/'], ['Blog', '/blog/'], [p.title, path]]),
      { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.description, datePublished: p.iso, author: { '@type': 'Person', name: SITE.name, jobTitle: 'Arquiteto e Urbanista' }, mainEntityOfPage: SITE.url + path, image: `${SITE.url}/img/${p.cover}-1600.webp` },
    ],
  });
}

export const notFound = () =>
  page({
    title: 'Página não encontrada | Tiago Alonso',
    description: 'Página não encontrada.',
    path: '/404.html',
    body: `<section class="page-hero page-hero--plain"><p class="eyebrow">404</p><h1 class="display-lg">Essa página não existe.</h1><p class="lede">Mas os projetos continuam todos aqui.</p><a class="btn btn--solid" href="/">Voltar ao início</a></section>`,
  });
