/**
 * Feature card (source FeatureCard_*, the bento card) — template-slotted. Used on its own
 * or built by the bentos block from each of its rows.
 *
 * Authored content (any cell order, classified by content):
 * - the card heading and its body paragraph(s)
 * - one or two images: two = a background screen with a glass-framed foreground screen
 *   over it; one = a background screen bleeding off the card bottom, or, with the option
 *   `framed`, a framed foreground screen (icon-style card)
 * - an icon paragraph (`:icon:` span) before the heading: the card's accent glyph
 * - optional option cell: `framed`, `tout` (source ToutCard: icon + text on a flat card,
 *   no media), `fit` / `tall` / `short` (a background screen sized like the source
 *   backgroundSize: it ends above the text instead of running under it);
 *   comma-separated, layout words for the bentos grid (`span-N`, `rows-N`)
 *   are ignored here; `stat` (source StatsCard: an optional logo image, the statistic
 *   heading drawn large and its label, top-aligned on a flat card, no media)
 *
 * @ew-exempt <p> option keywords (config: read, never displayed)
 */

const SHADOW_PARTS = [
  ['bottom', ['bottom-left', 'bottom-middle', 'bottom-right']],
  ['right', ['top-right', 'middle-right']],
];

const OPTIONS = ['framed', 'large', 'tout', 'fit', 'tall', 'short', 'stat'];
const isOptionWord = (w) => OPTIONS.includes(w) || /^(span|rows)-\d+$/.test(w);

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

function cellElements(cell) {
  if (!cell.children.length && cell.textContent.trim()) {
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    cell.append(p);
  }
  return [...cell.children];
}

/** Image load fade (source Image_animated: opacity 0 → 1 over .4s once loaded). */
function fadeIn(img) {
  img.classList.add('img-fade');
  const done = () => img.classList.add('is-loaded');
  if (img.complete && img.naturalWidth) done();
  else {
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  }
}

export default function decorate(block) {
  if (block.querySelector(':scope > .feature-card-card')) return;

  const text = div('feature-card-text');
  const title = div('feature-card-title t-title6');
  const body = div('feature-card-body t-body');
  const icon = div('feature-card-icon');
  const pictures = [];
  const options = [];

  [...block.querySelectorAll(':scope > div > div')].forEach((cell) => {
    cellElements(cell).forEach((el) => {
      const pic = el.matches('picture, img') ? el : el.querySelector('picture, img');
      const word = el.textContent.trim().toLowerCase();
      const words = word.split(/\s*,\s*/);
      if (el.querySelector('.icon') && !el.textContent.trim()) {
        icon.append(el);
      } else if (pic && !el.textContent.trim()) {
        pictures.push(pic);
        if (el !== pic) el.remove();
      } else if (word && words.every(isOptionWord)) {
        options.push(...words.filter((w) => OPTIONS.includes(w)));
        el.remove();
      } else if (/^H[1-6]$/.test(el.tagName) && !title.children.length) {
        title.append(el);
      } else if (el.textContent.trim()) {
        body.append(el);
      }
    });
  });
  if (options.includes('stat')) {
    const logo = div('feature-card-logo');
    logo.append(...pictures.splice(0));
    title.className = 'feature-card-title feature-card-stat';
    body.className = 'feature-card-body feature-card-label';
    text.append(...[logo, title, body].filter((n) => n.children.length));
    const card = div('feature-card-card stat');
    card.append(text);
    block.replaceChildren(buildShadow(), card);
    return;
  }
  text.append(...[icon, title, body].filter((n) => n.children.length));

  const media = div('feature-card-media');
  let kind = 'bg';
  if (pictures.length > 1) kind = 'bg-fg';
  else if (options.includes('framed')) kind = 'fg-framed';
  if (!pictures.length) kind = 'text';
  if (options.includes('tout')) kind = 'tout';

  if (kind === 'bg' || kind === 'bg-fg') {
    const bg = div('feature-card-bg');
    bg.append(pictures[0]);
    media.append(bg);
  }
  if (kind === 'bg-fg' || kind === 'fg-framed') {
    const fg = div('feature-card-fg');
    fg.append(buildShadow());
    const pic = kind === 'bg-fg' ? pictures[1] : pictures[0];
    if (kind === 'bg-fg') {
      const glass = div('glass');
      const content = div('glass-content');
      content.append(pic);
      glass.append(content);
      fg.append(glass);
    } else {
      const clip = div('feature-card-fg-clip');
      clip.append(pic);
      fg.append(clip);
    }
    media.append(fg);
  }
  media.querySelectorAll('.feature-card-fg img').forEach(fadeIn);

  const card = div(`feature-card-card ${kind}`);
  ['fit', 'tall', 'short'].filter((o) => options.includes(o)).forEach((o) => card.classList.add(`size-${o}`));
  if (options.includes('large')) card.classList.add('fg-large');
  card.append(text);
  if (pictures.length) card.append(media);
  block.replaceChildren(buildShadow(), card);
}
