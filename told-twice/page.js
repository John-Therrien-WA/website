// Told Twice: opens the panels, and lets a light pass over the brass and the arcs.
{
  for (const b of document.querySelectorAll('[data-opens]'))
    b.addEventListener('click', () => document.getElementById(b.dataset.opens).showModal());
  for (const d of document.querySelectorAll('dialog')) {
    d.querySelector('.close').addEventListener('click', () => d.close());
    d.addEventListener('click', e => {            // a press beside the panel closes it
      const r = d.getBoundingClientRect();
      if (e.target === d && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) d.close();
    });
  }

  // The light's place on the floor, in the picture's units (page.css reads --lx and --ly). It follows the pointer, or the
  // scrolling on a phone, slowly; with nothing to follow it stands still. With reduced motion it never moves.
  const stage = document.querySelector('.stage'), still = matchMedia('(prefers-reduced-motion: reduce)');
  const wide = matchMedia('(min-width: 1160px)');
  const unit = () => stage.getBoundingClientRect().width / (wide.matches ? 1600 : 710);
  let at = null, to = null, frame = 0;
  const step = () => {
    at.x += (to.x - at.x) * .05; at.y += (to.y - at.y) * .05;
    stage.style.setProperty('--lx', at.x.toFixed(1)); stage.style.setProperty('--ly', at.y.toFixed(1));
    frame = Math.hypot(to.x - at.x, to.y - at.y) > .5 ? requestAnimationFrame(step) : 0;
  };
  const go = (x, y) => {
    if (still.matches) return;
    to = { x, y }; at ??= { x: 300, y: wide.matches ? 700 : 300 };
    frame ||= requestAnimationFrame(step);
  };
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = stage.getBoundingClientRect(), u = unit(); go((e.clientX - r.left) / u, (e.clientY - r.top) / u);
  }, { passive: true });
  addEventListener('scroll', () => {
    const r = stage.getBoundingClientRect(), u = unit(), y = (innerHeight * .45 - r.top) / u;
    go(wide.matches ? 300 + scrollY / u * 3 : 230 + (y * .6) % 260, y);
  }, { passive: true });
}
