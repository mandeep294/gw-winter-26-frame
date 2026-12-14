/**
 * Side by sides (source SideBySides_* / SideBySideItem_*) — reconstructive over rows:
 * one row per item, two cells: the image cell and the text cell. The cell order sets the
 * layout: image first = text on the right, text first = text on the left. The text cell
 * holds a heading + body paragraph(s) (+ optional CTA paragraphs), or, in the `bleed`
 * variant, touts (icon paragraph, heading, body — segmented on headings).
 *
 * Section head: the default content (eyebrow paragraph, heading, lede) authored right
 * before the block is moved into the block as its lockup (EW8).
 *
 * Titled item (any variant): when the text cell holds a heading followed by deeper
 * headings (h2 then h3s), the first heading is the item title — an optional eyebrow
 * paragraph may precede it — and the rest are touts (heading + body, optional icon);
 * a paragraph holding only a plain link is a text link with the animated arrow.
 * The source mirrors those touts per breakpoint (beside the title from 768px, after
 * the media on phones): the second set is a presentational copy (EW4); a title deeper
 * than h2 heads the touts and is mirrored with them.
 *
 * `lockup` (plain items: paragraphs before the heading are its eyebrow, the heading is a
 * title2 — source title2SideBySide lockup).
 * `title4` (plain items: paragraphs before the heading are its eyebrow, the heading is a
 * title4 — source title4SideBySide —, a plain link is the text link with the arrow; an
 * SVG image in the media cell is the customer logo over the media's bottom-left corner).
 * Variants: `bleed` (glass-framed screenshot running off the page edge, touts beside it),
 * `glass-square` (a plain item whose media is a square glass frame running off the edge),
 * `covered` (extra room below, pulled under the next, covering section),
 * `head-left` (head on 8 columns; default centred),
 * `multi` (source MultiImageMediaContainer: the media cell holds two images — a wide
 * background screen and a tall foreground screen, each optionally followed by a paragraph
 * linking an .mp4 that plays muted and looped over it while in view; the text cell holds an
 * optional lockup — eyebrow paragraph + heading — then touts on a deeper heading level and
 * CTA paragraphs, a plain link being the ghost button with the arrow; both screens drift
 * with the scroll at 768px+).
 *
 * @ew-exempt <p> video source link in `multi` (config: the .mp4 URL is read, never displayed)
 */

const SHADOW_PARTS = [
  ['bottom', ['bottom-left', 'bottom-middle', 'bottom-right']],
  ['right', ['top-right', 'middle-right']],
];

function div(className) {
  const el = document.createElement('div');
  if (className) el.className = className;
  return el;
}

const isHeading = (el) => /^H[1-6]$/.test(el.tagName);
const isIcon = (el) => !el.textContent.trim() && !!el.querySelector('.icon, picture, img, svg');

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

function stripInstrumentation(el) {
  el.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  el.removeAttribute('data-prose-index');
  el.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
  return el;
}

const ARROW_SVG = '<svg class="text-link-arrow" aria-hidden="true" focusable="false" fill="none"'
  + ' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32.2 54.4"><path d="M30.8,23.6c2,2,2,5.1,0,'
  + '7.1L8.6,52.9c-1.9,2-5.1,2-7.1,0c-2-1.9-2-5.1,0-7.1c0,0,0,0,0,0l18.7-18.7L1.5,8.5 c-1.9-2-1.8-'
  + '5.2,0.1-7.1c1.9-1.9,5-1.9,6.9,0C8.6,1.4,30.8,23.6,30.8,23.6z"></path></svg>';

const isPlainLink = (el) => el.tagName === 'P' && el.children.length === 1
  && el.firstElementChild.tagName === 'A' && !el.classList.contains('button-wrapper')
  && el.textContent.trim() === el.firstElementChild.textContent.trim();

function decorateTextLinks(root) {
  [...root.querySelectorAll('p')].filter(isPlainLink).forEach((p) => {
    const link = div('text-link sbs-link');
    const arrow = document.createElement('span');
    arrow.className = 'arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.innerHTML = `<span class="arrow-tail"></span>${ARROW_SVG}`;
    p.replaceWith(link);
    link.append(p, arrow);
  });
}

