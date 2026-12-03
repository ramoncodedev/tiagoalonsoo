// Filtro do mosaico de projetos
(() => {
  const grid = $('[data-mosaic]');
  if (!grid) return;
  const chips = $$('[data-filter]');
  chips.forEach((c) => c.addEventListener('click', () => {
    const f = c.dataset.filter;
    chips.forEach((x) => x.setAttribute('aria-pressed', String(x === c)));
    $$('[data-cat]', grid).forEach((li) => { li.hidden = f !== 'todos' && li.dataset.cat !== f; });
  }));
})();
