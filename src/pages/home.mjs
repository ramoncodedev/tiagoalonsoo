import { page, pic, waLink, localBusiness } from '../lib/html.mjs';
import { SITE, CITIES_MAIN, CITY_PAGES, SOBRE, ESTILO, ESTILO_FECHO, LUGARES, FLUXO, wa } from '../data/site.mjs';

// Cartões de projeto [chave, formato, cidade, nome?]
const CARDS = [
  ['casa-sg', 'tall', 'Porto Seguro', 'Casa SG'], ['casa-vr', 'tall', 'Marina Santo André', 'Casa VR'], ['casa-gm', 'tall', 'Santo André', 'Casa GM'],
  ['ps-01', 'wide', 'Porto Seguro'], ['tr-01', 'wide', 'Trancoso'], ['ps-03', 'tall', 'Porto Seguro'], ['scc-03', 'tall', 'Santa Cruz Cabrália'],
  ['ps-02', 'wide', 'Porto Seguro'], ['ps-09', 'tall', 'Porto Seguro'], ['scc-02', 'tall', 'Santa Cruz Cabrália'], ['ps-06', 'wide', 'Porto Seguro'],
  ['ar-01', 'wide', 'Arraial d’Ajuda'], ['ps-12d', 'tall', 'Porto Seguro'], ['scc-06', 'wide', 'Santa Cruz Cabrália'], ['ps-14', 'tall', 'Porto Seguro'],
  ['tr-02', 'wide', 'Trancoso'], ['ps-10', 'tall', 'Porto Seguro'], ['ps-17', 'wide', 'Porto Seguro'],
];

const SERVICES = [
  { a: 'Residencial', b: 'Casas', img: 'ps-02', bg: 'ps-02', t: 'Casas de temporada e residências fixas, com conforto térmico e luz natural.' },
  { a: 'Interiores', b: 'Marcenaria', img: 'int-suite', bg: 'int-suite', t: 'Ambientes e marcenaria sob medida que continuam a arquitetura da casa.' },
  { a: 'Reformas', b: 'Ampliações', img: 'ps-11', bg: 'ps-11', t: 'Imóveis existentes na região, respeitando o que já existe.' },
  { a: 'Consultoria', b: 'Terreno', img: 'obra-terreno', bg: 'obra-terreno', t: 'Leitura técnica do terreno, da legislação e do que pode ser construído.', href: '/consultoria-porto-seguro/' },
];

const STATS = [
  ['1995', 'CAD desde', 'Desenho técnico digital há quase três décadas.'],
  ['1999', 'BIM desde', 'Projeto executivo detalhado em BIM para a obra.'],
  ['5,0', 'Avaliação no Google', 'Clientes de Porto Seguro, Trancoso e Santa Cruz Cabrália.'],
  ['0%', 'Reserva técnica', 'Sem comissão de lojas: os descontos vão para o cliente.'],
];

