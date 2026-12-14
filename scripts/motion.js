/*
 * Scroll-linked motion of the shared canon (source PageSection reveal/cover and
 * SingleImageMediaContainer parallax), lifted by observation of the source runtime.
 *
 * - Sections with Motion `revealed` rise from -startY to 0, `covering` ones settle from
 *   +startY to 0, while their top travels from the viewport bottom to the viewport top
 *   (eased, power2). startY is the --parallax-start-y token (0 below 768px).
 * - Images marked [data-parallax-img] (value `desktop` = 768px and up only) drift up by
 *   8rem (4rem on phones) while their [data-parallax-trigger] ancestor (else the
 *   parent) travels from the viewport bottom to off the top.
 */
const SECTION_SEL = 'main > .section:is(.revealed, .covering, [data-motion])';

function rootPx() {
  return parseFloat(getComputedStyle(document.documentElement).fontSize) || 10;
}

function toPx(value) {
  const v = String(value).trim();
  return (v.endsWith('rem') ? parseFloat(v) * rootPx() : parseFloat(v)) || 0;
}

function startY() {
  return toPx(getComputedStyle(document.documentElement).getPropertyValue('--parallax-start-y'));
}

/** Document top of an element, ignoring its own transform. */
function layoutTop(el) {
  let top = 0;
  let node = el;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent;
  }
  return top;
}

export default function initMotion() {
  const desktop = window.matchMedia('(width >= 768px)');
  let ticking = false;

  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    const s = startY();
    document.querySelectorAll(SECTION_SEL).forEach((sec) => {
      const motion = sec.dataset.motion || (sec.classList.contains('revealed') ? 'revealed' : 'covering');
      if (motion !== 'revealed' && motion !== 'covering') return;
      const isRevealed = motion === 'revealed';
      const top = layoutTop(sec) - window.scrollY + (isRevealed ? 20 : 0);
      const p = Math.min(1, Math.max(0, (vh - top) / vh));
      const off = s * (1 - p) * (1 - p);
      sec.style.transform = `translateY(${isRevealed ? -off : off}px)`;
    });
    document.querySelectorAll('[data-parallax-img]').forEach((img) => {
      if (img.dataset.parallaxImg === 'desktop' && !desktop.matches) {
        img.style.transform = '';
        return;
      }
      const trigger = img.closest('[data-parallax-trigger]') || img.parentElement;
      const r = trigger.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      img.style.transform = `translateY(${-(desktop.matches ? 8 : 4) * rootPx() * p}px)`;
    });
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
  return update;
}
