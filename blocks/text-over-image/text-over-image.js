/**
 * Text over image (source TextOverImage_*) — template-slotted.
 *
 * Authored content (classified by content, any row order):
 * - one or two images: the first is the desktop image (768px+), a second one the
 *   mobile image; one image serves every width
 * - the lockup: an eyebrow paragraph before the heading, the heading, body paragraph(s)
 */

function div(className) {
  const el = document.createElement('div');
  if (className) el.className = className;
  return el;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .text-over-image-inner')) return;

  const media = div('text-over-image-media');
  const pictures = [...block.querySelectorAll('picture')];
  if (!pictures.length) block.querySelectorAll('img').forEach((img) => pictures.push(img));
  pictures.forEach((pic, i) => {
    const slot = div('text-over-image-image');
    if (pictures.length > 1) {
      slot.classList.add(i === 0 ? 'text-over-image-desktop' : 'text-over-image-mobile');
    }
    const holder = pic.parentElement;
    slot.append(pic);
    if (holder && holder.tagName === 'P' && !holder.children.length) holder.remove();
    media.append(slot);
  });
  media.append(div('text-over-image-dim'));

  const lockup = div('lockup lockup-cols-8');
  let eyebrow;
  let title;
  let body;
  [...block.querySelectorAll(':scope > div > div')].forEach((cell) => {
    if (!cell.children.length && cell.textContent.trim()) {
      const p = document.createElement('p');
      p.append(...cell.childNodes);
      cell.append(p);
    }
    [...cell.children].forEach((el) => {
      if (/^H[1-6]$/.test(el.tagName) && !title) {
        title = div('lockup-title t-title2');
        title.append(el);
      } else if (!el.textContent.trim() && !el.querySelector('a')) {
        // empty paragraph: nothing to render
      } else if (!title) {
        if (!eyebrow) eyebrow = div('lockup-eyebrow t-eyebrow');
        eyebrow.append(el);
      } else {
        if (!body) body = div('lockup-body');
        body.append(el);
      }
    });
  });
  lockup.append(...[eyebrow, title, body].filter(Boolean));

  const inner = div('text-over-image-inner fio-grid');
  inner.append(lockup);
  block.replaceChildren(inner, media);
}
