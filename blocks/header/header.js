/**
 * header — the frame.io site header, template-slotted from the authored /nav document.
 * Contract: design/components/header.json
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

const isDesktop = window.matchMedia('(width >= 900px)');

const CHEVRON = '<svg class="main-nav-chevron" xmlns="http://www.w3.org/2000/svg" '
  + 'viewBox="0 0 10 10" aria-hidden="true" focusable="false"><path d="M5 8c-.2 0-.4-.1-.5-.2'
  + 'L1 4.3C.7 4 .7 3.5 1 3.2s.8-.3 1.1 0l3 3 3-3c.3-.3.8-.3 1.1 0 .1.3.1.8-.2 1.1L5.5 7.8'
  + 'c-.1.1-.3.2-.5.2"/></svg>';
const BACK = '<svg class="mega-back-chevron" xmlns="http://www.w3.org/2000/svg" '
  + 'viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path fill="none" '
  + 'stroke="currentColor" stroke-width="1.5" stroke-linecap="round" '
  + 'stroke-linejoin="round" d="M8 2 4 6l4 4"/></svg>';
const CLOSE = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" '
  + 'aria-hidden="true" focusable="false"><path fill="#F5F5F8" fill-rule="evenodd" '
  + 'd="M9.28 8.22a.75.75 0 1 0-1.06 1.06l2.726 2.727-2.726 2.726a.75.75 0 0 0 1.06 1.06l2.727'
  + '-2.726 2.726 2.726a.75.75 0 0 0 1.06-1.06l-2.726-2.726 2.726-2.726a.75.75 0 1 0-1.06-1.061'
  + 'l-2.726 2.726z" clip-rule="evenodd"/></svg>';

// ── Experience Workspace helpers (EW1–EW4) ──
function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  if (node) w.append(node);
  return w;
}
function stripInstrumentation(el) {
  if (el.querySelectorAll) {
    el.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
      n.removeAttribute('data-prose-index');
      n.removeAttribute('data-image-index');
    });
  }
  if (el.removeAttribute) el.removeAttribute('data-prose-index');
  return el;
}
const text = (el) => (el ? el.textContent.trim() : '');

function make(tag, className, attrs = {}) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
  return e;
}

/** The label nodes of a list item: everything before its nested list (EW1: moved). */
function takeLabel(li) {
  const nodes = [];
  [...li.childNodes].forEach((n) => {
    if (n.nodeType === Node.ELEMENT_NODE && /^(UL|OL)$/.test(n.tagName)) return;
    if (n.nodeType === Node.TEXT_NODE && !n.textContent.trim()) return;
    nodes.push(n);
  });
  return nodes;
}

/** Move label nodes into a target: a delivered item wraps its label in <p> (#98),
 *  whose children move and the emptied <p> is dropped. */
function moveLabel(nodes, target) {
  nodes.forEach((n) => {
    if (n.nodeType === Node.ELEMENT_NODE && n.tagName === 'P') target.append(...n.childNodes);
    else target.append(n);
  });
}

function buildMega(li, nested, idx) {
  const labelNodes = takeLabel(li);
  // the source's trigger is a <button> carrying the label (the /nav fragment is not
  // instrumented by quick-edit, so EW7 does not apply to it)
  const item = make('button', 'main-nav-item', {
    type: 'button',
    'aria-expanded': 'false',
    'aria-controls': `mega-${idx}`,
  });
  const inner = make('span', 'main-nav-item-inner');
  moveLabel(labelNodes, inner);
  const name = text(inner);
  // the panel's title is a heading on the source: a plain one on desktop, and on phones a
  // back button inside the heading that returns to the drawer's first level
  const title = make('h2', 'mega-title');
  [...inner.childNodes].forEach((n) => title.append(stripInstrumentation(n.cloneNode(true))));
  const backHeading = make('h2', 'mega-back-heading');
  const back = make('button', 'mega-back', { type: 'button' });
  const backLabel = make('span', 'mega-back-label');
  [...inner.childNodes].forEach((n) => backLabel.append(stripInstrumentation(n.cloneNode(true))));
  back.innerHTML = BACK;
  back.append(backLabel);
  backHeading.append(back);
  inner.insertAdjacentHTML('beforeend', CHEVRON);
  item.append(inner);

  const mega = make('div', 'mega', { id: `mega-${idx}`, role: 'region', 'aria-label': name });
  const megaInner = make('div', 'mega-inner fio-grid');
  const cols = make('div', 'mega-cols');
  [...nested.children].forEach((colLi) => {
    const links = colLi.querySelector(':scope > ul, :scope > ol');
    const col = make('div', 'mega-col');
    const eyebrow = make('h3', 'mega-eyebrow');
    takeLabel(colLi).forEach((n) => eyebrow.append(n));
    col.append(eyebrow);
    if (links) col.append(wrapNode(links, 'mega-links'));
    cols.append(col);
  });
  megaInner.append(backHeading, title, cols);
  mega.append(megaInner);

  li.replaceChildren(item, mega);
  li.classList.add('main-nav-group');
  li.dataset.menu = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return li;
}

