/* Frame.io replica — shared behaviour (header menus, mobile drawer, FAQ accordion).
   No framework; progressive enhancement only. */
(() => {
  const header = document.querySelector('.site-header');
  if (header) {
    const groups = [...header.querySelectorAll('.main-nav__group[data-menu]')];
    const close = () => {
      groups.forEach((g) => { g.classList.remove('is-open'); g.querySelector('.main-nav__item').setAttribute('aria-expanded', 'false'); });
      header.classList.remove('has-open-menu');
    };
    const open = (g) => {
      groups.forEach((o) => { if (o !== g) { o.classList.remove('is-open'); o.querySelector('.main-nav__item').setAttribute('aria-expanded', 'false'); } });
      g.classList.add('is-open');
      g.querySelector('.main-nav__item').setAttribute('aria-expanded', 'true');
      header.classList.add('has-open-menu');
      const panel = g.querySelector('.mega');
      if (panel) header.style.setProperty('--subnav-height', `${panel.offsetTop + panel.offsetHeight}px`);
    };
    groups.forEach((g) => {
      const btn = g.querySelector('.main-nav__item');
      g.addEventListener('mouseenter', () => { if (matchMedia('(hover: hover)').matches) open(g); });
      btn.addEventListener('click', () => (g.classList.contains('is-open') ? close() : open(g)));
    });
    header.querySelector('.main-nav').addEventListener('mouseleave', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); header.classList.remove('is-drawer-open'); } });

    const toggle = header.querySelector('.nav-toggle');
    if (toggle) {
      toggle.addEventListener('click', () => {
        const on = header.classList.toggle('is-drawer-open');
        toggle.setAttribute('aria-expanded', String(on));
        document.documentElement.style.overflow = on ? 'hidden' : '';
      });
      header.querySelectorAll('.nav-drawer .nav-group > .main-nav__item').forEach((b) => b.addEventListener('click', () => {
        const on = b.parentElement.classList.toggle('is-open');
        b.setAttribute('aria-expanded', String(on));
      }));
    }
    const banner = header.querySelector('.announcement');
    header.querySelector('.announcement__close')?.addEventListener('click', () => banner.remove());
  }

  const lang = document.querySelector('.site-footer__lang');
  if (lang) {
    const trig = lang.querySelector('.lang-trigger');
    trig.addEventListener('click', () => {
      const on = lang.classList.toggle('is-open');
      trig.setAttribute('aria-expanded', String(on));
    });
    document.addEventListener('click', (e) => { if (!lang.contains(e.target)) { lang.classList.remove('is-open'); trig.setAttribute('aria-expanded', 'false'); } });
  }

  /* Scroll-linked section parallax (source PageSection reveal/cover + footer progress).
     Lifted by observation of the source runtime: a revealed section rises from
     -startY to 0 and a covering one settles from +startY to 0 while its top travels
     from the viewport bottom to the viewport top (eased, power2); the footer slides
     from -100px to 0 while the last footer-height of the page scrolls in. */
  const revealed = [...document.querySelectorAll('.page-section--revealed, .page-section--covering')];
  const footer = document.querySelector('.site-footer');
  const rootPx = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 10;
  const toPx = (v) => (String(v).trim().endsWith('rem') ? parseFloat(v) * rootPx() : parseFloat(v)) || 0;
  const startY = () => toPx(getComputedStyle(document.documentElement).getPropertyValue('--parallax-start-y'));
  let ticking = false;
  const update = () => {
    ticking = false;
    updateImgs();
    updateHeader();
    const vh = window.innerHeight;
    const s = startY();
    revealed.forEach((sec) => {
      const inner = sec.querySelector(':scope > .page-section__inner');
      if (!inner) return;
      const isRevealed = sec.classList.contains('page-section--revealed');
      const top = sec.getBoundingClientRect().top + (isRevealed ? 20 : 0);
      const p = Math.min(1, Math.max(0, (vh - top) / vh));
      const off = s * (1 - p) * (1 - p);
      inner.style.transform = `translateY(${isRevealed ? -off : off}px)`;
    });
    if (footer) {
      if (window.matchMedia('(min-width: 768px)').matches) {
        const start = footer.offsetTop - vh;
        const p = Math.min(1, Math.max(0, (window.scrollY - start) / footer.offsetHeight));
        footer.style.setProperty('--footer-progress', `${-100 * (1 - p)}px`);
      } else {
        footer.style.setProperty('--footer-progress', '0px');
      }
    }
  };
  /* Image parallax inside clipped media frames (source SingleImageMediaContainer_hasParallax,
     SpeedBump_background): the image (frame height + 8rem, + 4rem on mobile) drifts up by that
     extra height while its trigger travels from the viewport bottom to off the top. */
  const parallaxImgs = [...document.querySelectorAll('[data-parallax-img]')];
  const updateImgs = () => {
    const vh = window.innerHeight;
    const desktop = window.matchMedia('(min-width: 768px)').matches;
    parallaxImgs.forEach((img) => {
      const mode = img.dataset.parallaxImg;
      if (mode === 'desktop' && !desktop) { img.style.transform = ''; return; }
      const trigger = img.closest('[data-parallax-trigger]') || img.parentElement;
      const r = trigger.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      img.style.transform = `translateY(${-(desktop ? 8 : 4) * rootPx() * p}px)`;
    });
  };
  /* Header scroll states (observed on the source): hidden while scrolling down past the
     top zone, back without the announcement bar while scrolling up, whole at the top. */
  const siteHeader = document.querySelector('.site-header');
  let lastY = window.scrollY;
  const updateHeader = () => {
    if (!siteHeader) return;
    const y = window.scrollY;
    const banner = siteHeader.querySelector('.announcement');
    const bh = banner ? banner.offsetHeight : 0;
    let ty = 0;
    if (y > 250) ty = y > lastY ? -siteHeader.querySelector('.site-header__wrapper').offsetHeight : -bh;
    if (siteHeader.classList.contains('has-open-menu') || siteHeader.classList.contains('is-drawer-open')) ty = 0;
    siteHeader.style.transform = `translateY(${ty}px)`;
    lastY = y;
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();

  document.querySelectorAll('.accordion-item').forEach((item) => {
    const btn = item.querySelector('.accordion-item__header');
    const panel = item.querySelector('.accordion-item__panel');
    btn.addEventListener('click', () => {
      const on = !item.classList.contains('is-open');
      item.classList.toggle('is-open', on);
      btn.setAttribute('aria-expanded', String(on));
      panel.style.height = on ? `${panel.scrollHeight}px` : '0px';
    });
  });
})();
