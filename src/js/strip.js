// Faixa horizontal: arrastar com o mouse (toque e trackpad já rolam nativamente)
(() => {
  const strip = $('[data-strip]');
  if (!strip) return;
  let down = false, startX = 0, startLeft = 0, moved = false;
  strip.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    down = true; moved = false; startX = e.clientX; startLeft = strip.scrollLeft;
  });
  addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5) { moved = true; strip.classList.add('is-dragging'); }
    if (moved) strip.scrollLeft = startLeft - dx;
  });
  addEventListener('pointerup', () => { down = false; setTimeout(() => strip.classList.remove('is-dragging'), 0); });
  strip.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
})();
