/**
 * Logo wall (source LogoWall_*) — reconstructive: one row per logo image, any number.
 *
 * The authored logos form one set; two presentational copies follow it (aria-hidden,
 * EW4) so the row scrolls as a seamless marquee at ~175 px/s (paused for
 * prefers-reduced-motion). A logo is drawn at its intrinsic size (the SVG's
 * width/height), three quarters of it below 768px. Variant `compact`: plain module
 * spacers (the landing hero section); `under-wall`: the row under the customers hero image
 * wall (the wall's spacer above, the rounded-bottom padding below).
 */

const SPEED = 175; // px per second, observed on the source row
const COPIES = 2;

function stripInstrumentation(el) {
  el.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  el.removeAttribute('data-prose-index');
  return el;
}

function sizeLogo(li, img) {
  const apply = (w, h) => {
    if (!w || !h) return;
    li.style.setProperty('--w', `${w}px`);
    li.style.setProperty('--h', `${h}px`);
  };
  const w = parseFloat(img.getAttribute('width'));
  const h = parseFloat(img.getAttribute('height'));
  if (w && h) {
    apply(w, h);
    return;
  }
  const fromNatural = () => apply(img.naturalWidth, img.naturalHeight);
  if (img.complete) fromNatural();
  else img.addEventListener('load', fromNatural, { once: true });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .logo-wall-inner')) return;

  const inner = document.createElement('div');
  inner.className = 'logo-wall-inner fio-grid';
  const viewport = document.createElement('div');
  viewport.className = 'logo-wall-viewport';
  const track = document.createElement('div');
  track.className = 'logo-wall-track';
  const set = document.createElement('ul');
  set.className = 'logo-wall-set';

  [...block.querySelectorAll('picture, img')].forEach((node) => {
    if (node.tagName === 'IMG' && node.closest('picture')) return;
    const li = document.createElement('li');
    li.className = 'logo-wall-logo';
    li.append(node);
    const img = node.tagName === 'IMG' ? node : node.querySelector('img');
    if (img) {
      img.loading = 'eager';
      sizeLogo(li, img);
    }
    set.append(li);
  });

  track.append(set);
  for (let i = 0; i < COPIES; i += 1) {
    const copy = stripInstrumentation(set.cloneNode(true));
    copy.setAttribute('aria-hidden', 'true');
    copy.querySelectorAll('img').forEach((img) => {
      img.alt = '';
    });
    track.append(copy);
  }
  viewport.append(track);
  inner.append(viewport);
  block.replaceChildren(inner);

  const pace = () => {
    const period = set.offsetWidth + (parseFloat(getComputedStyle(set).marginRight) || 0);
    if (period > 0) track.style.setProperty('--logo-wall-duration', `${period / SPEED}s`);
  };
  if (window.ResizeObserver) new ResizeObserver(pace).observe(set);
  else pace();
}
