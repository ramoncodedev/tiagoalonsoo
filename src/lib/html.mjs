import { IMAGES } from '../data/images.mjs';
import { SITE, NAV, CITIES_MAIN, CITIES_REMOTE, wa } from '../data/site.mjs';

export const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// <img> responsivo. O espaço é reservado pelo contêiner (aspect-ratio no CSS) para não haver layout shift.
export function pic(key, { alt, sizes = '100vw', eager = false, cls = '' } = {}) {
  const img = IMAGES[key];
  if (!img) throw new Error(`Imagem desconhecida: ${key}`);
  const a = esc(alt ?? img.alt);
  const load = eager ? 'loading="eager" fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';
  return `<img${cls ? ` class="${cls}"` : ''} src="/img/${key}-800.webp" srcset="/img/${key}-800.webp 800w, /img/${key}-1600.webp 1600w" sizes="${sizes}" alt="${a}" ${load}>`;
}

export const waLink = (label, { cls = 'btn btn--solid', msg } = {}) =>
  `<a class="${cls}" href="${wa(msg)}" target="_blank" rel="noopener">${label}</a>`;

const icon = {
  wa: '<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M16 3C9 3 3.4 8.5 3.4 15.4c0 2.400.7 4.700 2 6.700L3 29l7.100-2.300a12.900 12.900 0 0 0 5.900 1.400c7 0 12.600-5.500 12.600-12.400S23 3 16 3Zm0 22.700c-1.900 0-3.700-.5-5.300-1.500l-.4-.2-4.200 1.400 1.400-4-.3-.4a10 10 0 0 1-1.600-5.500C5.600 9.800 10.300 5.300 16 5.300s10.400 4.500 10.400 10.100S21.700 25.700 16 25.700Zm5.700-7.500c-.3-.2-1.900-.9-2.200-1-.3-.1-.5-.2-.7.200-.2.300-.8 1-.9 1.200-.2.200-.3.200-.6.100-.3-.2-1.300-.5-2.500-1.500-.9-.8-1.500-1.800-1.700-2.100-.2-.3 0-.5.100-.6l.5-.5c.1-.2.200-.3.300-.5.100-.2 0-.4 0-.5l-1-2.300c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.100-.8.400-.3.300-1.100 1.100-1.100 2.600s1.100 3 1.300 3.200c.2.200 2.200 3.400 5.400 4.700 3.200 1.300 3.200.9 3.800.8.600-.1 1.900-.8 2.200-1.500.3-.7.300-1.400.2-1.500-.1-.1-.3-.2-.6-.3Z"/></svg>',
};

export function header(active = '') {
  const links = NAV.map((n) => `<a href="${n.href}"${active === n.href ? ' aria-current="page"' : ''}>${n.label}</a>`).join('');
  return `<a class="skip" href="#conteudo">Ir para o conteúdo</a>
<header class="site-header" data-header>
  <div class="site-header__bar">
    <a class="brand" href="/" aria-label="Tiago Alonso Arquiteto — início">
      <img src="/img/logo.png" width="48" height="48" alt="" decoding="async">
      <span class="brand__text"><b>TIAGO ALONSO<sup>®</sup></b></span>
    </a>
    <nav class="nav" aria-label="Principal">${links}</nav>
    <a class="btn btn--line nav__cta" href="${wa()}" target="_blank" rel="noopener">WhatsApp</a>
    <button class="burger" type="button" aria-expanded="false" aria-controls="menu" data-burger><span></span><span></span><span class="sr">Menu</span></button>
  </div>
  <div class="menu" id="menu" data-menu hidden>
    <nav aria-label="Menu móvel">
      ${NAV.map((n) => `<a href="${n.href}">${n.label}</a>`).join('')}
      <span class="menu__label">Onde atendo</span>
      <div class="menu__cities">${CITIES_MAIN.map((c) => `<a href="/arquiteto-em-${c.slug}/">${c.name}</a>`).join('')}</div>
    </nav>
    <a class="btn btn--solid" href="${wa()}" target="_blank" rel="noopener">Falar no WhatsApp</a>
  </div>
</header>`;
}

