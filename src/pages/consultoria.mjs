import { page, pic, waLink, breadcrumb } from '../lib/html.mjs';

export function consultoria() {
  const body = `
<section class="city-hero city-hero--short">
  <div class="city-hero__media">${pic('obra-andamento', { sizes: '100vw', eager: true })}<span class="hero__scrim"></span></div>
  <div class="city-hero__content">
    <p class="eyebrow">Serviços</p>
    <h1 class="display-lg">Consultoria de arquitetura em Porto Seguro</h1>
    <p class="lede">Antes, durante e depois do projeto: decisões técnicas, sem conflito de interesse.</p>
    ${waLink('Falar no WhatsApp')}
  </div>
</section>

<section class="section split">
  <div class="split__media" data-reveal><span class="frame">${pic('obra-terreno', { sizes: '(max-width:900px) 100vw, 50vw' })}</span></div>
  <div class="split__text" data-reveal>
    <p class="eyebrow">01</p>
    <h2 class="display-md">Escolha do terreno</h2>
    <p>A decisão mais estratégica da obra. Leitura técnica do lote: topografia, orientação solar, ventilação, drenagem, acessos e potencial construtivo conforme a legislação local.</p>
  </div>
</section>

<section class="section split split--reverse">
  <div class="split__media" data-reveal><span class="frame">${pic('obra-mar', { sizes: '(max-width:900px) 100vw, 50vw' })}</span></div>
  <div class="split__text" data-reveal>
    <p class="eyebrow">02</p>
    <h2 class="display-md">Supervisão de obra</h2>
    <p>O elo entre o projeto e a execução com qualidade: acompanhar cada etapa, antecipar problemas e decidir no momento certo. Render 4K, estudos ambientais e detalhamento executivo trazem mais acertos.</p>
  </div>
</section>

<section class="section split">
  <div class="split__media" data-reveal><span class="frame">${pic('obra-materiais', { sizes: '(max-width:900px) 100vw, 50vw' })}</span></div>
  <div class="split__text" data-reveal>
    <p class="eyebrow">03</p>
    <h2 class="display-md">Especificação de materiais</h2>
    <p>Escolhas técnicas, não comerciais, com total defesa do cliente: o melhor material com o custo que melhor se encaixa em cada projeto.</p>
  </div>
</section>

<section class="statement">
  <p class="eyebrow">Por que eu digo não à reserva técnica</p>
  <ol class="statement__list">
    <li data-reveal>Meus descontos em fornecedores vão direto para o <em>seu</em> bolso.</li>
    <li data-reveal style="--d:90ms">Minhas escolhas de materiais são técnicas, não comerciais.</li>
    <li data-reveal style="--d:180ms">Minha consultoria é isenta e focada no que é melhor para o seu projeto.</li>
  </ol>
  <p class="statement__end" data-reveal>Arquitetura é técnica, é arte, mas, acima de tudo, é caráter.</p>
</section>

<section class="band">
  <p class="display-md">Vamos seguir com transparência?</p>
  ${waLink('Falar no WhatsApp', { cls: 'btn btn--solid btn--lg' })}
</section>`;

  return page({
    title: 'Consultoria de Arquitetura em Porto Seguro | Tiago Alonso',
    description: 'Consultoria de arquitetura em Porto Seguro: escolha do terreno, supervisão de obra e especificação de materiais, sem reserva técnica.',
    path: '/consultoria-porto-seguro/',
    active: '/consultoria-porto-seguro/',
    body,
    ogImage: 'obra-andamento',
    jsonld: [breadcrumb([['Início', '/'], ['Consultoria', '/consultoria-porto-seguro/']])],
  });
}
