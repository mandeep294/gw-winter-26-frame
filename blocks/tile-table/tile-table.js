/**
 * Tile table (source TileTable_* + LogoTextItem_*) — reconstructive: a heading row opens a
 * group (its title); every following row is one tile of that group — an icon or logo image
 * and an optional label paragraph (a tile without a label is logo-only).
 *
 * The heading authored right before the block (default content) becomes the table header
 * over a keyline. From 768px an anchor list of the groups sits beside them, sticky, and
 * marks the group in view. The source tiles open a resource dialog whose content is not
 * part of the page: they are kept as the same, inert buttons.
 */

function div(className) {
  const el = document.createElement('div');
  if (className) el.className = className;
  return el;
}

const isHeading = (el) => /^H[1-6]$/.test(el.tagName);

/* the source's anchor ids: "tile-table-" + the title, lower-cased, spaces as hyphens */
const anchorId = (text) => `tile-table-${text.trim().toLowerCase().replace(/\s+/g, '-')}`;

function reabsorbHeader(block) {
  const wrapper = block.parentElement;
  const prev = wrapper && wrapper.previousElementSibling;
  if (!prev || !prev.classList.contains('default-content-wrapper')) return null;
  const heading = prev.querySelector('h1, h2, h3, h4, h5, h6');
  if (!heading) return null;
  const header = div('tile-table-header');
  const title = div('tile-table-title t-title3');
  title.append(heading);
  header.append(title, div('tile-table-keyline'));
  if (!prev.textContent.trim()) prev.remove();
  return header;
}

function buildTile(row) {
  const picture = row.querySelector('picture') || row.querySelector('img');
  const label = [...row.querySelectorAll('p')].find((p) => p.textContent.trim());
  if (!picture && !label) return null;
  const tile = document.createElement('button');
  tile.type = 'button';
  tile.className = 'tile-table-tile';
  if (picture) {
    const icon = div('tile-table-icon');
    icon.append(picture);
    tile.append(icon);
  }
  if (label) {
    label.classList.add('tile-table-label');
    tile.append(label);
  } else {
    tile.classList.add('is-icon-only');
    const img = picture.querySelector('img') || picture;
    if (img.alt) tile.setAttribute('aria-label', img.alt);
  }
  return tile;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .tile-table-inner')) return;

  const header = reabsorbHeader(block);
  const groups = [];
  [...block.children].forEach((row) => {
    const heading = row.querySelector('h1, h2, h3, h4, h5, h6');
    if (heading && isHeading(heading)) {
      const group = div('tile-table-group');
      group.id = anchorId(heading.textContent);
      const title = div('tile-table-group-title t-title6');
      title.append(heading);
      const items = div('tile-table-items');
      group.append(title, items);
      groups.push(group);
      return;
    }
    const tile = buildTile(row);
    if (!tile) return;
    if (!groups.length) {
      const group = div('tile-table-group');
      group.append(div('tile-table-items'));
      groups.push(group);
    }
    groups[groups.length - 1].querySelector('.tile-table-items').append(tile);
  });

  const nav = div('tile-table-nav');
  const navItems = div('tile-table-nav-items');
  const links = groups.filter((g) => g.id).map((g) => {
    const a = document.createElement('a');
    a.className = 'tile-table-nav-item t-body';
    a.href = `#${g.id}`;
    a.textContent = g.querySelector('.tile-table-group-title').textContent.trim();
    navItems.append(a);
    return a;
  });
  nav.append(navItems);

  const list = div('tile-table-groups');
  list.append(...groups);
  const inner = div('tile-table-inner fio-grid');
  inner.append(...[header, nav, list].filter(Boolean));
  block.replaceChildren(inner);

  // the anchor of the group in view is the active one (source TileTable_active)
  if (links.length && 'IntersectionObserver' in window) {
    const setActive = (id) => links.forEach((a) => {
      a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`);
    });
    setActive(groups[0].id);
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e) => setActive(e.target.id));
    }, { rootMargin: '-30% 0px -60% 0px' });
    groups.forEach((g) => g.id && io.observe(g));
  }
}
