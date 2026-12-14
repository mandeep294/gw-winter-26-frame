/**
 * Pothole (source Pothole_* + bodyXLBlock_*) — template-slotted: a full-bleed image the
 * page "drops into", with a large-type lockup at its bottom edge.
 *
 * Authored content (any row/cell order, classified by content):
 * - one or two images: the first is the desktop image (768px+), a second one the mobile
 *   image (art direction); one image serves every width
 * - the lockup: an optional graphic (a logo image in its own paragraph, before the
 *   heading), the heading (a quote that opens with “ hangs its mark), an optional label
 *   paragraph (attribution: name, then the role in italics), CTA paragraphs
 *   (**link** = white button, _link_ = glass button, plain link = ghost button)
 *
 * Variants: `dim` (light dim over the image).
 * Motion: the image (114% tall) rises into place while the block crosses the viewport,
 * as the source's --pothole-progress (reduced motion keeps it at rest).
 */

const RATIOS = [[1240, 1.8], [768, 1.6], [0, 0.56]];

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

function overlap(section) {
  if (!section) return 0;
  const style = getComputedStyle(section);
  const top = -parseFloat(style.marginTop) || 0;
  const bottom = -parseFloat(style.marginBottom) || 0;
  return Math.max(0, top) + Math.max(0, bottom);
}

function startParallax(block, media) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const section = block.closest('.section');
  let frame = 0;
  const update = () => {
    frame = 0;
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const r = block.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
    const ratio = RATIOS.find(([w]) => vw >= w)[1];
    const h = (0.85 * vw) / ratio + overlap(section);
    media.style.transform = `translateY(${h * 0.28 * (p - 1)}px)`;
  };
  const request = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  update();
}

/**
 * The opening quote of a hanging quote is its own mark (source openQuote span): the authored
 * text node is split in place, the leading “ wrapped — the rest of the text stays authored.
 */
function markOpenQuote(title) {
  const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
  const node = walker.nextNode();
  if (!node || node.parentElement.classList.contains('open-quote')) return;
  const at = node.textContent.indexOf('“');
  if (at < 0 || node.textContent.slice(0, at).trim()) return;
  const rest = node.splitText(at + 1);
  const mark = document.createElement('span');
  mark.className = 'open-quote';
  node.parentNode.insertBefore(mark, rest);
  mark.append(node);
}

export default function decorate(block) {
  if (block.querySelector(':scope > .pothole-content')) return;

  const bg = div('pothole-bg');
  const media = div('pothole-media');
  const lockup = div('pothole-lockup');
  const graphic = div('pothole-graphic');
  const title = div('pothole-title t-body-xl');
  const label = div('pothole-label t-label');
  const body = div('pothole-body');
  const ctas = div('pothole-ctas');

  const pictures = [];
  [...block.querySelectorAll(':scope > div > div')].forEach((cell) => {
    cellElements(cell).forEach((el) => {
      const pic = el.matches('picture, img') ? el : el.querySelector('picture, img');
      if (pic && !el.textContent.trim()) {
        if (title.children.length || graphic.children.length || cell.querySelector('h1, h2, h3, h4, h5, h6')) {
          graphic.append(el);
        } else {
          pictures.push(pic);
          if (el !== pic && !el.querySelector(':scope > :not(picture, img)')) el.dataset.holder = '';
        }
      } else if (isHeading(el) && !title.children.length) {
        title.append(el);
      } else if (isCtaParagraph(el)) {
        ctas.append(el);
      } else if (el.textContent.trim()) {
        if (title.children.length) label.append(el);
        else body.append(el);
      }
    });
  });

  pictures.forEach((pic, i) => {
    const slot = div('pothole-image');
    if (pictures.length > 1) slot.classList.add(i === 0 ? 'pothole-image-desktop' : 'pothole-image-mobile');
    slot.append(pic);
    media.append(slot);
  });
  block.querySelectorAll('[data-holder]').forEach((p) => p.remove());
  bg.append(media);
  if (block.classList.contains('dim')) bg.append(div('pothole-dim'));

  if (/^\s*“/.test(title.textContent)) {
    title.classList.add('pothole-hanging');
    markOpenQuote(title);
  }
  lockup.append(...[graphic, body, title, label, ctas].filter((n) => n.children.length));
  const content = div('pothole-content fio-grid');
  content.append(lockup);

  block.replaceChildren(bg, content);
  startParallax(block, media);
}
