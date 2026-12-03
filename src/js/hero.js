// Vídeo do hero: só toca quando faz sentido (sem economia de dados, sem reduced-motion, tela >= 700px)
(() => {
  const v = $('[data-hero-video]');
  if (!v) return;
  const conn = navigator.connection || {};
  const skip = reduceMotion || conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '') || innerWidth < 700;
  if (skip) return;
  const start = () => {
    v.preload = 'auto';
    v.play().then(() => v.classList.add('is-playing')).catch(() => {});
  };
  v.addEventListener('error', () => v.classList.remove('is-playing'), { once: true });
  if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true });
  new IntersectionObserver(([e]) => { e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }).observe(v);
})();
