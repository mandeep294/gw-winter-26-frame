/**
 * Hero transition V4 (source HeroTransitionV4_*) — template-slotted.
 *
 * Authored content (classified by content):
 * - one image: the product screen in a glass frame that settles from scale 1.3 to 1 while
 *   the module scrolls into view; a paragraph linking an .mp4 right after it plays muted
 *   and looped over the image while in view (reduced motion keeps the image, unscaled)
 *
 * Section head: the default content (eyebrow paragraph, heading — an emphasised part of
 * it is the bright half of the split title —, CTA paragraphs) authored right before the
 * block becomes its lockup (EW8); a plain CTA link is the ghost button with the arrow.
 * Variants: `head-mid` / `head-wide` / `head-center` (lockup width; default 7 columns).
 *
 * @ew-exempt <p> video source link (config: the .mp4 URL is read, never displayed)
 */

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
const isVideoLink = (a) => /\.mp4(\?|#|$)/i.test(a.getAttribute('href') || '');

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

function attachVideo(host, src) {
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

/** --hero-progress runs 0 → 1 while the module travels from the viewport bottom to off the top. */
function watchProgress(module, inner) {
  let ticking = false;
  const update = () => {
    ticking = false;
    const r = module.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
    inner.style.setProperty('--hero-progress', p.toFixed(4));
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

export default function decorate(block) {
  if (block.querySelector(':scope > .hero-transition-v4-module')) return;

  let width = 'narrow';
  ['mid', 'wide', 'center'].forEach((w) => {
    if (block.classList.contains(`head-${w}`)) width = w;
  });
  const head = reabsorbHead(block, width);

  const frame = div('glass-content');
  let picture = null;
  let videoSrc = null;
  [...block.querySelectorAll(':scope > div > div')].forEach((cell) => {
    cellElements(cell).forEach((el) => {
      const pic = el.matches('picture, img') ? el : el.querySelector('picture, img');
      const links = [...el.querySelectorAll('a')];
      if (pic && !el.textContent.trim() && !picture) {
        picture = pic;
        frame.append(pic);
        if (el !== pic) el.remove();
      } else if (links.length === 1 && isVideoLink(links[0]) && !videoSrc) {
        videoSrc = links[0].getAttribute('href');
        el.remove();
      }
    });
  });

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (videoSrc && !reduced) attachVideo(frame, videoSrc);
  const glass = div('glass');
  glass.append(frame);
  const shadowSlot = div('hero-transition-v4-shadow');
  shadowSlot.append(buildShadow());
  const inner = div('hero-transition-v4-inner');
  inner.append(glass, shadowSlot);
  const grid = div('fio-grid');
  grid.append(inner);
  const module = div('hero-transition-v4-module');
  module.append(grid);

  block.replaceChildren(...[head, module].filter(Boolean));
  if (reduced) inner.style.setProperty('--hero-progress', '1');
  else watchProgress(module, inner);
}
