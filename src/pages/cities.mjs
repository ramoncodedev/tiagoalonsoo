import { page, pic, waLink, breadcrumb, faqHtml, faqLd, esc } from '../lib/html.mjs';
import { CITY_PAGES, CITIES_REMOTE, CITIES_MAIN, REMOTE_TEXT, SITE, PROCESS } from '../data/site.mjs';
import { IMAGES } from '../data/images.mjs';

function gallery(keys, group) {
  return `<ul class="mosaic mosaic--city">${keys.map((k, i) => `
      <li class="mosaic__item mosaic__item--${['a', 'b', 'c', 'b', 'a', 'c'][i % 6]}">
        <button type="button" data-lb data-lb-group="${group}" data-lb-src="${k}" aria-label="Ampliar: ${esc(IMAGES[k].alt)}"><span class="frame">${pic(k, { sizes: '(max-width:700px) 50vw, 33vw' })}</span></button>
      </li>`).join('')}</ul>`;
}

export function cityMain(slug) {
  const d = CITY_PAGES[slug];
  const city = CITIES_MAIN.find((c) => c.slug === slug);
  const path = `/arquiteto-em-${slug}/`;
  const services = d.services.length
    ? `<ul class="chips-list" data-reveal>${d.services.map(([t, x]) => `<li><b>${t}</b><span>${x}</span></li>`).join('')}</ul>`
    : '';
  const quotes = (d.quotes || []).map((q) => `<blockquote class="pull" data-reveal>“${esc(q)}”</blockquote>`).join('');
  const links = (d.links || []).map(([l, u]) => `<a class="link-arrow" href="${u}" target="_blank" rel="noopener">${l} <span aria-hidden="true">→</span></a>`).join('');
  const style = d.style ? `<p class="lede" data-reveal>${esc(d.style)}</p>` : '';

  const body = `
<section class="city-hero">
  <div class="city-hero__media">${pic(city.cover, { sizes: '100vw', eager: true })}<span class="hero__scrim"></span></div>
  <div class="city-hero__content">
    <p class="eyebrow">Nota 5,0 no Google · CAU ${SITE.cau}</p>
    <h1 class="display-lg">${d.h1}</h1>
    <p class="lede">${d.tagline}</p>
    ${waLink('Falar no WhatsApp')}
  </div>
</section>
<section class="section">
  <div class="section__head" data-reveal><p class="eyebrow">Projetos</p><h2 class="display-md">Em ${esc(city.name)}</h2></div>
  ${gallery(d.gallery, slug)}
</section>
${services ? `<section class="section">${services}</section>` : ''}
${d.style || quotes || links ? `<section class="section prose-narrow">${style}${quotes}${links}</section>` : ''}
<section class="section more">
  <details class="more__box">
    <summary>Saiba mais sobre projetar em ${esc(city.name)}</summary>
    <div class="prose">${d.about.map((t) => `<p>${esc(t)}</p>`).join('')}</div>
  </details>
</section>
${faqHtml(d.faq)}
<section class="band">
  <p class="display-md">${slug === 'trancoso' ? 'Vai construir em Trancoso?' : `Vai construir ou reformar em ${esc(city.name)}?`}</p>
  ${waLink('Me conte sobre o terreno', { cls: 'btn btn--solid btn--lg' })}
</section>`;

  return page({
    title: d.title,
    description: d.description,
    path,
    body,
    ogImage: city.cover,
    jsonld: [breadcrumb([['Início', '/'], [city.name, path]]), ...(d.faq.length ? [faqLd(d.faq)] : [])],
  });
}

export function cityRemote(c) {
  const t = REMOTE_TEXT(c);
  const path = `/arquiteto-em-${c.slug}/`;
  const steps = PROCESS.map((p) => `<li><span class="step__n">${p.n}</span><h3>${p.title}</h3><p>${p.text}</p></li>`).join('');
  const body = `
<section class="city-hero city-hero--short">
  <div class="city-hero__media">${pic('casa-sg', { sizes: '100vw', eager: true })}<span class="hero__scrim"></span></div>
  <div class="city-hero__content">
    <p class="eyebrow">Atendimento a distância · CAU ${SITE.cau}</p>
    <h1 class="display-lg">Arquiteto em ${esc(c.name)}</h1>
    <p class="lede">${esc(t.intro)}</p>
    ${waLink('Falar no WhatsApp')}
  </div>
</section>
<section class="section">
  <div class="section__head" data-reveal><p class="eyebrow">Como funciona</p><h2 class="display-md">O projeto à distância, em quatro etapas.</h2></div>
  <ol class="steps">${steps}</ol>
</section>
<section class="section">
  ${gallery(['casa-sg', 'casa-gm', 'casa-vr'], 'remote-' + c.slug)}
</section>
<section class="section more">
  <details class="more__box">
    <summary>Saiba mais</summary>
    <div class="prose"><p>${esc(t.body)}</p><p>${esc(t.remote)}</p></div>
  </details>
</section>
<section class="band">
  <p class="display-md">Vamos conversar sobre a sua casa?</p>
  ${waLink('Falar no WhatsApp', { cls: 'btn btn--solid btn--lg' })}
</section>`;
  return page({ title: t.title, description: t.description, path, body, ogImage: 'casa-sg', jsonld: [breadcrumb([['Início', '/'], [c.name, path]])] });
}
