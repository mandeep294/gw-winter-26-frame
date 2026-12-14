/**
 * Hero gradient (source HeroGradient_* canvas + HeroSideBySide_*) — template-slotted.
 *
 * Authored content (any row/cell order, classified by content):
 * - an optional eyebrow paragraph before the heading, the page heading (h1) and its body
 *   paragraph(s)
 * - CTA paragraphs: **link** = white button, _link_ = glass button with the animated arrow
 * - one image: the product screen shown in a glass frame beside the lockup (below it on
 *   phones and tablets); a paragraph linking an .mp4 right after it plays muted and looped
 *   over the image while in view (reduced motion keeps the image)
 *
 * The section behind it gets the landing gradient and the static stand-in for the source's
 * WebGL haze. Variants: `screen` (media under the lockup at every width, source HeroScreen).
 *
 * @ew-exempt <p> video source link (config: the .mp4 URL is read, never displayed)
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

function addArrow(link) {
  if (link.querySelector('.arrow')) return;
  const arrow = document.createElement('span');
  arrow.className = 'arrow';
  arrow.setAttribute('aria-hidden', 'true');
  arrow.innerHTML = `<span class="arrow-tail"></span>${ARROW_SVG}`;
  link.append(arrow);
}

/** Muted looping video over the poster image, playing only while in view. */
function attachVideo(host, src) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;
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

export default function decorate(block) {
  if (block.querySelector(':scope > .hero-gradient-inner')) return;

  const inner = div('hero-gradient-inner');
  const content = div('hero-gradient-content');
  const eyebrow = div('hero-gradient-eyebrow t-eyebrow');
  const title = div('hero-gradient-title t-title1');
  const body = div('hero-gradient-body');
  const buttons = div('hero-gradient-buttons');
  const media = div('hero-gradient-media');
  const glass = div('glass');
  const frame = div('glass-content');
  let picture = null;
  let videoSrc = null;

  [...block.querySelectorAll(':scope > div > div')].forEach((cell) => {
    cellElements(cell).forEach((el) => {
      const pic = el.matches('picture, img') ? el : el.querySelector('picture, img');
      const links = [...el.querySelectorAll('a')];
      if (pic && !el.textContent.trim()) {
        if (!picture) {
          picture = pic;
          if (el !== pic) el.remove();
        }
      } else if (links.length === 1 && isVideoLink(links[0]) && !videoSrc) {
        videoSrc = links[0].getAttribute('href');
        el.remove();
      } else if (/^H[1-6]$/.test(el.tagName) && !title.children.length) {
        title.append(el);
      } else if (isCtaParagraph(el)) {
        const link = el.querySelector('a');
        if (!link.classList.contains('primary') && !link.classList.contains('accent')) {
          if (!link.classList.contains('button')) link.classList.add('button', 'secondary');
          if (!block.classList.contains('screen')) {
            link.classList.add('has-arrow');
            addArrow(link);
          }
        }
        buttons.append(el);
      } else if (el.textContent.trim()) {
        if (!title.children.length) eyebrow.append(el);
        else body.append(el);
      }
    });
  });

  if (picture) {
    const img = picture.querySelector('img') || picture;
    img.loading = 'eager';
    img.setAttribute('fetchpriority', 'high');
    frame.append(picture);
  }
  if (videoSrc) attachVideo(frame, videoSrc);
  glass.append(frame);
  media.append(glass);

  content.append(...[eyebrow, title, body, buttons].filter((n) => n.children.length));
  inner.append(content);
  if (picture || videoSrc) inner.append(media);

  const glow = div('hero-gradient-glow');
  glow.setAttribute('aria-hidden', 'true');
  block.replaceChildren(glow, inner);
}
