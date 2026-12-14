/**
 * Hero tube (source HeroTube_* + Tube_*) — template-slotted.
 *
 * Authored content (classified by content):
 * - first row: the centred lockup — the page heading (h1), body paragraph(s), CTA
 *   paragraphs (**link** = white, _link_ = glass)
 * - each further row: one tube — the wide tube image, then its small glass ball image
 *
 * The tubes are the source's decorative 3D renders, run across the page under the lockup.
 */

function div(className) {
  const el = document.createElement('div');
  if (className) el.className = className;
  return el;
}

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

export default function decorate(block) {
  if (block.querySelector(':scope > .hero-tube-inner')) return;

  const lockup = div('hero-tube-lockup');
  const title = div('hero-tube-title t-title1');
  const body = div('hero-tube-body');
  const buttons = div('hero-tube-buttons');
  const tubes = div('hero-tube-tubes');

  [...block.querySelectorAll(':scope > div')].forEach((row) => {
    const pics = [...row.querySelectorAll('picture, img')]
      .filter((p) => p.tagName === 'PICTURE' || !p.closest('picture'));
    const hasText = [...row.querySelectorAll('h1, h2, h3, h4, h5, h6, p')]
      .some((el) => el.textContent.trim());
    if (pics.length && !hasText) {
      const tube = div(`hero-tube-tube hero-tube-tube-${tubes.children.length + 1}`);
      const sizer = div('hero-tube-assets');
      pics.forEach((pic, i) => {
        const slot = div(i === 0 ? 'hero-tube-asset' : 'hero-tube-ball');
        const holder = pic.parentElement;
        slot.append(pic);
        if (holder && holder.tagName === 'P' && !holder.textContent.trim()) holder.remove();
        sizer.append(slot);
      });
      tube.append(sizer);
      tubes.append(tube);
      return;
    }
    [...row.children].forEach((cell) => {
      cellElements(cell).forEach((el) => {
        if (/^H[1-6]$/.test(el.tagName) && !title.children.length) title.append(el);
        else if (isCtaParagraph(el)) buttons.append(el);
        else if (el.textContent.trim()) body.append(el);
      });
    });
  });

  lockup.append(...[title, body, buttons].filter((n) => n.children.length));
  const grid = div('hero-tube-inner fio-grid');
  grid.append(lockup);
  tubes.setAttribute('aria-hidden', 'true');
  block.replaceChildren(grid, tubes);
}
