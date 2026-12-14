/**
 * Pricing overview (source PricingOverview_*) — reconstructive: one row per plan; each row
 * is built as a nested pricing-card block (see blocks/pricing-card for its cells). Plans sit
 * side by side at 1240px+, two per line from 768px, stacked on phones.
 *
 * Section head: the default content (eyebrow paragraph, heading, CTA paragraphs) authored
 * right before the block becomes its centred lockup (EW8); a plain CTA link is the ghost
 * button with the arrow.
 *
 * Variant `full` (source pricing page, PricingCard data-variant="full"): the default content
 * before the block (the h1) is the left-aligned page title; a row holding only an image is
 * the section background (anchored bottom, drifts with the scroll from 768px); a row holding
 * only a list is the billing toggle (an item's emphasis is its badge); the other rows are
 * `full` pricing cards.
 */

const ARROW_SVG = '<svg class="text-link-arrow" aria-hidden="true" focusable="false" fill="none"'
  + ' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32.2 54.4"><path d="M30.8,23.6c2,2,2,5.1,0,'
  + '7.1L8.6,52.9c-1.9,2-5.1,2-7.1,0c-2-1.9-2-5.1,0-7.1c0,0,0,0,0,0l18.7-18.7L1.5,8.5 c-1.9-2-1.8-'
  + '5.2,0.1-7.1c1.9-1.9,5-1.9,6.9,0C8.6,1.4,30.8,23.6,30.8,23.6z"></path></svg>';

function div(className) {
  const el = document.createElement('div');
  if (className) el.className = className;
  return el;
}

const isHeading = (el) => /^H[1-6]$/.test(el.tagName);

function isCtaParagraph(el) {
  if (el.tagName !== 'P') return false;
  const links = el.querySelectorAll('a');
  return links.length === 1 && el.textContent.trim() === links[0].textContent.trim();
}

/** A plain CTA link becomes the ghost button with the animated arrow. */
function decorateCta(p) {
  const link = p.querySelector('a');
  p.classList.add('button-wrapper');
  if (!link.classList.contains('button')) link.classList.add('button', 'ghost');
  if (link.querySelector('.arrow')) return;
  link.classList.add('has-arrow');
  const arrow = document.createElement('span');
  arrow.className = 'arrow';
  arrow.setAttribute('aria-hidden', 'true');
  arrow.innerHTML = `<span class="arrow-tail"></span>${ARROW_SVG}`;
  link.append(arrow);
}

function reabsorbHead(block, width) {
  const wrapper = block.parentElement;
  const prev = wrapper && wrapper.previousElementSibling;
  if (!prev || !prev.classList.contains('default-content-wrapper')) return null;
  const head = div('standalone-text');
  if (!prev.previousElementSibling) head.classList.add('rt');
  const grid = div('fio-grid');
  const lockup = div(`lockup lockup-${width}`);
  let eyebrow;
  let title;
  let body;
  let buttons;
  [...prev.children].forEach((el) => {
    if (isHeading(el) && !title) {
      title = div('lockup-title t-title2');
      if (el.querySelector('em')) title.classList.add('lockup-title-split');
      title.append(el);
    } else if (isCtaParagraph(el)) {
      if (!buttons) buttons = div('lockup-buttons');
      decorateCta(el);
      buttons.append(el);
    } else if (!title) {
      if (!eyebrow) eyebrow = div('lockup-eyebrow t-eyebrow');
      eyebrow.append(el);
    } else {
      if (!body) body = div('lockup-body');
      body.append(el);
    }
  });
  lockup.append(...[eyebrow, title, body, buttons].filter(Boolean));
  grid.append(lockup);
  head.append(grid);
  prev.remove();
  return head;
}

/** Each card is a nested pricing-card block, loaded with its own code and styles. */
async function loadCards(cards) {
  let aem;
  try {
    aem = await import('../../scripts/aem.js');
  } catch (e) {
    return; // no page runtime (isolated block harness): the cards stay as authored
  }
  cards.forEach((card) => aem.decorateBlock(card));
  await Promise.all(cards.map((card) => aem.loadBlock(card)));
}

function pageTitle(block) {
  const wrapper = block.parentElement;
  const prev = wrapper && wrapper.previousElementSibling;
  if (!prev || !prev.classList.contains('default-content-wrapper')) return null;
  const content = div('pricing-overview-content');
  [...prev.children].forEach((el) => {
    if (isHeading(el)) el.classList.add('pricing-overview-title', 't-title1');
    content.append(el);
  });
  prev.remove();
  return content;
}

