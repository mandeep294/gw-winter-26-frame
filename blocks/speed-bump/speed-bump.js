/**
 * Speed bump (source SpeedBump_* / bodyXLBlock) — template-slotted card that links as a
 * whole (EW6: the authored CTA link gives the card its href and is unwrapped).
 *
 * Authored content (classified by content):
 * - a cell holding only an image: the background image (desktop parallax)
 * - the content cell: an optional graphic image (wordmark), the heading, and the CTA
 *   paragraph whose link is the card's destination
 *
 * Section head: the default content (eyebrow paragraph, heading, lede) authored right
 * before the block is moved into the block as its lockup (EW8).
 * - an optional label paragraph after the heading (quote attribution: name, then the
 *   role in italics); a heading that opens with “ hangs its quote mark
 * Without a CTA link the card is not a link.
 * An italic CTA link (_link_) keeps the glass button look instead of the text link.
 * Variants: `head-left` (head on 8 columns; default centred), `quote` (quote card).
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

function cellElements(cell) {
  if (!cell.children.length && cell.textContent.trim()) {
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    cell.append(p);
  }
  return [...cell.children];
}

export default function decorate(block) {
  if (block.querySelector(':scope > .speed-bump-card')) return;
  const head = reabsorbHead(block, block.classList.contains('head-left') ? 'cols-8' : 'center');

  const bg = div('speed-bump-bg');
  const content = div('speed-bump-content');
  const graphic = div('speed-bump-graphic');
  const title = div('speed-bump-title t-body-xl');
  const ctas = div('speed-bump-ctas');
  const label = div('speed-bump-label t-label');
  let href = null;

  const cells = [...block.querySelectorAll(':scope > div > div')];
  cells.forEach((cell) => {
    const els = cellElements(cell);
    const isContent = els.some((el) => isHeading(el) || (el.textContent.trim() && !el.querySelector('picture, img')));
    els.forEach((el) => {
      const pic = el.matches('picture, img') ? el : el.querySelector('picture, img');
      if (pic && !el.textContent.trim()) {
        if (!isContent && !bg.querySelector('picture, img')) {
          const img = pic.querySelector('img') || pic;
          img.dataset.parallaxImg = 'desktop';
          bg.append(pic);
        } else {
          graphic.append(el);
        }
      } else if (isHeading(el) && !title.children.length) {
        title.append(el);
      } else if (el.querySelector('a') || el.textContent.trim()) {
        const link = el.querySelector('a');
        if (link && !href) {
          href = link.getAttribute('href');
          const glass = link.classList.contains('secondary');
          link.replaceWith(...link.childNodes);
          if (glass) {
            // _link_ = the source's glass button look (the whole card stays the link)
            el.classList.remove('button-wrapper');
            const btn = div('btn btn-glass speed-bump-btn');
            btn.append(el);
            ctas.append(btn);
            return;
          }
          const textLink = div('text-link');
          const arrow = document.createElement('span');
          arrow.className = 'arrow';
          arrow.setAttribute('aria-hidden', 'true');
          arrow.innerHTML = `<span class="arrow-tail"></span>${ARROW_SVG}`;
          textLink.append(el, arrow);
          ctas.append(textLink);
        } else if (title.children.length && !link) {
          label.append(el);
        } else {
          title.append(el);
        }
      }
    });
  });
  bg.append(div('speed-bump-dim'));

  if (/^\s*“/.test(title.textContent)) title.classList.add('speed-bump-hanging');
  content.append(...[graphic, title, label, ctas].filter((n) => n.children.length));
  const box = div('speed-bump-box');
  box.append(buildShadow(), bg, content);

  const card = div('speed-bump-card');
  card.dataset.parallaxTrigger = '';
  if (href) {
    const link = document.createElement('a');
    link.className = 'speed-bump-link';
    link.href = href;
    link.append(box);
    card.append(link);
  } else {
    card.append(box);
  }
  block.replaceChildren(...[head, card].filter(Boolean));
}