export function home(posts) {
  const stats = STATS.map(([n, l, t], i) => `
      <li class="stat" data-reveal style="--d:${i * 70}ms"><span class="stat__label">${l}</span><b class="stat__n">${n}</b><span class="stat__t">${t}</span></li>`).join('');

  const services = SERVICES.map((s, i) => `
<article class="svc" style="--z:${i + 1}">
  <div class="svc__bg" aria-hidden="true">${pic(s.bg, { sizes: '100vw' })}</div>
  <div class="svc__inner">
    <div class="svc__top"><span class="label">O que entrego //</span><span class="svc__idx">0${i + 1}/0${SERVICES.length}</span></div>
    <div class="svc__row">
      <h3 class="svc__w svc__w--l">${s.a}</h3>
      <figure class="svc__fig"><span class="frame">${pic(s.img, { sizes: '(max-width:900px) 70vw, 28vw' })}</span></figure>
      <p class="svc__w svc__w--r" aria-hidden="true">${s.b}</p>
    </div>
    <p class="svc__cap">${s.t}${s.href ? ` <a href="${s.href}">Saiba mais →</a>` : ''}</p>
  </div>
</article>`).join('');

  const cards = CARDS.map(([k, shape, place, name]) => `
      <li class="pcard pcard--${shape}">
        <button type="button" data-lb data-lb-group="reel" data-lb-src="${k}" aria-label="Ampliar projeto em ${place}">
          <span class="pcard__meta"><span>${place}</span><span>${name ? `(${name})` : ''}</span></span>
          <span class="frame">${pic(k, { sizes: shape === 'tall' ? '(max-width:800px) 70vw, 24vw' : '(max-width:800px) 85vw, 38vw' })}</span>
        </button>
      </li>`).join('');

  const pilares = SOBRE.pilares.map((p, i) => `
      <li class="pillar" data-pillar="${i}">
        <span class="pillar__n">${p.n}</span>
        <h3>${p.t}</h3>
        <p>${p.p}</p>
        <span class="pillar__img">${pic(p.img, { sizes: '100vw' })}</span>
      </li>`).join('');
  const pilarImgs = SOBRE.pilares.map((p, i) => `<span class="pillars__img${i === 0 ? ' is-on' : ''}" data-pillar-img="${i}">${pic(p.img, { sizes: '(max-width:900px) 100vw, 50vw' })}</span>`).join('');

  const cities = CITIES_MAIN.map((c, i) => `
      <a class="city" href="/arquiteto-em-${c.slug}/" data-reveal style="--d:${i * 80}ms">
        <span class="frame">${pic(c.cover, { sizes: '(max-width:800px) 100vw, 25vw' })}</span>
        <span class="city__name">${c.name}</span>
        <span class="city__go" aria-hidden="true">→</span>
      </a>`).join('');

  const fluxo = FLUXO.map((s) => `
      <li class="step" data-reveal>
        <span class="step__tag">//Etapa ${s.n}</span>
        <span class="step__media"><span class="frame">${pic(s.img, { sizes: '(max-width:800px) 90vw, 24vw' })}</span></span>
        <h3>${s.t}</h3>
        <p>${s.p}</p>
      </li>`).join('');

  const quotes = CITY_PAGES['arraial-d-ajuda'].quotes.map((q, i) => `
      <figure class="tquote" data-reveal style="--d:${i * 90}ms"><blockquote>${q}</blockquote><figcaption>Cliente · Arraial d’Ajuda</figcaption></figure>`).join('');

  const lugares = LUGARES.map((l) => `<li>${l}</li>`).join('');
  const estilo = ESTILO.map((t) => `<p>${t}</p>`).join('');

  const blog = posts.slice(0, 3).map((p, i) => `
      <li class="jcard" data-reveal style="--d:${i * 80}ms"><a href="/post/${p.slug}/"><span class="frame">${pic(p.cover, { sizes: '(max-width:800px) 90vw, 30vw' })}</span><time>${p.dateLabel}</time><span class="jcard__title">${p.title}</span></a></li>`).join('');

  const body = `
<section class="hero" data-hero>
  <div class="hero__media" aria-hidden="true">
    ${pic('hero-poster', { sizes: '100vw', eager: true, cls: 'hero__poster' })}
    <video class="hero__video" muted playsinline loop preload="none" poster="/img/hero-poster-1600.webp" data-hero-video><source src="/video/hero.mp4" type="video/mp4"></video>
    <span class="hero__scrim"></span>
  </div>
  <span class="gridline gridline--1" aria-hidden="true"></span><span class="gridline gridline--2" aria-hidden="true"></span><span class="gridline gridline--3" aria-hidden="true"></span>
  <div class="hero__content">
    <p class="hero__rating"><span class="stars" aria-hidden="true">★★★★★</span> <b>5,0</b> · avaliações no Google</p>
    <h1>
      <span class="hero__kicker">Arquiteto em Porto Seguro e Santa Cruz Cabrália</span>
      <span class="wordmark"><span class="line"><span>Tiago</span></span> <span class="line"><span>Alonso</span></span><sup>®</sup></span>
      <span class="hero__sub">Arquitetura humanizada no litoral baiano</span>
    </h1>
  </div>
  <ul class="hero__cats" aria-label="Atuação">
    <li><a href="#servicos">Residencial</a></li><li><a href="#servicos">Interiores</a></li><li><a href="#servicos">Reformas</a></li><li><a href="#projetos">Projetos</a></li>
  </ul>
</section>

<section class="intro" id="sobre">
  <div class="sec-head" data-reveal><span class="label">Sobre //</span><h2 class="sec-title">Arquitetura<br>Humanizada</h2></div>
  <div class="intro__grid">
    <p class="intro__lead" data-reveal>${SOBRE.intro[0]}</p>
    <div class="intro__side" data-reveal>
      <p>${SOBRE.intro[1]}</p>
      <span class="intro__photo frame">${pic('tiago', { sizes: '(max-width:900px) 60vw, 22vw' })}</span>
    </div>
  </div>
  <ul class="stats">${stats}
  </ul>
</section>

<section class="pillars" data-pillars aria-labelledby="pilares-t">
  <div class="pillars__sticky"><div class="pillars__stage" aria-hidden="true">${pilarImgs}</div></div>
  <div class="pillars__text">
    <div class="pillars__head" data-reveal>
      <span class="label">O que norteia nossos projetos //</span>
      <h2 id="pilares-t" class="display-md">Três pilares para uma casa contemporânea.</h2>
      <p>${SOBRE.norteia}</p>
    </div>
    <ol class="pillars__list">${pilares}
    </ol>
  </div>
</section>

<div id="servicos"></div>
<div class="svc-stack">${services}
</div>

<section class="projects" id="projetos" data-reel aria-label="Projetos">
  <div class="reel__pin">
    <div class="sec-head sec-head--pad"><span class="label">Melhores obras //</span><h2 class="sec-title">Projetos</h2></div>
    <ul class="reel__track" data-reel-track>${cards}
    </ul>
    <p class="reel__hint" aria-hidden="true">Role para o lado →</p>
  </div>
</section>
<div class="reel-foot"><a class="link-arrow" href="/portfolio/">Ver todos os projetos <span aria-hidden="true">→</span></a></div>

<section class="process">
  <div class="process__bg" aria-hidden="true">${pic('obra-mar', { sizes: '100vw' })}</div>
  <div class="process__inner">
    <div class="sec-head" data-reveal><span class="label">Como funciona o trabalho //</span><h2 class="sec-title">Processo</h2></div>
    <ol class="steps-grid">${fluxo}
    </ol>
  </div>
</section>

<section class="rigor">
  <div class="rigor__content">
    <div data-reveal>
      <span class="label">Atuação presencial em Porto Seguro e Santa Cruz Cabrália //</span>
      <p class="rigor__lead">${SOBRE.atuacao}</p>
    </div>
    <div class="rigor__ethic" data-reveal style="--d:120ms">
      <p class="rigor__zero">0%</p>
      <div>
        <h3>Compromisso ético</h3>
        <p>${SOBRE.etica}</p>
        <p class="rigor__small">Sem reserva técnica: os descontos que consigo vão para o seu bolso.</p>
      </div>
    </div>
  </div>
</section>

<section class="section cities-section">
  <div class="sec-head" data-reveal><span class="label">Onde atendo //</span><h2 class="sec-title">Cidades</h2></div>
  <div class="cities">${cities}
  </div>
</section>

<section class="estilo">
  <div class="estilo__media"><div class="estilo__sticky"><span class="frame">${pic('fazenda-lago', { sizes: '(max-width:900px) 100vw, 45vw' })}</span></div></div>
  <div class="estilo__text">
    <span class="label" data-reveal>O Estilo Arquitetônico //</span>
    <h2 class="display-lg" data-reveal>Nasce do diálogo entre o sonho e a alma do lugar.</h2>
    <div class="estilo__prose" data-reveal>${estilo}</div>
    <p class="estilo__fecho" data-reveal>${ESTILO_FECHO}</p>
    <ul class="places" data-reveal>${lugares}</ul>
  </div>
</section>

<section class="section testimonials">
  <div class="sec-head" data-reveal><span class="label">O que dizem os clientes //</span><h2 class="sec-title">Depoimentos</h2></div>
  <div class="quotes">${quotes}
  </div>
</section>

<section class="section blog-section">
  <div class="sec-head" data-reveal><span class="label">Para quem vai construir //</span><h2 class="sec-title">Blog</h2></div>
  <ul class="jgrid">${blog}
  </ul>
  <div class="section__foot"><a class="link-arrow" href="/blog/">Todos os textos <span aria-hidden="true">→</span></a></div>
</section>

<section class="contact" id="contato">
  <div class="contact__bg" aria-hidden="true">${pic('ps-12b', { sizes: '100vw' })}</div>
  <div class="contact__inner">
    <div class="contact__lead">
      <span class="label">Comece seu projeto //</span>
      <h2 class="sec-title">Contato</h2>
      <p class="contact__fecho">${SOBRE.fecho}</p>
      <p class="contact__info"><a href="tel:+${SITE.phoneIntl}">${SITE.phoneDisplay}</a><br><a href="mailto:${SITE.email}">${SITE.email}</a><br>${SITE.address.street}, ${SITE.address.city}-${SITE.address.state}</p>
    </div>
    <form class="form" data-wa-form data-wa-number="${SITE.phoneIntl}" action="${wa()}" method="get">
      <label>Seu nome<input name="nome" autocomplete="name" placeholder="Digite seu nome" required></label>
      <label>Tipo de projeto
        <select name="tipo"><option>Casa nova</option><option>Reforma ou ampliação</option><option>Interiores e marcenaria</option><option>Consultoria de terreno</option></select>
      </label>
      <label>Onde fica o terreno ou imóvel
        <input name="local" placeholder="Cidade ou condomínio">
      </label>
      <label>Conte sobre o seu sonho
        <textarea name="msg" rows="3" placeholder="Opcional"></textarea>
      </label>
      <button class="btn btn--white btn--lg" type="submit">Enviar pelo WhatsApp</button>
    </form>
  </div>
</section>`;

  return page({
    title: 'Arquiteto em Porto Seguro e Santa Cruz Cabrália | Tiago Alonso',
    description: 'Arquiteto em Porto Seguro, Santa Cruz Cabrália, Trancoso e Arraial d’Ajuda: arquitetura humanizada, projetos residenciais e interiores com rigor técnico e ética. CAU A280396-8.',
    path: '/',
    body,
    jsonld: [localBusiness()],
    bodyClass: 'is-home',
    preload: '<link rel="preload" as="image" href="/img/hero-poster-800.webp" imagesrcset="/img/hero-poster-800.webp 800w, /img/hero-poster-1600.webp 1600w" imagesizes="100vw" fetchpriority="high">',
  });
}
