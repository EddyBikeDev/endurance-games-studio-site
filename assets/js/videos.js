// Cycling Master page — YouTube videos, click to load (no request to YouTube before a click). No dependencies.
(() => {
  document.querySelectorAll('.yt[data-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0';
      f.title = btn.querySelector('.yt-title')?.textContent || 'YouTube video';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      f.loading = 'lazy';
      btn.replaceWith(f);
    });
  });
  // Hero loop: plays only when visible and when the user has not asked for reduced motion.
  const v = document.querySelector('.phone video');
  if (v) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { v.removeAttribute('autoplay'); v.pause(); }
    else new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? v.play().catch(() => {}) : v.pause())).observe(v);
  }
})();
