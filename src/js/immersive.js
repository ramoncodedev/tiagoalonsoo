// Parallax suave (só transform), troca de imagens dos pilares e rolo horizontal fixado
(() => {
  const par = $$('[data-parallax]');
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = innerHeight;
    par.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const p = (r.top + r.height / 2 - vh / 2) / vh; // -1..1
      el.style.transform = `translate3d(0,${(-p * 6).toFixed(2)}%,0)`;
    });
    pin();
  };
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };

  // Rolo horizontal fixado
  const reel = $('[data-reel]');
  const track = $('[data-reel-track]');
  let max = 0;
  const setup = () => {
    if (!reel || !track) return;
    const on = innerWidth >= 900 && !reduceMotion;
    reel.classList.toggle('is-pinned', on);
    track.style.transform = '';
    if (!on) { reel.style.removeProperty('--reel-h'); return; }
    max = Math.max(0, track.scrollWidth - innerWidth);
    reel.style.setProperty('--reel-h', `${innerHeight + max}px`);
  };
  const pin = () => {
    if (!reel || !reel.classList.contains('is-pinned')) return;
    const r = reel.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / (reel.offsetHeight - innerHeight || 1)));
    track.style.transform = `translate3d(${(-p * max).toFixed(1)}px,0,0)`;
  };

  // Pilares
  const pillars = $('[data-pillars]');
  if (pillars && 'IntersectionObserver' in window) {
    const imgs = $$('[data-pillar-img]', pillars);
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const i = e.target.dataset.pillar;
        imgs.forEach((im) => im.classList.toggle('is-on', im.dataset.pillarImg === i));
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    $$('[data-pillar]', pillars).forEach((p) => io.observe(p));
  }

  addEventListener('resize', () => { setup(); req(); });
  addEventListener('load', () => { setup(); req(); });
  if (!reduceMotion) addEventListener('scroll', req, { passive: true });
  setup(); update();
})();

// Formulário de contato: monta a mensagem e abre o WhatsApp
(() => {
  const f = $('[data-wa-form]');
  if (!f) return;
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(f);
    const t = `Olá, Tiago! Meu nome é ${d.get('nome')}. Tenho interesse em: ${d.get('tipo')}.` + (d.get('local') ? ` Local: ${d.get('local')}.` : '') + (d.get('msg') ? ` ${d.get('msg')}` : '');
    window.open(`https://wa.me/${f.dataset.waNumber}?text=${encodeURIComponent(t)}`, '_blank', 'noopener');
  });
})();
