/**
 * Hero image wall (source HeroImageWall_*) — reconstructive: the first row holds the
 * page heading (h1) and its body paragraph(s); every further row holds one wall image,
 * in the source order.
 *
 * The images form a scattered wall of rounded 4:3 tiles behind the centred lockup.
 * Their places are the source's, measured at scroll 0 (x from the block's centre, y from
 * its top): one table from 768px (scaled at 768–1239px), one for phones, where the source
 * shows only images 7–19. The source's scroll-driven drift is not reproduced (the wall
 * holds its first frame).
 */

// [x, y] per image, measured on the source at 1440px (tile 344×258)
const WALL = [
  [-1280, 6], [-1280, 288], [-912, -204], [-912, 78], [-912, 360], [-912, 642], [-912, 924],
  [-544, -382], [-544, -100], [-544, 751], [-544, 1034], [-176, -487], [-176, -205],
  [-176, 846], [-176, 1128], [192, -330], [192, -48], [192, 783], [192, 1065], [560, -183],
  [560, 99], [560, 381], [560, 663], [560, 945], [928, -99], [928, 183], [928, 465],
];

// [x, y] per image on phones, measured at 360px (tile 157×118); null = hidden
const WALL_PHONE = [
  null, null, null, null, null, null, [-417, 620], [-248, 3], [-248, 132], [-248, 629],
  [-248, 759], [-79, -55], [-79, 74], [-79, 681], [-79, 811], [90, 32], [90, 161], [90, 646],
  [90, 776],
];

function div(className) {
  const el = document.createElement('div');
  if (className) el.className = className;
  return el;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .hero-image-wall-inner')) return;

  const lockup = div('hero-image-wall-lockup');
  const title = div('hero-image-wall-title t-title1');
  const body = div('hero-image-wall-body t-body-medium');
  const wall = div('hero-image-wall-wall');
  wall.setAttribute('aria-hidden', 'true');

  let index = 0;
  [...block.children].forEach((row) => {
    const picture = row.querySelector('picture') || row.querySelector('img');
    if (picture && !row.querySelector('h1, h2, h3, h4, h5, h6')) {
      const tile = div('hero-image-wall-tile');
      const at = WALL[index] || WALL[index % WALL.length];
      tile.style.setProperty('--x', at[0]);
      tile.style.setProperty('--y', at[1]);
      const phone = WALL_PHONE[index];
      if (phone) {
        tile.style.setProperty('--mx', phone[0]);
        tile.style.setProperty('--my', phone[1]);
        tile.classList.add('on-phone');
      }
      const img = picture.querySelector('img') || picture;
      img.loading = 'eager';
      tile.append(picture);
      wall.append(tile);
      index += 1;
      return;
    }
    row.querySelectorAll(':scope > div > *').forEach((el) => {
      if (/^H[1-6]$/.test(el.tagName)) title.append(el);
      else if (el.textContent.trim()) body.append(el);
    });
  });

  lockup.append(...[title, body].filter((n) => n.children.length));
  const content = div('hero-image-wall-content fio-grid');
  content.append(lockup);
  const inner = div('hero-image-wall-inner');
  inner.append(wall, content);
  block.replaceChildren(inner);
}