// a heading followed by deeper headings = the item title over touts
function splitTitled(elements) {
  const heads = elements.filter(isHeading);
  if (heads.length < 2 || +heads[0].tagName[1] >= +heads[1].tagName[1]) return null;
  const at = elements.indexOf(heads[0]);
  return {
    eyebrow: elements.slice(0, at).filter((el) => el.textContent.trim()),
    title: heads[0],
    rest: elements.slice(at + 1),
  };
}

function buildTitled(item, titled, media) {
  item.classList.add('sbs-titled');
  const text = div('sbs-text');
  if (titled.eyebrow.length) {
    const eyebrow = div('sbs-eyebrow t-eyebrow');
    eyebrow.append(...titled.eyebrow);
    text.append(eyebrow);
  }
  const small = titled.title.tagName !== 'H2';
  const title = div(`sbs-title ${small ? 'sbs-title-small' : 't-title2'}`);
  title.append(titled.title);
  const touts = div('sbs-touts sbs-touts-tablet touts');
  // a deeper title heads the touts themselves (source title4Tout): it is mirrored with them
  if (small) touts.append(title);
  else text.append(title);
  touts.append(...buildTouts(titled.rest));
  decorateTextLinks(touts);
  text.append(touts);
  const copy = stripInstrumentation(touts.cloneNode(true));
  copy.classList.replace('sbs-touts-tablet', 'sbs-touts-mobile');
  item.append(text, media, copy);
}

function cellElements(cell) {
  if (!cell.children.length && cell.textContent.trim()) {
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    cell.append(p);
  }
  return [...cell.children];
}

function buildMedia(picture, bleed) {
  const media = div('sbs-media');
  media.append(buildShadow());
  if (!picture) return media;
  const img = picture.querySelector('img') || picture;
  if (bleed) {
    const glass = div('glass');
    const content = div('glass-content');
    content.append(picture);
    glass.append(content);
    media.append(glass);
  } else {
    media.classList.add('media-frame');
    const clip = div('media-frame-clip');
    clip.append(picture);
    media.append(clip);
    img.dataset.parallaxImg = '';
  }
  return media;
}

const MULTI_ARROW_SVG = '<svg class="text-link-arrow" aria-hidden="true" focusable="false" fill="none"'
  + ' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32.2 54.4"><path d="M30.8,23.6c2,2,2,5.1,0,'
  + '7.1L8.6,52.9c-1.9,2-5.1,2-7.1,0c-2-1.9-2-5.1,0-7.1c0,0,0,0,0,0l18.7-18.7L1.5,8.5 c-1.9-2-1.8-'
  + '5.2,0.1-7.1c1.9-1.9,5-1.9,6.9,0C8.6,1.4,30.8,23.6,30.8,23.6z"></path></svg>';

const multiIsVideoLink = (a) => /\.mp4(\?|#|$)/i.test(a.getAttribute('href') || '');

function multiIsCta(el) {
  if (el.tagName !== 'P') return false;
  const links = el.querySelectorAll('a');
  return links.length === 1 && el.textContent.trim() === links[0].textContent.trim();
}

/** `multi`: a plain CTA link becomes the ghost button with the animated arrow. */
function multiGhostCta(p) {
  const link = p.querySelector('a');
  p.classList.add('button-wrapper');
  if (link.classList.contains('button')) return;
  link.classList.add('button', 'ghost', 'has-arrow');
  const arrow = document.createElement('span');
  arrow.className = 'arrow';
  arrow.setAttribute('aria-hidden', 'true');
  arrow.innerHTML = `<span class="arrow-tail"></span>${MULTI_ARROW_SVG}`;
  link.append(arrow);
}

/** `multi`: muted looping video over a screen, playing only while in view. */
function multiAttachVideo(host, src) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const video = document.createElement('video');
  video.className = 'media-video';
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = 'none';
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('aria-hidden', 'true');
  video.addEventListener('playing', () => video.classList.add('is-playing'));
  host.append(video);
  const play = () => {
    if (!video.src) video.src = src;
    video.play().catch(() => {});
  };
  if (!window.IntersectionObserver) {
    play();
    return;
  }
  new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) play();
      else if (video.src) video.pause();
    });
  }, { rootMargin: '200px 0px' }).observe(host);
}

