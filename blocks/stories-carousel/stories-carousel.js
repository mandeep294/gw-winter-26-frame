/**
 * Stories carousel, two-up (source Carousel_twoUp + CarouselSlide_*) — reconstructive:
 * one row per slide, classified by content: the slide images (the first is the desktop
 * image, 768px+; a second one the phone image), the customer logo (an image in the text,
 * before the heading), the heading and the CTA link paragraph.
 *
 * 768px+: two slides in view, previous / next arrows step one slide (the arrow at either
 * end is disabled), the slides in view are active. Phones: one slide, dots below.
 * Each slide is keyboard-operable and brings itself into view. Images fade in once loaded.
 *
 * Section head: the default content (eyebrow paragraph, heading — an emphasised part of it
 * is the bright half of the split title —, CTA paragraphs) authored right before the
 * block becomes its lockup (EW8); it gets the rounded-top padding when it opens the section.
 *
 * Variant `one-card` (source Carousel_oneCard, customers): one wide card in view at every
 * width, the quote heading and its attribution label (name, then the role in italics)
 * over the image; the arrows step one card.
 *
 * An SVG logo is drawn inline at its own size (as the source does); the authored picture
 * stays in the slide, hidden, so the cell keeps its image (EW1).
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

function decorateCta(p) {
  const link = p.querySelector('a');
  if (!link || link.classList.contains('button')) return;
  p.classList.add('button-wrapper');
  link.classList.add('button', 'ghost', 'has-arrow');
  link.append(arrow());
}

function reabsorbHead(block) {
  const wrapper = block.parentElement;
  const prev = wrapper && wrapper.previousElementSibling;
  if (!prev || !prev.classList.contains('default-content-wrapper')) return null;
  const head = div('stories-carousel-head');
  if (!prev.previousElementSibling) head.classList.add('rt');
  const grid = div('fio-grid');
  const lockup = div('lockup lockup-cols-8');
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

async function inlineLogo(box, picture) {
  const img = picture.querySelector('img') || picture;
  const src = img.getAttribute('src') || '';
  if (!/\.svg(\?|#|$)/i.test(src)) return;
  try {
    const resp = await fetch(new URL(src, window.location.href).pathname);
    if (!resp.ok) return;
    const doc = new DOMParser().parseFromString(await resp.text(), 'image/svg+xml');
    const svg = doc.documentElement;
    if (svg.nodeName !== 'svg') return;
    svg.querySelectorAll('script, foreignObject').forEach((n) => n.remove());
    const [, , w, h] = (svg.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number);
    if (w && h) {
      box.style.setProperty('--gw', `${w / 10}rem`);
      box.style.setProperty('--gh', `${h / 10}rem`);
    }
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    svg.setAttribute('preserveAspectRatio', 'xMinYMid meet');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    picture.hidden = true;
    box.prepend(document.importNode(svg, true));
    box.classList.add('is-inline');
  } catch {
    // keep the authored image
  }
}

function buildSlide(row) {
  const pictures = [];
  let graphic;
  let title;
  const ctas = [];
  const rest = [];
  [...row.querySelectorAll(':scope > div')].forEach((cell) => {
    const textCell = [...cell.children].some((el) => isHeading(el) || isCtaParagraph(el));
    cellElements(cell).forEach((el) => {
      const pic = el.querySelector('picture') || (el.tagName === 'PICTURE' ? el : null);
      if (pic && !el.textContent.trim()) {
        if (textCell && !title && !graphic) graphic = pic;
        else pictures.push(pic);
        if (el !== pic) el.remove();
      } else if (isHeading(el) && !title) title = el;
      else if (isCtaParagraph(el)) ctas.push(el);
      else if (el.textContent.trim()) rest.push(el);
    });
  });
  if (!pictures.length && !title) return null;

  const slide = div('stories-carousel-slide');
  slide.setAttribute('role', 'button');
  slide.tabIndex = 0;
  const inner = div('stories-carousel-inner');
  inner.append(buildShadow());

  const media = div('stories-carousel-media');
  pictures.slice(0, 2).forEach((pic, i) => {
    const slot = div('stories-carousel-image');
    if (pictures.length > 1) slot.classList.add(i === 0 ? 'is-desktop' : 'is-mobile');
    slot.append(pic);
    fadeIn(pic.querySelector('img') || pic);
    media.append(slot);
  });
  inner.append(media, div('stories-carousel-overlay'));

  const lockup = div('stories-carousel-lockup');
  if (graphic) {
    const g = div('stories-carousel-graphic');
    g.append(graphic);
    lockup.append(g);
    inlineLogo(g, graphic);
  }
  const titleBox = div('stories-carousel-title t-title5');
  if (title) titleBox.append(title);
  rest.forEach((el) => el.classList.add('stories-carousel-label'));
  // a quote heading's opening mark and its space (source openQuote) are one tight span
  const lead = title && title.firstChild;
  if (lead && lead.nodeType === Node.TEXT_NODE && lead.textContent.startsWith('“ ')) {
    const mark = document.createElement('span');
    mark.className = 'stories-carousel-open-quote';
    mark.textContent = '“ ';
    lead.textContent = lead.textContent.slice(2);
    title.prepend(mark);
  }
  lockup.append(titleBox, ...rest);
  if (ctas.length) {
    const box = div('stories-carousel-ctas');
    ctas.forEach((p) => {
      p.classList.add('text-link');
      const a = p.querySelector('a');
      if (a) a.append(arrow());
      box.append(p);
    });
    lockup.append(box);
  }
  inner.append(lockup);
  slide.append(inner, div('stories-carousel-dim'));
  return slide;
}

function arrowButton(dir, label) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = `stories-carousel-arrow ${dir}`;
  const icon = document.createElement('span');
  icon.className = 'stories-carousel-arrow-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 44 44">'
    + `<path fill="#FCFCFC" fill-rule="evenodd" clip-rule="evenodd" d="${ARROW_PATHS[dir]}"></path>`
    + '</svg>';
  const text = document.createElement('span');
  text.className = 'visually-hidden';
  text.textContent = label;
  button.append(icon, text);
  return button;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .stories-carousel-module')) return;

  const head = reabsorbHead(block);
  const slides = [...block.children].map(buildSlide).filter(Boolean);

  const module = div('stories-carousel-module');
  module.setAttribute('role', 'group');
  const grid = div('stories-carousel-grid fio-grid');
  const track = div('stories-carousel-track');
  track.append(...slides);

  const dotsBox = div('stories-carousel-dots');
  const list = document.createElement('ul');
  const dots = slides.map((_, i) => {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Go to slide ${i + 1}`);
    b.append(document.createElement('span'));
    li.append(b);
    list.append(li);
    return li;
  });
  dotsBox.append(list);

  const arrows = div('stories-carousel-arrows');
  const prev = arrowButton('prev', 'Go to previous slide');
  const next = arrowButton('next', 'Go to next slide');
  arrows.append(prev, next);

  grid.append(track, dotsBox, arrows);
  module.append(grid);
  block.replaceChildren(...[head, module].filter(Boolean));

  const desktop = window.matchMedia('(width >= 768px)');
  const oneCard = block.classList.contains('one-card');
  let index = 0;
  const go = (i) => {
    const perView = desktop.matches && !oneCard ? 2 : 1;
    index = Math.max(0, Math.min(slides.length - perView, i));
    const step = slides[1] ? slides[1].offsetLeft - slides[0].offsetLeft : 0;
    track.style.transform = index ? `translateX(${-step * index}px)` : '';
    slides.forEach((s, k) => {
      s.classList.toggle('is-active', k >= index && k < index + perView);
      s.classList.toggle('is-active-m', k === index);
    });
    dots.forEach((d, k) => d.classList.toggle('is-active', k === index));
    prev.classList.toggle('is-disabled', index === 0);
    next.classList.toggle('is-disabled', index >= slides.length - perView);
  };
  prev.addEventListener('click', () => go(index - 1));
  next.addEventListener('click', () => go(index + 1));
  dots.forEach((d, k) => d.querySelector('button').addEventListener('click', () => go(k)));
  slides.forEach((s, k) => {
    s.addEventListener('click', (e) => {
      if (!e.target.closest('a')) go(k);
    });
    s.addEventListener('keydown', (e) => {
      if (e.target === s && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        go(k);
      }
    });
  });
  desktop.addEventListener('change', () => go(index));
  window.addEventListener('resize', () => go(index));
  go(0);
}
