/**
 * Book end (source BookEnd_* + page_footerVideo / footerGlow) — template-slotted.
 *
 * Authored content (classified by content):
 * - the closing lockup: heading (consecutive headings = one multi-line title), body
 *   paragraph(s), CTA paragraph(s) (**link** = white button, _link_ = glass button)
 * - optional footer video: the poster image and a paragraph holding the link to the
 *   .mp4 (autoplays muted and looped behind the footer while in view; reduced motion
 *   keeps the poster)
 *
 * Variants: `compact` (the landing book end: short top, the video in the flow right
 * under the lockup, two thirds of it under the next box).
 *
 * Variant `listing` (source whats-new book end): 16rem top at every width, a plain CTA link
 * is the ghost button with the arrow, a line break in the title shows from 1240px only.
 *
 * Variant `revealed` (resources): the top padding clears the section revealed above.
 *
 * @ew-exempt <p> video source link (config: the .mp4 URL is read, never displayed)
 */

function div(className) {
  const el = document.createElement('div');
  if (className) el.className = className;
  return el;
}

const ARROW_SVG = '<svg class="text-link-arrow" aria-hidden="true" focusable="false" fill="none"'
  + ' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32.2 54.4"><path d="M30.8,23.6c2,2,2,5.1,0,'
  + '7.1L8.6,52.9c-1.9,2-5.1,2-7.1,0c-2-1.9-2-5.1,0-7.1c0,0,0,0,0,0l18.7-18.7L1.5,8.5 c-1.9-2-1.8-'
  + '5.2,0.1-7.1c1.9-1.9,5-1.9,6.9,0C8.6,1.4,30.8,23.6,30.8,23.6z"></path></svg>';

const isVideoLink = (a) => /\.mp4(\?|#|$)/i.test(a.getAttribute('href') || '');

function cellElements(cell) {
  if (!cell.children.length && cell.textContent.trim()) {
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    cell.append(p);
  }
  return [...cell.children];
}

function buildVideo(poster, src) {
  const wrap = div('footer-video');
  wrap.setAttribute('aria-hidden', 'true');
  if (poster) wrap.append(poster);
  if (!src) return wrap;
  const video = document.createElement('video');
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = 'none';
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  const img = poster && (poster.querySelector('img') || poster);
  if (img && img.currentSrc) video.poster = img.currentSrc;
  wrap.append(video);

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const play = () => {
    if (reduced.matches) return;
    if (!video.src) video.src = src;
    video.play().catch(() => {});
  };
  if (window.IntersectionObserver) {
    new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) play();
        else if (video.src) video.pause();
      });
    }, { rootMargin: '200px 0px' }).observe(wrap);
  } else {
    play();
  }
  return wrap;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .book-end-module')) return;

  const content = div('book-end-content');
  const title = div('book-end-title t-title3');
  const body = div('book-end-body t-body-medium');
  const buttons = div('book-end-buttons');
  let poster = null;
  let videoSrc = null;

  [...block.querySelectorAll(':scope > div > div')].forEach((cell) => {
    cellElements(cell).forEach((el) => {
      const pic = el.matches('picture, img') ? el : el.querySelector('picture, img');
      const links = [...el.querySelectorAll('a')];
      if (pic && !el.textContent.trim()) {
        if (!poster) poster = pic;
      } else if (links.length === 1 && isVideoLink(links[0])) {
        videoSrc = links[0].getAttribute('href');
        el.remove();
      } else if (/^H[1-6]$/.test(el.tagName) && !body.children.length
        && !buttons.children.length) {
        // consecutive headings form one title (source two-line book-end title)
        title.append(el);
      } else if (links.length && el.textContent.trim() === links.map((a) => a.textContent).join('').trim()) {
        buttons.append(el);
      } else if (el.textContent.trim()) {
        body.append(el);
      }
    });
  });

  if (block.classList.contains('listing')) {
    buttons.querySelectorAll('p > a:only-child:not(.button)').forEach((link) => {
      link.classList.add('has-arrow');
      const arrow = document.createElement('span');
      arrow.className = 'arrow';
      arrow.setAttribute('aria-hidden', 'true');
      arrow.innerHTML = `<span class="arrow-tail"></span>${ARROW_SVG}`;
      link.append(arrow);
    });
  }

  content.append(...[title, body, buttons].filter((n) => n.children.length));
  const inner = div('book-end-inner fio-grid');
  inner.append(content);

  const module = div('book-end-module');
  module.append(inner);
  if (poster || videoSrc) module.append(buildVideo(poster, videoSrc));

  const glowClip = div('footer-glow-clip');
  glowClip.setAttribute('aria-hidden', 'true');
  glowClip.append(div('footer-glow'));

  block.replaceChildren(module, glowClip);
}