export function footer() {
  const a = SITE.address;
  return `<footer class="site-footer">
  <div class="site-footer__top">
    <p class="site-footer__big">Vamos conversar<br>sobre a sua casa?</p>
    ${waLink('Falar no WhatsApp', { cls: 'btn btn--solid btn--lg' })}
  </div>
  <div class="site-footer__grid">
    <div>
      <img src="/img/logo.png" width="56" height="56" alt="" loading="lazy" decoding="async">
      <p>${a.street}, ${a.district}<br>${a.city}, ${a.state}</p>
      <p><a href="mailto:${SITE.email}">${SITE.email}</a><br><a href="tel:+${SITE.phoneIntl}">${SITE.phoneDisplay}</a></p>
      <p><a href="https://instagram.com/${SITE.instagram}" target="_blank" rel="noopener">@${SITE.instagram}</a></p>
    </div>
    <div>
      <h2>Onde atendo</h2>
      <ul>${CITIES_MAIN.map((c) => `<li><a href="/arquiteto-em-${c.slug}/">${c.name}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h2>Também atendo</h2>
      <ul>${CITIES_REMOTE.map((c) => `<li><a href="/arquiteto-em-${c.slug}/">${c.name}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h2>Site</h2>
      <ul>${NAV.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}</ul>
    </div>
  </div>
  <p class="site-footer__word" aria-hidden="true">TIAGO ALONSO</p>
  <p class="site-footer__legal">© ${new Date().getFullYear()} Tiago Alonso · Arquiteto e Urbanista · CAU ${SITE.cau} · Totalmente contra a reserva técnica</p>
</footer>
<a class="wa-float" href="${wa()}" target="_blank" rel="noopener" aria-label="Falar no WhatsApp">${icon.wa}</a>
<dialog class="lightbox" data-lightbox aria-label="Galeria de projetos">
  <button class="lightbox__close" type="button" data-lb-close aria-label="Fechar">×</button>
  <button class="lightbox__nav lightbox__nav--prev" type="button" data-lb-prev aria-label="Anterior">‹</button>
  <figure><img alt="" data-lb-img><figcaption data-lb-cap></figcaption></figure>
  <button class="lightbox__nav lightbox__nav--next" type="button" data-lb-next aria-label="Próxima">›</button>
</dialog>`;
}

export function page({ title, description, path = '/', body, active = '', ogImage = 'hero-poster', jsonld = [], bodyClass = '', preload = '' }) {
  const url = SITE.url + path;
  const ld = jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n');
  return `<!doctype html>
<html lang="pt-BR" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#0a0a0a">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="${SITE.brand}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.url}/img/${ogImage}-1600.webp">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/img/logo.png" type="image/png">
<link rel="preload" href="/assets/fonts/geist-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
${preload}
<link rel="stylesheet" href="/assets/site.css">
${ld}
</head>
<body class="${bodyClass}">
${header(active)}
<main id="conteudo">
${body}
</main>
${footer()}
<script src="/assets/site.js" defer></script>
</body>
</html>`;
}

export const localBusiness = () => ({
  '@context': 'https://schema.org',
  '@type': ['ProfessionalService', 'LocalBusiness'],
  '@id': `${SITE.url}/#negocio`,
  name: SITE.brand,
  url: SITE.url,
  image: `${SITE.url}/img/hero-poster-1600.webp`,
  logo: `${SITE.url}/img/logo.png`,
  telephone: `+${SITE.phoneIntl}`,
  email: SITE.email,
  priceRange: '$$$',
  description: 'Arquiteto em Porto Seguro, Santa Cruz Cabrália, Trancoso e Arraial d’Ajuda. Arquitetura humanizada, projeto legal e executivo em BIM, sem reserva técnica.',
  address: { '@type': 'PostalAddress', streetAddress: SITE.address.street, addressLocality: SITE.address.city, addressRegion: SITE.address.state, addressCountry: 'BR' },
  geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  areaServed: [...CITIES_MAIN.map((c) => c.name), 'Santo André', 'Guaiú', 'Caraíva', 'Coroa Vermelha'],
  sameAs: [`https://instagram.com/${SITE.instagram}`],
});

export const breadcrumb = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE.url + p })),
});

export const faqLd = (faq) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

export const faqHtml = (faq) =>
  faq.length ? `<section class="section faq"><h2 class="display-md">Perguntas frequentes</h2><div class="faq__list">${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></section>` : '';
