/* Frame.io replica — index page behaviour: carousel with touts (desktop).
   Observed on the source: a description button or an arrow click activates that slide
   (CarouselWithToutsDesktop_active on the description, the track slides, the arrow at
   either end is disabled). No autoplay was observed. */
(() => {
  document.querySelectorAll('[data-carousel]').forEach((root) => {
    const track = root.querySelector('.carousel__track');
    const descs = [...root.querySelectorAll('.carousel__desc')];
    const prev = root.querySelector('.carousel__arrow--prev');
    const next = root.querySelector('.carousel__arrow--next');
    if (!track || !descs.length) return;
    let index = 0;
    const go = (i) => {
      index = Math.max(0, Math.min(descs.length - 1, i));
      track.style.transform = `translateX(${-100 * index}%)`;
      descs.forEach((d, k) => d.classList.toggle('is-active', k === index));
      prev?.classList.toggle('is-disabled', index === 0);
      next?.classList.toggle('is-disabled', index === descs.length - 1);
    };
    descs.forEach((d, k) => d.addEventListener('click', () => go(k)));
    prev?.addEventListener('click', () => go(index - 1));
    next?.addEventListener('click', () => go(index + 1));
  });
})();

/* Hero transition (source HeroTransitionV4, observed scale 1.3 at rest → 1 once scrolled into
   view): --hero-progress runs 0 → 1 while the module travels from the viewport bottom to off
   the top; the CSS maps 0.1–0.3 (0.1–0.5 from 768) onto scale 1.3 → 1. */
(() => {
  const mod = document.querySelector('[data-hero-transition]');
  const inner = mod && mod.querySelector('.hero-transition__inner');
  if (!inner) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    const r = mod.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
    inner.style.setProperty('--hero-progress', p.toFixed(4));
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();

/* Multi-image side-by-sides (source MultiImageMediaContainer, observed transform transitions
   while scrolling): --mm-progress runs 0 → 1 as the item travels from the viewport bottom to
   off the top; the CSS maps it to translateY(+12% → -12%) on both media layers (≥768). */
(() => {
  const items = [...document.querySelectorAll('.msbs')];
  if (!items.length) return;
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    items.forEach((el) => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      el.style.setProperty('--mm-progress', p.toFixed(4));
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
})();

/* Image load fade (observed on the source: Image_animated images start at opacity 0 and
   transition opacity over .4s once loaded). */
(() => {
  const sel = '.mosaic img, .bento__fg img, .glass__content > picture > img, .pothole__media img';
  document.querySelectorAll(sel).forEach((img) => {
    img.classList.add('img-fade');
    const done = () => img.classList.add('is-loaded');
    if (img.complete && img.naturalWidth) done();
    else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true }); }
  });
})();
