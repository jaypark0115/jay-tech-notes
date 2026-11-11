// Homepage-only recent posts. The list also scrolls without JavaScript.
(() => {
  const track = document.querySelector('#latest-post-track');
  const controls = document.querySelector('.latest-post-controls');
  if (!track || !controls) return;

  const cards = [...track.querySelectorAll('.latest-post-card')];
  const previous = controls.querySelector('[data-latest-direction="-1"]');
  const next = controls.querySelector('[data-latest-direction="1"]');
  const position = controls.querySelector('.latest-post-position');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function updateControls() {
    const viewport = track.getBoundingClientRect();
    const visible = cards.map((card, index) => {
      const rect = card.getBoundingClientRect();
      const overlap = Math.min(rect.right, viewport.right) - Math.max(rect.left, viewport.left);
      return overlap > rect.width / 2 ? index + 1 : null;
    }).filter(Boolean);
    previous.disabled = track.scrollLeft < 2;
    next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
    const range = visible.length > 1 ? `${visible[0]}–${visible.at(-1)}` : `${visible[0] || 1}`;
    const label = `${range} / ${cards.length}`;
    if (position.textContent !== label) position.textContent = label;
  }

  function move(direction) {
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({ left: direction * (track.clientWidth + gap), behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  }

  controls.hidden = false;
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('keydown', (event) => {
    if (event.target !== track || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  });
  track.addEventListener('scroll', updateControls, { passive: true });
  new ResizeObserver(updateControls).observe(track);
  updateControls();
})();