function decorateMenu(list) {
  [...list.children].forEach((li, i) => {
    const nested = li.querySelector(':scope > ul, :scope > ol');
    if (nested) {
      buildMega(li, nested, i);
      return;
    }
    const a = li.querySelector('a');
    if (a) {
      // plain item: the authored link is the nav item (moved out of its <p>)
      const inner = make('span', 'main-nav-item-inner');
      inner.append(...a.childNodes);
      a.append(inner);
      a.classList.add('main-nav-item');
      li.replaceChildren(a);
    }
    li.classList.add('main-nav-group');
  });
}

/** Inline the chrome's icons (the source draws them as inline SVG). */
async function inlineIcons(scope) {
  await Promise.all([...scope.querySelectorAll('span.icon')].map(async (span) => {
    const cls = [...span.classList].find((c) => c.startsWith('icon-'));
    if (!cls) return;
    try {
      const resp = await fetch(`${window.hlx.codeBasePath}/icons/${cls.substring(5)}.svg`);
      if (!resp.ok) return;
      const doc = new DOMParser().parseFromString(await resp.text(), 'image/svg+xml');
      const svg = doc.querySelector('svg');
      if (!svg) return;
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');
      span.replaceChildren(document.importNode(svg, true));
    } catch { /* keep the <img> */ }
  }));
}

function decorateTools(section) {
  const right = make('div', 'main-nav-right');
  const paras = [...section.querySelectorAll('p')];
  const plain = paras.filter((p) => {
    const a = p.querySelector('a');
    return a && !a.classList.contains('button') && !p.querySelector('strong, em, .icon')
      && !a.closest('strong, em');
  });
  const account = plain[plain.length - 1];
  paras.forEach((p) => {
    let role = 'nav-tool-link';
    if (p.querySelector('.icon')) role = 'nav-tool-icon';
    else if (p.querySelector('a.button, strong a, em a')) role = 'nav-tool-cta';
    else if (p === account) role = 'nav-tool-account';
    const a = p.querySelector('a');
    if (role === 'nav-tool-icon' && a && !a.getAttribute('aria-label')) {
      const icon = p.querySelector('.icon');
      const iconName = [...icon.classList].find((c) => c.startsWith('icon-'));
      const label = iconName ? iconName.substring(5) : 'link';
      a.setAttribute('aria-label', label.charAt(0).toUpperCase() + label.slice(1));
    }
    if (role === 'nav-tool-cta' && a) {
      // the source's button sets its label in a <span>
      const label = make('span');
      label.append(...a.childNodes);
      a.append(label);
    }
    right.append(wrapNode(p, `nav-tool ${role}`));
  });
  return { right, account };
}

function externalLinks(scope) {
  scope.querySelectorAll('a[href]').forEach((a) => {
    try {
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin && url.protocol.startsWith('http')) {
        a.target = '_blank';
        a.rel = 'noreferrer';
      }
    } catch { /* not a URL */ }
  });
}

async function resolveBanner(sections) {
  const meta = (getMetadata('banner') || '').trim();
  if (/^(none|off|no|false)$/i.test(meta)) return null;
  if (meta.startsWith('/')) {
    const frag = await loadFragment(new URL(meta, window.location).pathname);
    const first = frag && frag.querySelector(':scope > .section');
    return first || null;
  }
  return sections.length >= 4 ? sections[0] : null;
}

function wireMenus(header, nav, groups) {
  const setOpen = (g, on) => {
    g.classList.toggle('is-open', on);
    g.querySelector('.main-nav-item').setAttribute('aria-expanded', String(on));
  };
  const close = () => {
    groups.forEach((g) => setOpen(g, false));
    header.classList.remove('has-open-menu');
  };
  const open = (g) => {
    groups.forEach((o) => { if (o !== g) setOpen(o, false); });
    setOpen(g, true);
    header.classList.add('has-open-menu');
    const panel = g.querySelector('.mega');
    if (panel && isDesktop.matches) {
      header.style.setProperty('--subnav-height', `${panel.offsetTop + panel.offsetHeight}px`);
    }
  };
  // the source opens its menus on click (and Enter), not on hover; a second click closes
  groups.forEach((g) => {
    const item = g.querySelector('.main-nav-item');
    item.addEventListener('click', () => {
      if (g.classList.contains('is-open')) close();
      else open(g);
    });
    const back = g.querySelector('.mega-back');
    if (back) {
      back.addEventListener('click', () => {
        close();
        item.focus();
      });
    }
  });
  document.addEventListener('click', (e) => {
    if (isDesktop.matches && header.classList.contains('has-open-menu')
      && !nav.contains(e.target)) close();
  });
  return close;
}

function wireDrawer(header, toggle, closeMenus) {
  const setDrawer = (on) => {
    const banner = header.querySelector('.announcement');
    header.style.setProperty('--header-offset', `${banner ? banner.offsetHeight : 0}px`);
    if (!on) closeMenus();
    header.classList.toggle('is-drawer-open', on);
    toggle.setAttribute('aria-expanded', String(on));
    document.documentElement.style.overflow = on ? 'hidden' : '';
  };
  toggle.addEventListener('click', () => setDrawer(!header.classList.contains('is-drawer-open')));
  isDesktop.addEventListener('change', () => setDrawer(false));
  return setDrawer;
}

