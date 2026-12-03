// Cabeçalho: fica sólido ao rolar; menu móvel
(() => {
  const header = $('[data-header]');
  const burger = $('[data-burger]');
  const menu = $('[data-menu]');
  if (!header) return;
  const onScroll = () => header.classList.toggle('is-solid', scrollY > 24);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });
  if (!burger || !menu) return;
  const setOpen = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
    if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add('is-open')); }
    else { menu.classList.remove('is-open'); setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 220); }
  };
  burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  matchMedia('(min-width:980px)').addEventListener('change', (m) => { if (m.matches) setOpen(false); });
})();
