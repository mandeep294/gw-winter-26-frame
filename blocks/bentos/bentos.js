/**
 * Bentos (source Bentos_*) — reconstructive: one row per card; each row is built as a
 * nested feature-card block (its cells: heading + body, one or two images, optional
 * `framed`; see blocks/feature-card). Three cards per row at 768px+, stacked on phones.
 *
 * Section head: the default content (eyebrow paragraph, heading — an emphasised part of
 * it is the bright half of the split title —, CTA paragraphs) authored right before the
 * block becomes its lockup (EW8); a plain CTA link is the ghost button with the arrow.
 * Variants: `head-five` / `head-mid` / `head-wide` / `head-center` / `head-center8` (centred
 *   on 8 columns) (lockup width; default 7
 * columns; `head-five` is 5 from 1240px),
 * `revealed` (the head clears the section revealed above it).
 * Grid placement (source --bento-column / --bento-row): a row's option cell may carry
 * `span-N` (of 12 columns, default 4) and `rows-N` from 768px; any such word switches
 * the block to the 12-column grid (class `spans`).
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
    } else if (isHeading(el) && !body && !buttons
      && el.tagName === title.firstElementChild.tagName) {
      // a same-level heading straight after the title is its second line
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

/**
 * Grid placement words in a row's option cell (`span-N` of 12 columns, `rows-N`); the
 * card's own options in that cell stay for the feature-card.
 */
function readSpan(row) {
  const cell = row.lastElementChild;
  if (!cell || cell.querySelector('picture, img, h1, h2, h3, h4, h5, h6')) return null;
  const words = cell.textContent.trim().toLowerCase().split(/\s*,\s*/);
  const layout = /^(span|rows)-\d+$/;
  if (!words.some((w) => layout.test(w))) return null;
  const pick = (k) => {
    const w = words.find((x) => x.startsWith(`${k}-`));
    return w ? Number(w.split('-')[1]) : 0;
  };
  return { cols: pick('span'), rows: pick('rows') };
}

/** Each card is a nested feature-card block, loaded with its own code and styles. */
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

export default async function decorate(block) {
  if (block.querySelector(':scope > .bentos-module')) return;

  let width = 'narrow';
  ['five', 'mid', 'nine', 'wide', 'center', 'center8'].forEach((w) => {
    if (block.classList.contains(`head-${w}`)) width = w;
  });
  const head = reabsorbHead(block, width);

  const grid = div('bentos-grid');
  const cards = [];
  [...block.children].forEach((row) => {
    if (!row.children.length) return;
    const item = div('bentos-item');
    const span = readSpan(row);
    if (span) {
      block.classList.add('spans');
      if (span.cols) {
        item.style.setProperty('--bento-column', span.cols);
        item.classList.add(`span-${span.cols}`);
      }
      if (span.rows) item.style.setProperty('--bento-row', span.rows);
    }
    const card = div('feature-card');
    card.append(row);
    item.append(card);
    grid.append(item);
    cards.push(card);
  });
  const inner = div('fio-grid');
  inner.append(grid);
  const module = div('bentos-module');
  module.append(inner);
  block.replaceChildren(...[head, module].filter(Boolean));

  await loadCards(cards);
}
