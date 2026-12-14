/**
 * Card grid, editorial (source CardGridEditorial_* + CardEditorial_*) — reconstructive:
 * one row per card, classified by content: the image, the title heading and ONE link
 * paragraph (its href is the card's link, its text the "Learn More" style CTA).
 *
 * The first six cards show; the rest wait behind a Show More / Show Less toggle.
 * Card images fade in once loaded (source Image_animated).
 *
 * Section head: the default content (eyebrow paragraph, heading — an emphasised part of it
 * is the bright half of the split title —, CTA paragraphs) authored right before the
 * block becomes its lockup (EW8).
 * Variants: `head-wide` (10-column lockup; default 8), `revealed` (the head's top padding
 * clears the section that slides out from under the one above).
 * A card's SVG image, or a second image, (source CardGridEditorial_logo) is the customer
 * logo, drawn at its own size over the bottom-left corner of the card image (customers).
 */

const VISIBLE = 6;

const SHADOW_PARTS = [
  ['bottom', ['bottom-left', 'bottom-middle', 'bottom-right']],
  ['right', ['top-right', 'middle-right']],
];

const ARROW_SVG = '<svg class="text-link-arrow" aria-hidden="true" focusable="false" fill="none"'
  + ' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32.2 54.4"><path d="M30.8,23.6c2,2,2,5.1,0,'
  + '7.1L8.6,52.9c-1.9,2-5.1,2-7.1,0c-2-1.9-2-5.1,0-7.1c0,0,0,0,0,0l18.7-18.7L1.5,8.5 c-1.9-2-1.8-'
  + '5.2,0.1-7.1c1.9-1.9,5-1.9,6.9,0C8.6,1.4,30.8,23.6,30.8,23.6z"></path></svg>';

const CARET_SVG = '<svg class="card-grid-caret" aria-hidden="true" focusable="false"'
  + ' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M5 8c-.2 0-.4-.1-.5-.2L1'
  + ' 4.3C.7 4 .7 3.5 1 3.2s.8-.3 1.1 0l3 3 3-3c.3-.3.8-.3 1.1 0 .1.3.1.8-.2 1.1L5.5 7.8c-.1.1-.3.2'
  + '-.5.2"></path></svg>';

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

function cellElements(cell) {
  if (!cell.children.length && cell.textContent.trim()) {
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    cell.append(p);
  }
  return [...cell.children];
}

function buildShadow() {
  const shadow = div('shadow');
  shadow.setAttribute('aria-hidden', 'true');
  const base = (window.hlx && window.hlx.codeBasePath) || '';
  SHADOW_PARTS.forEach(([group, parts]) => {
    const g = div(`shadow-${group}`);
    parts.forEach((part) => {
      const slot = div(`shadow-${part}`);
      const img = document.createElement('img');
      img.src = `${base}/img/shadow/${part}.png`;
      img.alt = '';
      img.loading = 'lazy';
      // the source wraps every slice but the 1px middle-right one in a <picture>
      if (part === 'middle-right') slot.append(img);
      else {
        const pic = document.createElement('picture');
        pic.append(img);
        slot.append(pic);
      }
      g.append(slot);
    });
    shadow.append(g);
  });
  return shadow;
}

function arrow() {
  const span = document.createElement('span');
  span.className = 'arrow';
  span.setAttribute('aria-hidden', 'true');
  span.innerHTML = `<span class="arrow-tail"></span>${ARROW_SVG}`;
  return span;
}

/* a plain CTA link in the head is the ghost button with the arrow */
function decorateCta(p) {
  const link = p.querySelector('a');
  if (!link || link.classList.contains('button')) return;
  p.classList.add('button-wrapper');
  link.classList.add('button', 'ghost', 'has-arrow');
  link.append(arrow());
}

function reabsorbHead(block, width) {
  const wrapper = block.parentElement;
  const prev = wrapper && wrapper.previousElementSibling;
  if (!prev || !prev.classList.contains('default-content-wrapper')) return null;
  const head = div('card-grid-head');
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

function fadeIn(img) {
  img.classList.add('img-fade');
  const done = () => img.classList.add('is-loaded');
  if (img.complete && img.naturalWidth) done();
  else {
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  }
}

const isLogo = (pic) => {
  const img = pic.querySelector('img') || pic;
  return /\.svg(\?|$)/i.test(img.getAttribute('src') || '');
};

function buildCard(row) {
  let picture;
  let logo;
  let title;
  let cta;
  const rest = [];
  [...row.querySelectorAll(':scope > div')].forEach((cell) => {
    cellElements(cell).forEach((el) => {
      const pic = el.querySelector('picture') || (el.tagName === 'PICTURE' ? el : null);
      if (pic && (isLogo(pic) || picture) && !logo) {
        logo = pic;
        if (el !== pic && !el.textContent.trim()) el.remove();
      } else if (pic && !picture) {
        picture = pic;
        if (el !== pic && !el.textContent.trim()) el.remove();
      } else if (isHeading(el) && !title) title = el;
      else if (isCtaParagraph(el) && !cta) cta = el;
      else if (el.textContent.trim()) rest.push(el);
    });
  });
  if (!picture && !title) return null;

  const link = cta && cta.querySelector('a');
  const card = document.createElement(link ? 'a' : 'div');
  card.className = 'card-grid-card';
  if (link) {
    card.href = link.href;
    if (link.title) card.title = link.title;
    // EW6: the card is the link; the authored anchor's text stays as the CTA label
    const label = document.createElement('span');
    label.append(...link.childNodes);
    link.replaceWith(label);
  }

  const media = div('card-grid-media');
  media.append(buildShadow());
  const image = div('card-grid-image');
  if (picture) {
    image.append(picture);
    const img = picture.querySelector('img') || picture;
    fadeIn(img);
  }
  if (logo) {
    const mark = div('card-grid-logo');
    mark.append(logo);
    image.append(mark);
  }
  media.append(image);

  const text = div('card-grid-text');
  const titleBox = div('card-grid-title t-title5');
  if (title) titleBox.append(title);
  text.append(titleBox, ...rest);

  card.append(media, text);
  if (cta) {
    cta.classList.add('card-grid-cta', 'text-link');
    cta.append(arrow());
    card.append(cta);
  }
  return card;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .card-grid-module')) return;

  const head = reabsorbHead(block, block.classList.contains('head-wide') ? 'wide' : 'cols-8');

  const module = div('card-grid-module');
  const list = div('card-grid-list fio-grid');
  const cards = [...block.children].map(buildCard).filter(Boolean);
  cards.forEach((card, i) => {
    if (i >= VISIBLE) card.classList.add('is-hidden');
    list.append(card);
  });
  module.append(list);

  if (cards.length > VISIBLE) {
    const trigger = div('card-grid-trigger');
    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'text-link card-grid-more';
    more.setAttribute('aria-expanded', 'false');
    const label = document.createElement('span');
    label.className = 'card-grid-more-label';
    label.textContent = 'Show More';
    more.append(label);
    more.insertAdjacentHTML('beforeend', CARET_SVG);
    more.addEventListener('click', () => {
      const on = more.getAttribute('aria-expanded') !== 'true';
      more.setAttribute('aria-expanded', String(on));
      block.classList.toggle('is-expanded', on);
      label.textContent = on ? 'Show Less' : 'Show More';
    });
    trigger.append(more);
    module.append(trigger);
  }

  block.replaceChildren(...[head, module].filter(Boolean));
}
