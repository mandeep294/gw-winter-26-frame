/**
 * footer — the frame.io site footer, template-slotted from the authored /footer document.
 * Contract: design/components/footer.json
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

const GLOBE = '<svg class="lang-trigger-globe" aria-hidden="true" focusable="false" '
  + 'xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" '
  + 'stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 16 16">'
  + '<circle cx="8" cy="8" r="6.25"/><path d="M1.75 8h12.5M8 1.75c-1.8 2.1-2.4 4-2.4 6.25s.6 '
  + '4.15 2.4 6.25M8 1.75c1.8 2.1 2.4 4 2.4 6.25s-.6 4.15-2.4 6.25"/></svg>';
const CHEVRON = '<svg class="lang-trigger-chevron" aria-hidden="true" focusable="false" '
  + 'xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M5 8c-.2 0-.4-.1-.5-.2'
  + 'L1 4.3C.7 4 .7 3.5 1 3.2s.8-.3 1.1 0l3 3 3-3c.3-.3.8-.3 1.1 0 .1.3.1.8-.2 1.1L5.5 7.8'
  + 'c-.1.1-.3.2-.5.2"/></svg>';

// ── Experience Workspace helpers (EW1–EW4) ──
function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  if (node) w.append(node);
  return w;
}
function stripInstrumentation(node) {
  if (node.querySelectorAll) {
    node.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
      n.removeAttribute('data-prose-index');
      n.removeAttribute('data-image-index');
    });
  }
  if (node.removeAttribute) node.removeAttribute('data-prose-index');
  return node;
}

function make(tag, className, attrs = {}) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
  return e;
}

const content = (section) => (section
  ? [...(section.querySelector('.default-content-wrapper') || section).children]
  : []);

function iconLabel(a) {
  const icon = a.querySelector('.icon');
  const cls = icon && [...icon.classList].find((c) => c.startsWith('icon-'));
  if (!cls) return '';
  const name = cls.substring(5);
  return name.charAt(0).toUpperCase() + name.slice(1);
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

function buildGroups(section) {
  const groups = make('div', 'site-footer-groups');
  let group = null;
  content(section).forEach((node) => {
    if (node.tagName === 'P') {
      group = make('div', 'footer-group');
      group.append(wrapNode(node, 'footer-group-label'));
      groups.append(group);
    } else if (/^(UL|OL)$/.test(node.tagName)) {
      if (!group) {
        group = make('div', 'footer-group');
        groups.append(group);
      }
      // the sales trigger is a button with a <span> label on the source
      node.querySelectorAll('a[href$="#talk-with-sales"]').forEach((a) => {
        const label = make('span');
        label.append(...a.childNodes);
        a.append(label);
      });
      group.append(wrapNode(node, 'footer-group-links'));
      group = null;
    }
  });
  return groups;
}

function buildLegal(section) {
  const legal = make('div', 'site-footer-legal');
  content(section).forEach((node) => {
    if (node.tagName === 'P') {
      node.querySelectorAll('a').forEach((a) => {
        const label = iconLabel(a);
        if (label) a.setAttribute('aria-label', label);
      });
      // the copyright line is its own text box on the source: wrap (never copy) its text
      [...node.childNodes]
        .filter((n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim())
        .forEach((n) => {
          const span = make('span', 'site-footer-copyright-text');
          n.before(span);
          span.append(n);
        });
      legal.append(wrapNode(node, 'site-footer-copyright'));
    } else if (/^(UL|OL)$/.test(node.tagName)) {
      legal.append(wrapNode(node, 'site-footer-links'));
    }
  });
  return legal;
}

/** Locale prefix of a path: `/de-de/x` → `/de-de`, `/x` → ''. */
function localeOf(pathname) {
  const m = pathname.match(/^\/([a-z]{2}-[a-z]{2})(\/|$)/);
  return m ? `/${m[1]}` : '';
}