/* Scroll states (observed on the source): whole and in view at the top and while
   scrolling down, without the announcement bar while scrolling up past the top zone. */
function wireScroll(header) {
  let lastY = window.scrollY;
  let ticking = false;
  const update = () => {
    ticking = false;
    const y = window.scrollY;
    const banner = header.querySelector('.announcement');
    const bh = banner ? banner.offsetHeight : 0;
    let ty = 0;
    if (y > 250 && y < lastY) ty = -bh;
    const pinned = header.classList.contains('has-open-menu')
      || header.classList.contains('is-drawer-open');
    if (pinned) ty = 0;
    // no transform at rest: a transformed header would contain the fixed drawer and dim
    header.style.transform = ty ? `translateY(${ty}px)` : '';
    lastY = y;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);
  if (!fragment) return;
  const sections = [...fragment.querySelectorAll(':scope > .section')];
  const hasBannerSection = sections.length >= 4;
  const [brandSec, menuSec, toolsSec] = sections.slice(hasBannerSection ? 1 : 0);
  const bannerSec = await resolveBanner(sections);

  const wrapper = make('div', 'site-header-wrapper');

  if (bannerSec) {
    const banner = make('div', 'announcement');
    const body = make('div', 'announcement-text');
    const bannerContent = bannerSec.querySelector('.default-content-wrapper') || bannerSec;
    [...bannerContent.children].forEach((c) => body.append(c));
    externalLinks(body);
    // the source sets each link in an inline-block span (it wraps as one box on phones)
    body.querySelectorAll('a').forEach((a) => {
      const span = make('span', 'announcement-link');
      a.before(span);
      span.append(a);
    });
    const close = make('button', 'announcement-close', {
      type: 'button',
      'aria-label': 'Click to close',
    });
    close.innerHTML = CLOSE;
    close.addEventListener('click', () => banner.remove());
    banner.append(body, close);
    wrapper.append(banner);
  }

  block.setAttribute('aria-label', 'Primary Navigation');
  const nav = make('nav', 'main-nav');
  const navInner = make('div', 'main-nav-inner');
  nav.append(
    make('div', 'main-nav-backdrop', { 'aria-hidden': 'true' }),
    make('div', 'nav-dim', { 'aria-hidden': 'true' }),
    navInner,
  );

  const logo = make('div', 'main-nav-logo');
  if (brandSec) {
    const brandP = brandSec.querySelector('p') || brandSec.querySelector('a');
    if (brandP) logo.append(brandP);
    const a = logo.querySelector('a');
    if (a && !text(a)) a.title = 'Frame.io Logo';
  }

  const drawer = make('div', 'nav-drawer', { id: 'nav-drawer' });
  // the drawer's first level: the menu list and the tools, one column from the menu to the fold
  const drawerInner = make('div', 'nav-drawer-inner');
  drawer.append(drawerInner);
  const menu = make('div', 'main-nav-menu');
  const list = menuSec && menuSec.querySelector('ul, ol');
  if (list) {
    decorateMenu(list);
    menu.append(list);
  }
  drawerInner.append(menu);

  let account = null;
  if (toolsSec) {
    const tools = decorateTools(toolsSec);
    drawerInner.append(tools.right);
    account = tools.account;
  }

  const mobileRight = make('div', 'nav-mobile-right');
  if (account) {
    const a = account.querySelector('a');
    if (a) {
      const clone = stripInstrumentation(a.cloneNode(true));
      clone.className = 'text-link';
      clone.removeAttribute('title');
      mobileRight.append(clone);
    }
  }
  const toggle = make('button', 'nav-toggle', {
    type: 'button',
    'aria-label': 'Toggle mobile navigation',
    'aria-expanded': 'false',
    'aria-controls': 'nav-drawer',
  });
  toggle.innerHTML = '<span class="nav-toggle-line"></span><span class="nav-toggle-line"></span>';
  mobileRight.append(toggle);

  const navMobile = make('div', 'nav-mobile', {
    role: 'group',
    'aria-label': 'Mobile navigation bar',
  });
  navMobile.append(mobileRight);
  navInner.append(logo, navMobile, drawer);
  await inlineIcons(navInner);
  wrapper.append(nav);
  block.replaceChildren(wrapper);

  const groups = [...block.querySelectorAll('.main-nav-group')]
    .filter((g) => g.querySelector('.mega'));
  const closeMenus = wireMenus(block, nav, groups);
  const setDrawer = wireDrawer(block, toggle, closeMenus);
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const openGroup = groups.find((g) => g.classList.contains('is-open'));
    // Escape closes the innermost open level: a menu (panel or phone sub-panel), then the drawer
    if (openGroup) {
      closeMenus();
      openGroup.querySelector('.main-nav-item').focus();
    } else if (block.classList.contains('is-drawer-open')) {
      setDrawer(false);
      toggle.focus();
    }
  });
  wireScroll(block);
}
