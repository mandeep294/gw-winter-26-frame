/**
 * Hero (source Hero_*) — template-slotted.
 *
 * Authored content (any row/cell order, classified by content):
 * - one or two images: the first is the desktop image (768px+), a second one the
 *   mobile image (art direction); one image serves every width
 * - the page heading (h1), the body paragraph(s)
 * - CTA paragraphs: **link** = white button, _link_ = glass button; a CTA whose link is
 *   an .mp4 becomes the glass play button that opens the video in a dialog
 *
 * Variants: `left` (11-column lockup pulled toward the page edge at 1240px+),
 * `listing` (the listing hero: a paragraph before the heading is its eyebrow, the glass CTA
 * turns white on phones, a plain CTA link is the ghost button with the arrow, and the media
 * dims as the hero scrolls away — source decorations_overlay).
 * `organic` (source Hero_organicHeight, resources): the hero is as tall as its content, an
 * eyebrow paragraph may precede the heading.
 * Section Metadata `Corners: bottom` rounds the hero's frame (the glow below stays visible).
 */

const SHADOW_PARTS = [
  ['bottom', ['bottom-left', 'bottom-middle', 'bottom-right']],
  ['right', ['top-right', 'middle-right']],
];

const PLAY_SVG = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"'
  + ' aria-hidden="true" focusable="false"><path d="M8 7.504c0-1.206 1.404-1.92 2.441-1.241'
  + 'l6.876 4.498c.91.596.91 1.887 0 2.482l-6.877 4.495C9.403 18.415 8 17.702 8 16.496z"'
  + ' clip-rule="evenodd"></path></svg>';

function div(className) {
  const el = document.createElement('div');
  if (className) el.className = className;
  return el;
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

function isCtaParagraph(el) {
  if (el.tagName !== 'P') return false;
  const links = el.querySelectorAll('a');
  return links.length === 1 && el.textContent.trim() === links[0].textContent.trim();
}

const ARROW_SVG = '<svg class="text-link-arrow" aria-hidden="true" focusable="false" fill="none"'
  + ' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32.2 54.4"><path d="M30.8,23.6c2,2,2,5.1,0,'
  + '7.1L8.6,52.9c-1.9,2-5.1,2-7.1,0c-2-1.9-2-5.1,0-7.1c0,0,0,0,0,0l18.7-18.7L1.5,8.5 c-1.9-2-1.8-'
  + '5.2,0.1-7.1c1.9-1.9,5-1.9,6.9,0C8.6,1.4,30.8,23.6,30.8,23.6z"></path></svg>';

/* `listing`: ghost CTAs get the arrow; the scroll dim follows 0.9 * (1 - (1 - p)^2),
   p = scrollY / hero height (observed on the source) */
function decorateListing(block, frame, buttons) {
  buttons.querySelectorAll('p > a:only-child:not(.button)').forEach((link) => {
    link.classList.add('has-arrow');
    const arrow = document.createElement('span');
    arrow.className = 'arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.innerHTML = `<span class="arrow-tail"></span>${ARROW_SVG}`;
    link.append(arrow);
  });
  const dim = div('hero-scroll-dim');
  frame.append(dim);
  let ticking = false;
  const update = () => {
    ticking = false;
    const p = Math.min(1, Math.max(0, window.scrollY / (block.offsetHeight || 1)));
    dim.style.opacity = (0.9 * (1 - (1 - p) * (1 - p))).toFixed(3);
  };
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }, { passive: true });
  update();
}

function openVideo(block, href) {
  const dialog = document.createElement('dialog');
  dialog.className = 'hero-video-dialog';
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'hero-video-close';
  close.setAttribute('aria-label', 'Close');
  const video = document.createElement('video');
  video.src = href;
  video.controls = true;
  video.autoplay = true;
  video.playsInline = true;
  dialog.append(close, video);
  block.append(dialog);
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    video.pause();
    dialog.remove();
  });
  dialog.showModal();
}

/**
 * The video CTA opens a dialog instead of navigating (source: a button, videoModal):
 * the link's href is read, the anchor unwrapped (EW6) and its paragraph hosted by a
 * keyboard-operable glass trigger.
 */
function decorateVideoCta(block, link) {
  const { href } = link;
  const p = link.closest('p');
  link.replaceWith(...link.childNodes);
  if (!p) return;
  p.classList.remove('button-wrapper');
  const trigger = div('btn btn-glass btn-with-icon hero-video-trigger');
  trigger.setAttribute('role', 'button');
  trigger.tabIndex = 0;
  const icon = document.createElement('span');
  icon.className = 'btn-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.innerHTML = PLAY_SVG;
  p.replaceWith(trigger);
  trigger.append(icon, p);
  trigger.addEventListener('click', () => openVideo(block, href));
  trigger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openVideo(block, href);
    }
  });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .hero-frame')) return;

  const frame = div('hero-frame');
  const container = div('hero-inner fio-grid');
  const content = div('hero-content');
  const listing = block.classList.contains('listing');
  const withEyebrow = listing || block.classList.contains('organic');
  const eyebrow = div('hero-eyebrow t-eyebrow');
  const title = div('hero-title t-title1');
  const body = div('hero-body');
  const buttons = div('hero-buttons');
  const media = div('hero-media');

  const pictures = [...block.querySelectorAll('picture')];
  if (!pictures.length) {
    block.querySelectorAll('img').forEach((img) => pictures.push(img));
  }

  pictures.forEach((pic, i) => {
    const slot = div('hero-image');
    if (pictures.length > 1) slot.classList.add(i === 0 ? 'hero-image-desktop' : 'hero-image-mobile');
    const holder = pic.parentElement;
    slot.append(pic);
    if (holder && holder.tagName === 'P' && !holder.children.length) holder.remove();
    media.append(slot);
  });
  if (pictures[0]) {
    const first = pictures[0].querySelector('img') || pictures[0];
    first.loading = 'eager';
    first.setAttribute('fetchpriority', 'high');
  }
  media.append(div('hero-dim'));

  [...block.querySelectorAll(':scope > div > div')].forEach((cell) => {
    [...cell.children].forEach((el) => {
      if (/^H[1-6]$/.test(el.tagName) && !title.children.length) title.append(el);
      else if (isCtaParagraph(el)) buttons.append(el);
      else if (withEyebrow && !title.children.length && el.textContent.trim()) eyebrow.append(el);
      else if (el.textContent.trim()) body.append(el);
    });
  });

  buttons.querySelectorAll('a').forEach((link) => {
    if (/\.mp4(\?|#|$)/i.test(link.getAttribute('href') || '')) decorateVideoCta(block, link);
  });
  buttons.style.setProperty('--nb-buttons', buttons.children.length || 1);

  if (eyebrow.children.length) content.append(eyebrow);
  if (title.children.length) content.append(title);
  if (body.children.length) content.append(body);
  if (buttons.children.length) content.append(buttons);
  container.append(content);
  frame.append(container, media);
  if (listing) decorateListing(block, frame, buttons);

  const shadow = div('hero-shadow');
  shadow.append(buildShadow());

  block.replaceChildren(frame, shadow);
}
