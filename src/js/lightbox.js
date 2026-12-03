// Galeria em tela cheia (<dialog>)
(() => {
  const dlg = $('[data-lightbox]');
  if (!dlg || typeof dlg.showModal !== 'function') return;
  const img = $('[data-lb-img]', dlg);
  const cap = $('[data-lb-cap]', dlg);
  let items = [], idx = 0;
  const show = (i) => {
    idx = (i + items.length) % items.length;
    const b = items[idx];
    const src = b.dataset.lbSrc;
    const thumb = b.querySelector('img');
    img.src = `/img/${src}-1600.webp`;
    img.alt = thumb ? thumb.alt : '';
    cap.textContent = thumb ? thumb.alt : '';
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lb]');
    if (!b) return;
    const group = b.dataset.lbGroup;
    items = $$(`[data-lb][data-lb-group="${group}"]`).filter((x) => !x.closest('[hidden]'));
    show(items.indexOf(b));
    dlg.showModal();
  });
  $('[data-lb-close]', dlg).addEventListener('click', () => dlg.close());
  $('[data-lb-prev]', dlg).addEventListener('click', () => show(idx - 1));
  $('[data-lb-next]', dlg).addEventListener('click', () => show(idx + 1));
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
  // gesto de deslizar no celular
  let x0 = null;
  dlg.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
    x0 = null;
  });
})();
