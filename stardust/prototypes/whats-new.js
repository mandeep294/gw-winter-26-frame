/* Frame.io replica — whats-new page behaviour.
   Card grid "Show More" (source CardGridEditorial trigger: hidden cards carry
   CardGridEditorial_invisible until the trigger expands the grid) and the two-up
   customer-stories carousel (source Carousel_twoUp: arrows step one slide, the end
   arrow is disabled, the two visible slides are active; dots on mobile). */
(() => {
  document.querySelectorAll('[data-card-grid]').forEach((grid) => {
    const btn = grid.querySelector('.card-grid__more');
    if (!btn) return;
    const label = btn.querySelector('.card-grid__more-label');
    btn.addEventListener('click', () => {
      const on = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(on));
      grid.classList.toggle('is-expanded', on);
      if (label) label.textContent = on ? 'Show Less' : 'Show More';
    });
  });

  document.querySelectorAll('[data-cs-carousel]').forEach((root) => {
    const track = root.querySelector('.cs-carousel__track');
    const slides = [...root.querySelectorAll('.cs-slide')];
    const dots = [...root.querySelectorAll('.cs-dots__item')];
    const prev = root.querySelector('.cs-arrow--prev');
    const next = root.querySelector('.cs-arrow--next');
    if (!track || !slides.length) return;
    const desktop = () => window.matchMedia('(min-width: 768px)').matches;
    let index = 0;
    const go = (i) => {
      const perView = desktop() ? 2 : 1;
      index = Math.max(0, Math.min(slides.length - perView, i));
      const step = slides[1] ? slides[1].offsetLeft - slides[0].offsetLeft : slides[0].offsetWidth;
      track.style.transform = `translateX(${-step * index}px)`;
      slides.forEach((s, k) => {
        s.classList.toggle('is-active', k >= index && k < index + 2);
        s.classList.toggle('is-active-m', k === index);
      });
      dots.forEach((d, k) => d.classList.toggle('is-active', k === index));
      prev?.classList.toggle('is-disabled', index === 0);
      next?.classList.toggle('is-disabled', index >= slides.length - perView);
    };
    prev?.addEventListener('click', () => go(index - 1));
    next?.addEventListener('click', () => go(index + 1));
    dots.forEach((d, k) => d.querySelector('button')?.addEventListener('click', () => go(k)));
    /* each slide is a role=button on the source: activating one brings it into view */
    slides.forEach((s, k) => {
      s.addEventListener('click', (e) => { if (!e.target.closest('a')) go(k); });
      s.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(k); } });
    });
    window.addEventListener('resize', () => go(index));
  });
})();

/* Hero scroll dim (observed on the source: decorations_overlay opacity 0 at the top, .5 / .8 / .9
   at 1/3, 2/3 and all of the hero height scrolled — 0.9 * (1 - (1 - p)^2), p = scrollY / hero height). */
(() => {
  const hero = document.querySelector('.hero');
  const dim = hero && hero.querySelector('.hero__scroll-dim');
  if (!dim) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    const p = Math.min(1, Math.max(0, window.scrollY / (hero.offsetHeight || 1)));
    dim.style.opacity = (0.9 * (1 - (1 - p) * (1 - p))).toFixed(3);
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();

/* Image load fade (observed on the source: Image_animated card and slide images start at opacity 0
   and transition opacity once loaded — .5s/.6s on the card grid, .4s on the slides). */
(() => {
  document.querySelectorAll('.card-ed__image img, .cs-slide__media img').forEach((img) => {
    img.classList.add('img-fade');
    const done = () => img.classList.add('is-loaded');
    if (img.complete && img.naturalWidth) done();
    else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true }); }
  });
})();
