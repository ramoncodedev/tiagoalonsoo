import { page, pic, waLink, breadcrumb } from '../lib/html.mjs';
import { SITE, VALUES } from '../data/site.mjs';

export function quemSou() {
  const values = VALUES.map((v, i) => `
      <li data-reveal style="--d:${i * 90}ms"><span class="value__word">${v.word}</span><p>${v.text}</p></li>`).join('');

  const body = `
<section class="about-hero">
  <div class="about-hero__media"><span class="frame">${pic('tiago', { sizes: '(max-width:900px) 100vw, 45vw', eager: true })}</span></div>
  <div class="about-hero__text">
    <p class="eyebrow">Quem sou</p>
    <h1 class="display-lg">Um arquiteto que defende vocês.</h1>
    <p class="lede">Refúgios que respiram e acolhem: harmonia entre o bem-estar orgânico e a rotina humana.</p>
    ${waLink('Conversar com o Tiago')}
  </div>
</section>

<section class="facts-band" aria-label="Trajetória">
  <div data-reveal><b>1995</b><span>CAD desde</span></div>
  <div data-reveal style="--d:80ms"><b>1999</b><span>BIM desde</span></div>
  <div data-reveal style="--d:160ms"><b>11</b><span>anos: a primeira prancheta</span></div>
  <div data-reveal style="--d:240ms"><b>0%</b><span>de reserva técnica</span></div>
</section>

<section class="section quote-section">
  <p class="quote display-lg" data-reveal>“Arquitetura que sente.”</p>
  <p class="quote__text" data-reveal>O projeto nasce de dentro para fora: materiais naturais, luz zenital e ventilação orgânica criam ambientes que convidam à pausa e à conexão com a própria essência.</p>
</section>

<section class="section values">
  <ul class="values__list">${values}
  </ul>
</section>

<section class="section ethic">
  <div class="ethic__media" data-reveal><span class="frame">${pic('detalhe-lanterna', { sizes: '(max-width:900px) 90vw, 40vw' })}</span></div>
  <div class="ethic__text" data-reveal>
    <p class="eyebrow">Conduta</p>
    <h2 class="display-md">Não trabalho com RT. Defendo meu cliente nas suas escolhas.</h2>
    <p>Registro no CAU ${SITE.cau}. Arquitetura autoral, sensível ao lugar, com foco em alto padrão de conforto e experiência.</p>
  </div>
</section>`;

  return page({
    title: 'Quem é Tiago Alonso | Arquiteto em Porto Seguro',
    description: 'Tiago Alonso, arquiteto em Porto Seguro (CAU A280396-8): arquitetura autoral e humanizada, usuário de CAD desde 1995 e BIM desde 1999. Sem reserva técnica.',
    path: '/quem-sou/',
    active: '/quem-sou/',
    body,
    ogImage: 'tiago',
    jsonld: [breadcrumb([['Início', '/'], ['Quem sou', '/quem-sou/']])],
  });
}
