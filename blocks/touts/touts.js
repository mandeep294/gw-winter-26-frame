/**
 * Touts (source Touts_* / title6Tout) — reconstructive: one row per tout (or all touts in
 * one cell); a tout is an optional icon paragraph (`:checkmark:` icon or a small image),
 * a heading and its body paragraph(s). Segmented on headings, never on row index.
 *
 * Section head: the default content (eyebrow paragraph, heading, lede) authored right
 * before the block is moved into the block as its lockup (EW8).
 *
 * Variants: `four` / `three` (columns at 1240px+; default four when the count is a
 * multiple of 4, else three), `head-center` (centred head; default left, 8 columns),
 * `head-wide` (left head on 10 columns, the landing intro spacing), `covered` (extra room
 * below, pulled under the next, covering section). An emphasised part of the head's
 * heading is its bright half (split title).
 */

function div(className) {
  const el = document.createElement('div');
  if (className) el.className = className;
  return el;
}

const isHeading = (el) => /^H[1-6]$/.test(el.tagName);
const isIcon = (el) => !el.textContent.trim() && !!el.querySelector('.icon, picture, img, svg');

function reabsorbHead(block, align) {
  const wrapper = block.parentElement;
  const prev = wrapper && wrapper.previousElementSibling;
  if (!prev || !prev.classList.contains('default-content-wrapper')) return null;
  const head = div('standalone-text');
  if (prev.previousElementSibling) head.classList.add('spacer-before');
  const grid = div('fio-grid');
  const lockup = div(`lockup lockup-${align}`);
  let eyebrow;
  let title;
  let body;
  [...prev.children].forEach((el) => {
    if (isHeading(el) && !title) {
      title = div('lockup-title t-title2');
      title.append(el);
    } else if (!title) {
      if (!eyebrow) eyebrow = div('lockup-eyebrow t-eyebrow');
      eyebrow.append(el);
    } else {
      if (!body) body = div('lockup-body');
      body.append(el);
    }
  });
  lockup.append(...[eyebrow, title, body].filter(Boolean));
  grid.append(lockup);
  head.append(grid);
  prev.remove();
  return head;
}

function buildTouts(elements) {
  const touts = [];
  let current = null;
  const start = () => {
    current = {
      icon: null, title: null, body: [],
    };
    touts.push(current);
  };
  elements.forEach((el) => {
    if (isIcon(el)) {
      if (!current || current.title || current.icon) start();
      current.icon = el;
    } else if (isHeading(el)) {
      if (!current || current.title) start();
      current.title = el;
    } else if (el.textContent.trim()) {
      if (!current) start();
      current.body.push(el);
    }
  });
  return touts.map(({ icon, title, body }) => {
    const tout = div('tout');
    if (icon) {
      const slot = div('tout-icon');
      slot.setAttribute('aria-hidden', 'true');
      slot.append(icon);
      tout.append(slot);
    }
    if (title) {
      const slot = div('tout-title t-title6');
      slot.append(title);
      tout.append(slot);
    }
    if (body.length) {
      const slot = div('tout-body t-body');
      slot.append(...body);
      tout.append(slot);
    }
    return tout;
  });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .touts-inner')) return;

  const elements = [];
  [...block.querySelectorAll(':scope > div > div')].forEach((cell) => {
    if (!cell.children.length && cell.textContent.trim()) {
      const p = document.createElement('p');
      p.append(...cell.childNodes);
      cell.append(p);
    }
    elements.push(...cell.children);
  });
  const touts = buildTouts(elements);

  if (!block.classList.contains('four') && !block.classList.contains('three')) {
    block.classList.add(touts.length % 4 === 0 ? 'four' : 'three');
  }
  if (block.classList.contains('four')) block.classList.add('touts-4');

  let align = block.classList.contains('head-center') ? 'center' : 'cols-8';
  if (block.classList.contains('head-wide')) align = 'wide';
  const head = reabsorbHead(block, align);
  const inner = div('touts-inner fio-grid');
  const grid = div('touts-grid');
  if (head) grid.classList.add('touts-spacer-before');
  grid.append(...touts);
  inner.append(grid);

  block.replaceChildren(...[head, inner].filter(Boolean));
}