function buildLanguage(section) {
  const lang = make('div', 'site-footer-lang');
  const nodes = content(section);
  const list = nodes.find((n) => /^(UL|OL)$/.test(n.tagName));
  const header = nodes.find((n) => n.tagName === 'P');
  if (!list) return lang;

  const current = window.location.pathname;
  const currentLocale = localeOf(current);
  const rest = current.slice(currentLocale.length) || '/';
  let active = null;
  list.querySelectorAll('a[href]').forEach((a) => {
    const url = new URL(a.getAttribute('href'), window.location.href);
    const locale = localeOf(url.pathname);
    const target = `${locale}${rest === '/' && locale ? '/' : rest}`;
    a.setAttribute('href', target);
    a.setAttribute('role', 'menuitem');
    a.prepend(make('span', 'lang-panel-dot', { 'aria-hidden': 'true' }));
    if (locale === currentLocale) {
      active = a;
      a.closest('li')?.classList.add('is-active');
      a.setAttribute('aria-current', 'page');
    }
  });

  const trigger = make('button', 'lang-trigger', {
    type: 'button',
    'aria-expanded': 'false',
    'aria-haspopup': 'true',
    'aria-controls': 'lang-panel',
  });
  trigger.innerHTML = GLOBE;
  if (active) {
    const names = [...active.childNodes]
      .filter((n) => !(n.classList && n.classList.contains('lang-panel-dot')))
      .map((n) => stripInstrumentation(n.cloneNode(true)));
    trigger.append(...names);
    const activeName = names.map((n) => n.textContent).join('').trim();
    trigger.setAttribute('aria-label', `Change language. Current: ${activeName}`);
  }
  trigger.insertAdjacentHTML('beforeend', CHEVRON);

  const panel = make('div', 'lang-panel', { id: 'lang-panel' });
  if (header) panel.append(wrapNode(header, 'lang-panel-header'));
  const grid = wrapNode(list, 'lang-panel-grid');
  list.setAttribute('role', 'menu');
  panel.append(grid);
  lang.append(trigger, panel);

  const setOpen = (on) => {
    lang.classList.toggle('is-open', on);
    trigger.setAttribute('aria-expanded', String(on));
  };
  trigger.addEventListener('click', () => setOpen(!lang.classList.contains('is-open')));
  document.addEventListener('click', (e) => {
    if (!lang.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lang.classList.contains('is-open')) {
      setOpen(false);
      trigger.focus();
    }
  });
  return lang;
}

function buildSocials(section) {
  const socials = make('div', 'site-footer-socials');
  content(section).forEach((node) => {
    node.querySelectorAll('a').forEach((a) => {
      const label = iconLabel(a);
      if (label) a.setAttribute('aria-label', label);
    });
    socials.append(node);
  });
  return socials;
}

/* Scroll-linked slide-in (source footer progress): from -100px to 0 while the last
   footer-height of the page scrolls in, at 768px and up. */
function wireProgress(block) {
  const host = block.closest('footer') || block;
  const wide = window.matchMedia('(width >= 768px)');
  let ticking = false;
  const update = () => {
    ticking = false;
    if (!wide.matches) {
      host.style.setProperty('--footer-progress', '0px');
      return;
    }
    const start = host.offsetTop - window.innerHeight;
    const h = host.offsetHeight || 1;
    const p = Math.min(1, Math.max(0, (window.scrollY - start) / h));
    host.style.setProperty('--footer-progress', `${-100 * (1 - p)}px`);
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);
  if (!fragment) return;
  const [brandSec, groupsSec, legalSec, langSec, socialSec] = [
    ...fragment.querySelectorAll(':scope > .section'),
  ];

  const primary = make('div', 'site-footer-primary fio-grid');
  const logo = make('div', 'site-footer-logo');
  content(brandSec).forEach((n) => logo.append(n));
  const logoLink = logo.querySelector('a');
  if (logoLink && !logoLink.textContent.trim()) {
    logoLink.setAttribute('aria-label', 'Frame.io logotype');
  }
  primary.append(logo, buildGroups(groupsSec));

  const secondary = make('div', 'site-footer-secondary fio-grid');
  secondary.append(buildLegal(legalSec), buildLanguage(langSec), buildSocials(socialSec));

  await inlineIcons(primary);
  await inlineIcons(secondary);
  block.replaceChildren(
    primary,
    secondary,
    make('div', 'site-footer-backdrop', { 'aria-hidden': 'true' }),
  );
  wireProgress(block);
}
