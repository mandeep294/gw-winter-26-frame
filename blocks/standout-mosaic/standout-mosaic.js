/**
 * Standout mosaic (source StandoutMosaic_*) — reconstructive: a phone screen standing out
 * of four staggered columns of square customer images.
 *
 * Authored content: the first row holding a single image is the phone screen (device);
 * every other row is one column, its images the column's cards (top to bottom).
 *
 * Head: the default content (eyebrow paragraph, heading, CTA paragraphs) authored right
 * before the block becomes its centred title (EW8); a plain CTA link is the ghost button
 * with the arrow.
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
  const lockup = div(`standout-mosaic-title lockup lockup-${width}`);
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
  prev.remove();
  return lockup;
}

function picturesOf(row) {
  return [...row.querySelectorAll('picture, img')].filter((p) => !(p.tagName === 'IMG'
    && p.parentElement.tagName === 'PICTURE'));
}

/** Image load fade (source Image_animated: opacity 0 → 1 over .4s once loaded). */
function fadeIn(img) {
  img.classList.add('img-fade');
  const done = () => img.classList.add('is-loaded');
  if (img.complete && img.naturalWidth) done();
  else {
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  }
}

export default function decorate(block) {
  if (block.querySelector(':scope > .standout-mosaic-module')) return;

  const title = reabsorbHead(block, 'center-wide');
  const wrap = div('standout-mosaic-wrap');
  let device = null;
  const cols = [];
  [...block.children].forEach((row) => {
    const pics = picturesOf(row);
    if (!pics.length) return;
    if (!device && pics.length === 1) {
      device = div('standout-mosaic-device');
      device.append(pics[0]);
      return;
    }
    const col = div(`standout-mosaic-col standout-mosaic-col-${cols.length + 1}`);
    pics.forEach((pic) => {
      const card = div('standout-mosaic-card');
      card.append(pic);
      col.append(card);
    });
    cols.push(col);
  });
  if (device) wrap.append(device);
  wrap.append(...cols);
  wrap.querySelectorAll('img').forEach(fadeIn);

  const grid = div('fio-grid');
  grid.append(...[title, wrap].filter(Boolean));
  const module = div('standout-mosaic-module');
  module.append(grid);
  block.replaceChildren(module);
}