const onlyImage = (row) => row.querySelector('picture, img') && !row.textContent.trim();

function onlyList(row) {
  const els = [...row.querySelectorAll(':scope > div > *')];
  return els.length === 1 && /^(UL|OL)$/.test(els[0].tagName);
}

function span(className) {
  const el = document.createElement('span');
  el.className = className;
  return el;
}

/** Billing toggle (source RadioButtons_*): one radio-like button per list item. */
function buildToggle(list) {
  const toggle = div('plan-toggle');
  const items = list;
  items.classList.add('plan-toggle-items');
  [...list.children].forEach((item, i) => {
    item.classList.add('plan-toggle-item');
    if (i === 0) item.classList.add('is-active');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'plan-toggle-btn';
    btn.setAttribute('aria-pressed', String(i === 0));
    const title = span('plan-toggle-title t-button');
    const badge = item.querySelector('em, strong');
    if (badge) {
      badge.classList.add('plan-toggle-badge', 't-button');
      badge.remove();
    }
    title.append(...item.childNodes);
    title.normalize();
    if (title.lastChild && title.lastChild.nodeType === Node.TEXT_NODE) {
      title.lastChild.textContent = title.lastChild.textContent.trimEnd();
    }
    btn.append(...[span('plan-toggle-icon'), title, badge].filter(Boolean));
    item.append(btn);
  });
  items.addEventListener('click', (e) => {
    const item = e.target.closest('.plan-toggle-item');
    if (!item) return;
    items.querySelectorAll('.plan-toggle-item').forEach((o) => {
      o.classList.toggle('is-active', o === item);
      o.querySelector('button').setAttribute('aria-pressed', String(o === item));
    });
  });
  toggle.append(items);
  return toggle;
}

/** Source BackgroundImage scroll timeline: yPercent -10 → 10 until the next section's top. */
function parallaxBackground(bg) {
  const section = bg.closest('.section');
  const next = section && section.nextElementSibling;
  if (!next || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const update = () => {
    if (window.innerWidth < 768) {
      bg.style.transform = '';
      return;
    }
    const p = Math.min(1, Math.max(0, window.scrollY / next.offsetTop));
    bg.style.transform = `translateY(${-10 + 20 * p}%)`;
  };
  window.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  window.addEventListener('resize', update);
  update();
}

async function decorateFull(block) {
  const title = pageTitle(block);
  const grid = div('fio-grid');
  const cardsBox = div('pricing-overview-cards');
  const cards = [];
  let bg = null;
  let toggle = null;
  [...block.children].forEach((row) => {
    if (!row.children.length) return;
    if (!bg && onlyImage(row)) {
      bg = div('pricing-overview-bg');
      bg.setAttribute('aria-hidden', 'true');
      bg.append(row.querySelector('picture') || row.querySelector('img'));
    } else if (!toggle && onlyList(row)) {
      toggle = buildToggle(row.querySelector('ul, ol'));
    } else {
      const card = div('pricing-card full');
      card.append(row);
      cardsBox.append(card);
      cards.push(card);
    }
  });
  grid.append(...[title, toggle, cardsBox].filter(Boolean));
  const module = div('pricing-overview-module pricing-overview-page');
  module.append(grid);
  block.replaceChildren(...[bg, module].filter(Boolean));
  if (bg) {
    const img = bg.querySelector('img');
    if (img) img.loading = 'eager';
    parallaxBackground(bg);
  }
  await loadCards(cards);
}

export default async function decorate(block) {
  if (block.querySelector(':scope > .pricing-overview-module')) return;
  if (block.classList.contains('full')) {
    await decorateFull(block);
    return;
  }

  const head = reabsorbHead(block, 'plans');
  const cardsBox = div('pricing-overview-cards');
  const cards = [];
  [...block.children].forEach((row) => {
    if (!row.children.length) return;
    const item = div('pricing-overview-item');
    const card = div('pricing-card');
    card.append(row);
    item.append(card);
    cardsBox.append(item);
    cards.push(card);
  });
  const inner = div('fio-grid');
  inner.append(cardsBox);
  const module = div('pricing-overview-module');
  module.append(inner);
  block.replaceChildren(...[head, module].filter(Boolean));

  await loadCards(cards);
}
