/**
 * Pothole V4 (source PotholeV4_*) — template-slotted: a statement over glowing media.
 *
 * Authored content (any row/cell order, classified by content):
 * - one image: the square background media; a paragraph linking an .mp4 right after it
 *   plays muted and looped over the image while in view (reduced motion keeps the image)
 * - the statement heading, optional body paragraph(s) (an emphasised paragraph is the
 *   source label, e.g. _Pfeiffer Report_), optional CTA paragraphs (a plain link is the
 *   ghost button with the arrow; **link** white, _link_ glass)
 *
 * Variants: `first` (opens its section: media above the statement, glow from the top),
 * `last` (closes its section: media below, extra room for the next section to cover it),
 * `blue` (blue glow; default purple), `wide` (6-column statement at 1240px+; default 5).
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

function decorateCta(p) {
  const link = p.querySelector('a');
  p.classList.add('button-wrapper');
  if (link.classList.contains('button')) return;
  link.classList.add('button', 'ghost', 'has-arrow');
  const arrow = document.createElement('span');
  arrow.className = 'arrow';
  arrow.setAttribute('aria-hidden', 'true');
  arrow.innerHTML = `<span class="arrow-tail"></span>${ARROW_SVG}`;
  link.append(arrow);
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

/**
 * The opening quote of a hanging quote is its own mark (source title2Pothole_openQuote span):
 * the authored text node is split in place, the leading “ wrapped — the rest stays authored.
 */
function markOpenQuote(heading) {
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  const node = walker.nextNode();
  if (!node) return;
  const at = node.textContent.indexOf('“');
  if (at < 0 || node.textContent.slice(0, at).trim()) return;
  const rest = node.splitText(at + 1);
  const mark = document.createElement('span');
  mark.className = 'open-quote';
  node.parentNode.insertBefore(mark, rest);
  mark.append(node);
}

export default function decorate(block) {
  if (block.querySelector(':scope > .pothole-v4-content')) return;

  const top = block.classList.contains('first');
  const overlay = div('pothole-v4-overlay');
  const title = div('pothole-v4-title t-title2');
  const body = div('pothole-v4-body t-body');
  const buttons = div('pothole-v4-buttons');
  let picture = null;
  let videoSrc = null;

  [...block.querySelectorAll(':scope > div > div')].forEach((cell) => {
    cellElements(cell).forEach((el) => {
      const pic = el.matches('picture, img') ? el : el.querySelector('picture, img');
      const links = [...el.querySelectorAll('a')];
      if (pic && !el.textContent.trim()) {
        if (!picture) {
          picture = pic;
          const media = div('pothole-v4-media');
          media.append(pic);
          overlay.append(media);
          if (el !== pic) el.remove();
        }
      } else if (links.length === 1 && isVideoLink(links[0]) && !videoSrc) {
        videoSrc = links[0].getAttribute('href');
        el.remove();
      } else if (/^H[1-6]$/.test(el.tagName) && !title.children.length) {
        markOpenQuote(el);
        title.append(el);
      } else if (isCtaParagraph(el)) {
        decorateCta(el);
        buttons.append(el);
      } else if (el.textContent.trim()) {
        body.append(el);
      }
    });
  });

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mediaSlot = overlay.querySelector('.pothole-v4-media');
  if (videoSrc && mediaSlot && !reduced) attachVideo(mediaSlot, videoSrc);
  const glow = div(`pothole-v4-glow ${top ? 'glow-top' : 'glow-bottom'}`);
  glow.setAttribute('aria-hidden', 'true');
  overlay.append(glow);

  const box = div('pothole-v4-bg-box');
  box.append(overlay);
  const bg = div('pothole-v4-bg fio-grid');
  bg.append(box);

  const lockup = div('pothole-v4-lockup');
  lockup.append(...[title, body, buttons].filter((n) => n.children.length));
  const content = div('pothole-v4-content fio-grid');
  content.append(lockup);

  block.classList.add(top ? 'media-top' : 'media-bottom');
  block.replaceChildren(bg, content);
}
