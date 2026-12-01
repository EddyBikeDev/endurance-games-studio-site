// Cycling Master page — screenshot carousel (arrows + dots). No dependencies.
(() => {
  const track = document.querySelector('.shots');
  if (!track) return;
  const wrap = track.closest('.shots-carousel');
  const prev = wrap.querySelector('.shots-nav.prev');
  const next = wrap.querySelector('.shots-nav.next');
  const dots = wrap.parentElement.querySelector('.shots-dots');
  const items = [...track.children];
  const label = dots.dataset.label || 'Go to';
  const gap = parseFloat(getComputedStyle(track).columnGap) || 16;
  const step = () => items[0].offsetWidth + gap;

  items.forEach((fig, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', label + ' ' + (fig.querySelector('figcaption')?.textContent || i + 1));
    b.addEventListener('click', () => track.scrollTo({ left: fig.offsetLeft - track.offsetLeft - 40 }));
    dots.appendChild(b);
  });

  prev.addEventListener('click', () => track.scrollBy({ left: -step() }));
  next.addEventListener('click', () => track.scrollBy({ left: step() }));

  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    prev.disabled = track.scrollLeft < 5;
    next.disabled = track.scrollLeft > max - 5;
    const idx = max <= 0 ? 0 : Math.round((track.scrollLeft / max) * (items.length - 1));
    [...dots.children].forEach((d, i) => d.classList.toggle('active', i === idx));
  };
  track.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
})();
