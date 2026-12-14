/* Frame.io replica — pricing page behaviour.
   Initial-state computation only (recreation-procedure.md § Authoring order):
   - the mobile plan slider's list height follows the active slide (source PricingTable_sliderContainer);
   - the compare-plans header is stuck under the viewport top while the table scrolls (source PricingTable_isStuck). */
(() => {
  const table = document.querySelector('.ptable');
  if (!table) return;
  /* category accordions (source AccordionItem_content): the open panel carries its measured integer
     height inline, as the source's does — row positions round the same way on both sides */
  const cats = [...table.querySelectorAll('.ptable__cat')];
  const fitCats = () => cats.forEach((c) => {
    const f = c.querySelector('.ptable__features');
    if (c.classList.contains('is-open')) { f.style.height = 'auto'; f.style.height = `${f.scrollHeight}px`; }
  });
  cats.forEach((c) => {
    const btn = c.querySelector('.ptable__cat-title');
    const f = c.querySelector('.ptable__features');
    btn.addEventListener('click', () => {
      const open = !c.classList.contains('is-open');
      if (!open) { f.style.height = `${f.scrollHeight}px`; f.offsetHeight; }
      c.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      f.style.height = open ? `${f.scrollHeight}px` : '0px';
      fitSlides();
    });
  });
  fitCats();
  window.addEventListener('resize', fitCats);
  const slides = table.querySelector('.ptable__slides');
  function fitSlides() {
    const active = slides && slides.querySelector('.ptable__slide.is-active');
    if (!active || getComputedStyle(slides).display === 'none') { if (slides) slides.style.height = ''; return; }
    slides.style.height = `${active.offsetHeight}px`;
  }
  fitSlides();
  window.addEventListener('resize', fitSlides);

  const header = table.querySelector('.ptable__header');
  const container = table.querySelector('.ptable__container');
  const siteWrap = document.querySelector('.site-header__wrapper');
  const stickyCta = document.querySelector('.ptable__sticky-cta');
  const onScroll = () => {
    const r = container.getBoundingClientRect();
    /* the source keeps isStuck once the table has passed the viewport top (its sticky box stays bounded by the table) */
    const stuck = r.top < 0;
    header.classList.toggle('is-stuck', stuck);
    /* source PricingTable_isDesktopNavigationShowing: the stuck header steps below the site header when it shows */
    const navBottom = siteWrap ? Math.max(0, siteWrap.getBoundingClientRect().bottom) : 0;
    const showing = stuck && navBottom > 0;
    header.classList.toggle('is-nav-showing', showing);
    header.style.transform = showing ? `translateY(${navBottom}px)` : '';
    /* source PricingTable_stickyCtaContainer.PricingTable_sticky: the plan CTA bar slides up while the table is stuck */
    if (stickyCta) stickyCta.classList.toggle('is-sticky', stuck && r.bottom > 0);
  };
  window.addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
  onScroll();

  /* mobile plan switcher (source headerSlider + selectedPlan): the chosen plan centres, its slide and CTA show */
  const setPlan = (i) => {
    table.style.setProperty('--plan', i);
    if (stickyCta) stickyCta.style.setProperty('--plan', i);
    table.querySelectorAll('.ptable__switch-btn').forEach((b) => b.classList.toggle('is-selected', +b.dataset.plan === i));
    table.querySelectorAll('.ptable__slide').forEach((sl) => sl.classList.toggle('is-active', +sl.dataset.plan === i));
    fitSlides();
  };
  table.querySelectorAll('.ptable__switch-btn').forEach((b) => b.addEventListener('click', () => setPlan(+b.dataset.plan)));
})();

/* Plan toggle (source RadioButtons_isActive) and image load fade (source Image_animated, .4s). */
(() => {
  document.querySelectorAll('.plan-toggle__item').forEach((li, _, all) => li.querySelector('button').addEventListener('click', () => {
    all.forEach((o) => o.classList.toggle('is-active', o === li));
  }));
  const img = document.querySelector('.qpothole__bg img');
  if (img) {
    img.classList.add('img-fade');
    const done = () => img.classList.add('is-loaded');
    if (img.complete && img.naturalWidth) done(); else img.addEventListener('load', done, { once: true });
  }
})();

/* Scroll-linked parallax observed on the source (inline transforms written by its scroll timeline):
   - pricing background (BackgroundImage_container): yPercent -10 → +10 while the page scrolls to the
     compare section's top, from 768px;
   - quote pothole media (Pothole_background, --pothole-progress): the 114% image rises into place as the
     module crosses the viewport — translateY(H·.28·(progress − 1)), H = 85vw / aspect + both overlaps. */
(() => {
  const bg = document.querySelector('.pr-bg');
  const next = document.querySelector('.pr-s1');
  const pot = document.querySelector('.qpothole');
  const img = pot && pot.querySelector('.qpothole__bg img');
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const shadow = document.querySelector('.pr-section-shadow');
  const coverInner = next && next.querySelector(':scope > .page-section__inner');
  const update = () => {
    const y = window.scrollY;
    /* the covering section's standalone shadow moves with the section (source PageSection_shadowWrapper isCoveringSection) */
    if (shadow && coverInner) shadow.style.transform = `${coverInner.style.transform || ''} translateY(-2px)`;
    const vw = window.innerWidth;
    if (bg && next) {
      if (vw >= 768) {
        const p = clamp(y / next.offsetTop);
        bg.style.transform = `translateY(${-10 + 20 * p}%)`;
      } else bg.style.transform = '';
    }
    if (img) {
      const r = pot.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp((vh - r.top) / (vh + r.height));
      const ratio = vw >= 1240 ? 1.8 : vw >= 768 ? 1.6 : 0.56;
      const h = (0.85 * vw) / ratio + 40;
      img.style.transform = `translateY(${h * 0.28 * (p - 1)}px)`;
    }
  };
  window.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  window.addEventListener('resize', update);
  update();
})();
