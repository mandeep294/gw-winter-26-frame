/**
 * Carousel with touts (source CarouselWithToutsDesktop_* / CarouselWithToutsMobile_*) —
 * reconstructive: one row per slide, an image cell and a text cell (heading + body).
 *
 * 768px+: the screens slide inside one glass frame with previous / next arrows, the slide
 * texts sit in a row below and activate their slide (the active one is bright, the arrow
 * at either end is disabled). Phones: the slides stack (screen, scrubber, text) — a
 * presentational copy of the authored slides (EW4), one layout visible at a time.
 *
 * Section head: the default content (eyebrow paragraph, heading — an emphasised part of
 * it is the bright half of the split title —, CTA paragraphs) authored right before the
 * block becomes its lockup (EW8); a plain CTA link is the ghost button with the arrow.
 * Variants: `head-narrow` / `head-wide` / `head-center` (lockup width; default 8 columns).
 */

const ARROW_PATHS = {
  prev: 'M18.68 22.764h8.526a.78.78 0 1 0 0-1.56H18.68l2.769-2.77a.78.78 0 0 0-1.103-1.103l-4.101'
    + ' 4.101a.78.78 0 0 0 0 1.104l4.1 4.1a.78.78 0 0 0 1.104-1.103z',
  next: 'M25.323 22.765h-8.527a.78.78 0 0 1 0-1.56h8.526l-2.769-2.77a.78.78 0 0 1 1.103-1.103l4.101'
    + ' 4.101a.78.78 0 0 1 0 1.103l-4.1 4.101a.78.78 0 0 1-1.104-1.103z',
};

const SHADOW_PARTS = [
  ['bottom', ['bottom-left', 'bottom-middle', 'bottom-right']],
  ['right', ['top-right', 'middle-right']],
];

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
      if (part === 'middle-right') {
        slot.append(img);
      } else {
        const picture = document.createElement('picture');
        picture.append(img);
        slot.append(picture);
      }
      g.append(slot);
    });
    shadow.append(g);
  });
  return shadow;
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

function stripInstrumentation(el) {
  el.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  el.removeAttribute('data-prose-index');
  el.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
  return el;
}

function glassOf(picture) {
  const glass = div('glass');
  const content = div('glass-content');
  if (picture) content.append(picture);
  glass.append(content);
  return glass;
}

function arrowButton(dir, label) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `carousel-touts-arrow carousel-touts-arrow-${dir}`;
  const icon = document.createElement('span');
  icon.className = 'carousel-touts-arrow-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 44 44"'
    + ` aria-hidden="true" focusable="false"><path fill="#FCFCFC" fill-rule="evenodd" d="${ARROW_PATHS[dir]}"`
    + ' clip-rule="evenodd"></path></svg>';
  const text = document.createElement('span');
  text.className = 'visually-hidden';
  text.textContent = label;
  button.append(icon, text);
  return button;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .carousel-touts-module')) return;

  let width = 'mid';
  ['narrow', 'wide', 'center'].forEach((w) => {
    if (block.classList.contains(`head-${w}`)) width = w;
  });
  const head = reabsorbHead(block, width);

  const slides = [];
  [...block.children].forEach((row) => {
    const slide = { picture: null, text: [] };
    [...row.querySelectorAll(':scope > div')].forEach((cell) => {
      cellElements(cell).forEach((el) => {
        const pic = el.matches('picture, img') ? el : el.querySelector('picture, img');
        if (pic && !el.textContent.trim()) {
          if (!slide.picture) slide.picture = pic;
        } else if (el.textContent.trim()) {
          slide.text.push(el);
        }
      });
    });
    if (slide.picture || slide.text.length) slides.push(slide);
  });

  // desktop: one glass frame with the sliding track, arrows, the slide texts below
  const track = document.createElement('ul');
  track.className = 'carousel-touts-track';
  const descsRow = div('carousel-touts-descs-row');
  const descs = [];
  slides.forEach((slide, i) => {
    const li = document.createElement('li');
    li.className = 'carousel-touts-slide';
    if (slide.picture) li.append(slide.picture);
    track.append(li);
    const desc = div('carousel-touts-desc');
    desc.setAttribute('role', 'button');
    desc.tabIndex = 0;
    desc.dataset.slide = i;
    slide.text.forEach((el) => {
      if (/^H[1-6]$/.test(el.tagName)) {
        const t = div('carousel-touts-title t-title6');
        t.append(el);
        desc.append(t);
      } else {
        let b = desc.querySelector('.carousel-touts-body');
        if (!b) {
          b = div('carousel-touts-body t-body');
          desc.append(b);
        }
        b.append(el);
      }
    });
    descsRow.append(desc);
    descs.push(desc);
  });

  const viewport = div('carousel-touts-viewport');
  viewport.append(track);
  const glass = glassOf();
  glass.querySelector('.glass-content').append(viewport);
  const frame = div('carousel-touts-frame');
  frame.append(buildShadow(), glass);
  const prev = arrowButton('prev', 'Go to previous slide');
  const next = arrowButton('next', 'Go to next slide');
  const arrows = div('carousel-touts-arrows');
  arrows.append(prev, next);
  const stage = div('carousel-touts-stage fio-grid');
  stage.append(frame, arrows);
  const descsGrid = div('carousel-touts-descs fio-grid');
  descsGrid.append(descsRow);
  const desktop = div('carousel-touts-desktop');
  desktop.append(stage, descsGrid);

  // phones: a presentational copy, stacked
  const list = document.createElement('ul');
  list.className = 'carousel-touts-list fio-grid';
  slides.forEach((slide, i) => {
    const li = document.createElement('li');
    li.className = 'carousel-touts-item';
    // the source's overflowing media: the second screen is scrolled half out of view
    if (i === 1) li.classList.add('is-offset');
    const media = div('carousel-touts-item-media');
    const pic = track.children[i].firstElementChild;
    media.append(glassOf(pic ? stripInstrumentation(pic.cloneNode(true)) : null));
    const scrubber = div('carousel-touts-scrubber');
    scrubber.append(document.createElement('span'));
    const desc = stripInstrumentation(descs[i].cloneNode(true));
    desc.removeAttribute('role');
    desc.removeAttribute('tabindex');
    desc.className = 'carousel-touts-item-desc';
    li.append(media, scrubber, desc);
    list.append(li);
  });
  const mobile = div('carousel-touts-mobile');
  mobile.setAttribute('aria-hidden', 'true');
  mobile.append(list);

  const module = div('carousel-touts-module');
  module.setAttribute('role', 'group');
  module.append(desktop, mobile);
  block.replaceChildren(...[head, module].filter(Boolean));

  let index = 0;
  const go = (i) => {
    index = Math.max(0, Math.min(descs.length - 1, i));
    track.style.transform = `translateX(${-100 * index}%)`;
    descs.forEach((d, k) => {
      d.classList.toggle('is-active', k === index);
      d.setAttribute('aria-pressed', k === index ? 'true' : 'false');
    });
    prev.classList.toggle('is-disabled', index === 0);
    next.classList.toggle('is-disabled', index === descs.length - 1);
  };
  descs.forEach((d, k) => {
    d.addEventListener('click', () => go(k));
    d.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        go(k);
      }
    });
  });
  prev.addEventListener('click', () => go(index - 1));
  next.addEventListener('click', () => go(index + 1));
  go(0);
}