/** `multi`: --mm-progress runs 0 → 1 while an item travels the viewport (bottom → off top). */
function watchMultiProgress(items) {
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    items.forEach((el) => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      el.style.setProperty('--mm-progress', p.toFixed(4));
    });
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

function buildMultiTouts(elements) {
  const box = div('msbs-touts msbs-touts-tablet');
  let tout = null;
  let buttons = null;
  elements.forEach((el) => {
    if (isHeading(el)) {
      tout = div('tout');
      const title = div('tout-title t-title6');
      title.append(el);
      tout.append(title);
      box.append(tout);
      buttons = null;
    } else if (multiIsCta(el)) {
      if (!tout) {
        tout = div('tout');
        box.append(tout);
      }
      if (!buttons) {
        buttons = div('lockup-buttons');
        tout.append(buttons);
      }
      multiGhostCta(el);
      buttons.append(el);
    } else if (el.textContent.trim()) {
      if (!tout) {
        tout = div('tout');
        box.append(tout);
      }
      let body = tout.querySelector('.tout-body');
      if (!body) {
        body = div('tout-body t-body');
        tout.append(body);
      }
      body.append(el);
    }
  });
  return box;
}

function buildMultiItem(row) {
  const cells = [...row.children];
  const mediaIndex = cells.findIndex((c) => c.querySelector('picture, img')
    && !c.querySelector('h1, h2, h3, h4, h5, h6'));
  const mediaCell = mediaIndex >= 0 ? cells[mediaIndex] : null;
  const textCells = cells.filter((c) => c !== mediaCell);
  const textFirst = mediaIndex !== 0;
  const item = div(`msbs fio-grid ${textFirst ? 'msbs-text-left' : 'msbs-text-right'}`);

  const layers = [];
  if (mediaCell) {
    cellElements(mediaCell).forEach((el) => {
      const pic = el.matches('picture, img') ? el : el.querySelector('picture, img');
      const links = [...el.querySelectorAll('a')];
      if (pic && !el.textContent.trim()) {
        layers.push({ pic, video: null });
        if (el !== pic) el.remove();
      } else if (links.length === 1 && multiIsVideoLink(links[0]) && layers.length) {
        layers[layers.length - 1].video = links[0].getAttribute('href');
        el.remove();
      }
    });
  }
  const media = div('msbs-media');
  ['bg', 'fg'].forEach((kind, i) => {
    const layer = layers[i];
    if (!layer) return;
    const slot = div(`msbs-${kind}`);
    const glass = div('glass');
    const content = div('glass-content');
    content.append(layer.pic);
    if (layer.video) multiAttachVideo(content, layer.video);
    glass.append(content);
    if (kind === 'bg') slot.append(buildShadow(), glass);
    else slot.append(glass, buildShadow());
    media.append(slot);
  });

  // text: an optional lockup (eyebrow + heading) when a deeper heading level follows
  const elements = textCells.flatMap(cellElements);
  const headings = elements.filter(isHeading);
  const content = div('msbs-content');
  let rest = elements;
  if (headings.length > 1 && headings[0].tagName < headings[1].tagName) {
    const cut = elements.indexOf(headings[0]);
    const lockup = div('msbs-lockup');
    const before = elements.slice(0, cut);
    if (before.length) {
      const eyebrow = div('lockup-eyebrow t-eyebrow');
      eyebrow.append(...before);
      lockup.append(eyebrow);
    }
    const title = div('msbs-title t-title2');
    title.append(headings[0]);
    lockup.append(title);
    content.append(lockup);
    rest = elements.slice(cut + 1);
  }
  const touts = buildMultiTouts(rest);
  content.append(touts);
  // the source mirrors the touts per breakpoint: the authored set in the text column
  // (768px+), a presentational copy after the media (phones) — one visible at a time (EW4)
  const copy = stripInstrumentation(touts.cloneNode(true));
  copy.classList.replace('msbs-touts-tablet', 'msbs-touts-mobile');
  copy.setAttribute('aria-hidden', 'true');
  item.append(content, media, copy);
  return item;
}

