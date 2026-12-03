import { page, pic, breadcrumb } from '../lib/html.mjs';
import { PROJECTS, GALLERY, FILTERS } from '../data/site.mjs';
import { IMAGES } from '../data/images.mjs';

export function portfolio() {
  const featured = PROJECTS.map((p, i) => `
    <article class="project project--${i % 2 ? 'right' : 'left'}">
      <button type="button" class="project__media" data-lb data-lb-group="proj" data-lb-src="${p.key}" aria-label="Ampliar ${p.name}">
        <span class="frame">${pic(p.key, { sizes: '(max-width:900px) 100vw, 60vw' })}</span>
      </button>
      <div class="project__text" data-reveal>
        <p class="eyebrow">${String(i + 1).padStart(2, '0')} · ${p.place}</p>
        <h2 class="display-md">${p.name}</h2>
        <p>${p.text}</p>
      </div>
    </article>`).join('');

  const filters = FILTERS.map(([k, label], i) => `<button type="button" class="chip" data-filter="${k}" aria-pressed="${i === 0}">${label}</button>`).join('');
  const feat = new Set(PROJECTS.map((p) => p.key));
  const grid = GALLERY.filter(([k]) => !feat.has(k)).map(([k, cat], i) => `
      <li class="mosaic__item mosaic__item--${['a', 'b', 'c', 'b', 'a', 'c'][i % 6]}" data-cat="${cat}">
        <button type="button" data-lb data-lb-group="all" data-lb-src="${k}" aria-label="Ampliar: ${IMAGES[k].alt}"><span class="frame">${pic(k, { sizes: '(max-width:700px) 50vw, 33vw' })}</span></button>
      </li>`).join('');

  const body = `
<section class="page-hero page-hero--plain">
  <p class="eyebrow">Portfólio</p>
  <h1 class="display-lg">Projetos residenciais</h1>
  <p class="lede">Casas e reformas na Costa do Descobrimento, Bahia.</p>
</section>
<section class="projects">${featured}
</section>
<section class="section mosaic-section">
  <div class="mosaic-head"><h2 class="display-md">Mais obras</h2><div class="chips" role="group" aria-label="Filtrar">${filters}</div></div>
  <ul class="mosaic" data-mosaic>${grid}
  </ul>
</section>`;

  return page({
    title: 'Projetos de Arquitetura em Porto Seguro e Santa Cruz Cabrália | Tiago Alonso',
    description: 'Casas e reformas projetadas por Tiago Alonso, arquiteto em Porto Seguro e Santa Cruz Cabrália, na Costa do Descobrimento, Bahia.',
    path: '/portfolio/',
    active: '/portfolio/',
    body,
    ogImage: 'casa-sg',
    jsonld: [breadcrumb([['Início', '/'], ['Projetos', '/portfolio/']])],
  });
}