function buildItem(row, bleed, block) {
  const cells = [...row.children];
  const mediaIndex = cells.findIndex((c) => c.querySelector('picture, img') && !c.querySelector('h1, h2, h3, h4, h5, h6'));
  const mediaCell = mediaIndex >= 0 ? cells[mediaIndex] : null;
  const textCells = cells.filter((c) => c !== mediaCell);
  const textFirst = mediaIndex !== 0;

  const item = div(`sbs fio-grid ${textFirst ? 'sbs-text-left' : 'sbs-text-right'}`);
  let picture = null;
  let logo = null;
  if (mediaCell) {
    const pics = [...mediaCell.querySelectorAll('picture')];
    const svg = (p) => /\.svg(\?|$)/i.test((p.querySelector('img') || p).getAttribute('src') || '');
    logo = pics.find(svg) || null;
    picture = pics.find((p) => !svg(p)) || mediaCell.querySelector('img');
  }
  const glassSquare = block.classList.contains('glass-square');
  const media = buildMedia(picture, bleed || glassSquare);
  if (logo) {
    const mark = div('sbs-logo');
    mark.append(logo);
    media.append(mark);
  }
  const elements = textCells.flatMap(cellElements);
  const titled = splitTitled(elements);

  if (titled) {
    if (bleed) item.classList.add('sbs-bleed');
    else item.dataset.parallaxTrigger = '';
    buildTitled(item, titled, media);
  } else if (bleed) {
    item.classList.add('sbs-bleed');
    // the source mirrors the touts per breakpoint: the authored set before the media
    // (768px+), a presentational copy after it (phones) — one visible at a time (EW4)
    const touts = div('sbs-touts sbs-touts-tablet touts');
    touts.append(...buildTouts(elements));
    const copy = stripInstrumentation(touts.cloneNode(true));
    copy.classList.replace('sbs-touts-tablet', 'sbs-touts-mobile');
    item.append(touts, media, copy);
  } else {
    if (glassSquare) item.classList.add('sbs-bleed');
    else item.dataset.parallaxTrigger = '';
    const text = div('sbs-text');
    const lockup = block.classList.contains('lockup');
    const title4 = block.classList.contains('title4');
    const eyebrowed = lockup || title4;
    const eyebrow = div('sbs-eyebrow t-eyebrow');
    let titleType = lockup ? 't-title2' : 't-title5';
    if (title4) titleType = 't-title4';
    const title = div(`sbs-title ${titleType}`);
    const body = div('sbs-body t-body');
    elements.forEach((el) => {
      if (isHeading(el) && !title.children.length) title.append(el);
      else if (eyebrowed && !title.children.length && el.textContent.trim()) eyebrow.append(el);
      else if (el.textContent.trim() || el.querySelector('a')) body.append(el);
    });
    if (eyebrow.children.length) text.append(eyebrow);
    if (title.children.length) text.append(title);
    if (body.children.length) text.append(body);
    if (title4) decorateTextLinks(body);
    item.append(text, media);
  }
  return item;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .side-by-sides-items')) return;
  const bleed = block.classList.contains('bleed');
  const multi = block.classList.contains('multi');
  const head = reabsorbHead(block, block.classList.contains('head-left') ? 'cols-8' : 'center');
  const items = div('side-by-sides-items');
  [...block.children].forEach((row) => {
    if (!row.children.length) return;
    items.append(multi ? buildMultiItem(row) : buildItem(row, bleed, block));
  });
  if (multi) watchMultiProgress([...items.querySelectorAll(':scope > .msbs')]);
  block.replaceChildren(...[head, items].filter(Boolean));
}
