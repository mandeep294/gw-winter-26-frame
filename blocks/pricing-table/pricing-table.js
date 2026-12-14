/**
 * Pricing table (source PricingTable_*) — reconstructive: the compare-plans table.
 *
 * Authored rows (classified by content):
 * - the title: a one-cell row holding the h2 (a line break in it shows from 768px)
 * - the plans: one cell per plan after an empty first cell — the plan name, the price line
 *   and the CTA paragraph (_link_ = glass button)
 * - a category: a one-cell row holding an h3 (an accordion, open by default)
 * - a feature: the feature name, then one value per plan: text, `✓` (included, drawn as the
 *   check mark) or `—` (not included, the dash)
 * - the notes: a one-cell row of plain paragraphs (footnotes under the table)
 *
 * Desktop (768px+) shows the plan columns (the authored nodes); phones show one plan at a
 * time, chosen in a plan switcher — the phone slides and the CTA bar are presentational
 * copies (EW4). The header sticks under the viewport top while the table scrolls (source
 * isStuck) and steps below the site header when that shows; the phone CTA bar slides up
 * while the table is in view.
 */

const CHEVRON = '<svg class="pricing-table-cat-icon" viewBox="0 0 9 6" aria-hidden="true">'
  + '<path fill="#fff" fill-rule="evenodd" d="M4.75 5.75a.75.75 0 0 1-.53-.22l-3.5-3.5A.75.75 0'
  + ' 0 1 1.78.97l2.97 2.97L7.72.97a.75.75 0 0 1 1.06 1.06l-3.5 3.5a.75.75 0 0 1-.53.22"'
  + ' clip-rule="evenodd"></path></svg>';
const CHECK = '<svg class="pricing-table-check" fill="none" viewBox="0 0 19 18" aria-hidden="true">'
  + '<path fill="#fff" fill-rule="evenodd" d="M9.458.25a8.75 8.75 0 1 0 0 17.5 8.75 8.75 0 0 0 0-'
  + '17.5m3.655 7.405a.75.75 0 0 0-1.06-1.06L8.416 10.23 6.863 8.678a.75.75 0 0 0-1.06 1.06l2.083'
  + ' 2.084a.75.75 0 0 0 1.06 0z" clip-rule="evenodd"></path></svg>';

function el(tag, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

/** A presentational copy carries no editor instrumentation (EW4). */
function copyOf(node) {
  const copy = node.cloneNode(true);
  copy.querySelectorAll('[data-prose-index], [data-image-index], [id]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
    n.removeAttribute('id');
  });
  if (copy.removeAttribute) copy.removeAttribute('data-prose-index');
  return copy;
}

const plainText = (node) => node.textContent.replace(/\s+/g, ' ').trim();

/** The cell's paragraphs (a bare-text cell is wrapped in one, as the editor does). */
function paragraphs(cell) {
  if (!cell.children.length && cell.textContent.trim()) {
    const p = el('p');
    p.append(...cell.childNodes);
    cell.append(p);
  }
  return [...cell.children];
}

/**
 * A value: its authored paragraph, kept; `✓` keeps its text for screen readers and draws
 * the check mark, `—` draws the dash figure.
 */
function decorateValue(cell) {
  const els = paragraphs(cell);
  const t = plainText(cell);
  const box = el('div');
  box.setAttribute('aria-hidden', 'true');
  box.append(...els);
  if (t === '✓') {
    const p = els[0];
    const sr = el('span', 'visually-hidden');
    sr.append(...p.childNodes);
    p.append(sr);
    p.insertAdjacentHTML('beforeend', CHECK);
    p.classList.add('pricing-table-value-check');
    return { box, label: 'Check Mark' };
  }
  if (t === '—' || t === '-') {
    els[0].classList.add('pricing-table-dash', 't-label');
    return { box, label: 'Dash' };
  }
  return { box, label: t };
}

function parse(block) {
  const data = {
    title: null, plans: [], cats: [], notes: [],
  };
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const heading = row.querySelector('h1, h2, h3, h4, h5, h6');
    if (cells.length === 1 && heading && !data.title && /^H[12]$/.test(heading.tagName)) {
      data.title = heading;
    } else if (cells.length === 1 && heading) {
      data.cats.push({ title: heading, rows: [] });
    } else if (cells.length > 2 && cells.slice(1).some((c) => c.querySelector('a'))) {
      data.plans = cells.filter((c) => c.textContent.trim()).map((c) => {
        const ps = paragraphs(c);
        const cta = ps.find((p) => p.querySelector('a'));
        const texts = ps.filter((p) => p !== cta);
        return { name: texts[0], price: texts[1], cta };
      });
    } else if (cells.length > 1) {
      if (!data.cats.length) data.cats.push({ title: null, rows: [] });
      data.cats[data.cats.length - 1].rows.push({ feature: cells[0], values: cells.slice(1) });
    } else if (cells.length === 1) {
      data.notes.push(...paragraphs(cells[0]));
    }
  });
  return data;
}

/** The category heading holds its accordion button (the authored h3 stays the heading). */
function catHeading(heading, panelId) {
  heading.classList.add('pricing-table-cat-heading');
  const btn = el('button', 'pricing-table-cat-title t-body-medium');
  btn.type = 'button';
  btn.setAttribute('aria-expanded', 'true');
  btn.setAttribute('aria-controls', panelId);
  const label = el('span');
  label.append(...heading.childNodes);
  btn.append(label);
  btn.insertAdjacentHTML('beforeend', CHEVRON);
  heading.append(btn);
  return heading;
}

/** Desktop category: the authored nodes, one row per feature with every plan's value. */
function desktopCat(cat, index, selected) {
  const box = el('div', 'pricing-table-cat pricing-table-cat-desktop is-open');
  const features = el('div', 'pricing-table-features');
  features.id = `pricing-table-features-${index}`;
  cat.rows.forEach((r) => {
    const row = el('div', 'pricing-table-row');
    const feature = el('div', 'pricing-table-feature t-body');
    const name = el('div', 'pricing-table-feature-name');
    name.append(...paragraphs(r.feature));
    const mobile = el('div', 'pricing-table-mobile-value');
    feature.append(name, mobile);
    const limits = el('div', 'pricing-table-limits');
    r.values.forEach((v) => {
      const { box: value, label } = decorateValue(v);
      const limit = el('div', 'pricing-table-limit t-body');
      limit.setAttribute('aria-label', label);
      limit.append(value);
      limits.append(limit);
    });
    const own = limits.children[selected];
    if (own) mobile.append(...copyOf(own.firstChild).childNodes);
    row.append(feature, limits);
    features.append(row);
  });
  if (cat.title) box.append(catHeading(cat.title, features.id));
  box.append(features);
  return box;
}

/** Phone category of one plan: a copy of the desktop one, the plan's value shown per row. */
function mobileCat(desktop, plan, index) {
  const box = copyOf(desktop);
  box.classList.remove('pricing-table-cat-desktop');
  const features = box.querySelector('.pricing-table-features');
  features.id = `pricing-table-features-${plan}-${index}`;
  const btn = box.querySelector('.pricing-table-cat-title');
  if (btn) btn.setAttribute('aria-controls', features.id);
  box.querySelectorAll('.pricing-table-row').forEach((row) => {
    const limits = row.querySelector('.pricing-table-limits');
    const own = limits.children[plan];
    const value = row.querySelector('.pricing-table-mobile-value');
    if (own) value.replaceChildren(...own.firstChild.cloneNode(true).childNodes);
  });
  return box;
}

/** An open panel carries its measured integer height (source); a hidden one is left as is. */
function fitCat(cat) {
  const f = cat.querySelector('.pricing-table-features');
  if (!cat.classList.contains('is-open') || !cat.getClientRects().length) return;
  f.style.height = 'auto';
  f.style.height = `${f.scrollHeight}px`;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .pricing-table-container')) return;
  const data = parse(block);
  const selected = Math.min(1, Math.max(0, data.plans.length - 1));
  block.id = block.id || 'pricing-table';
  block.style.setProperty('--plan', selected);

  const container = el('div', 'pricing-table-container fio-grid');
  const header = el('div', 'pricing-table-header');
  const heading = el('div', 'pricing-table-heading');
  if (data.title) {
    data.title.classList.add('pricing-table-title', 't-title2');
    // the editor drops the space before the <br>, hidden on phones: put it back
    data.title.querySelectorAll('br').forEach((br) => {
      const prev = br.previousSibling;
      if (prev && prev.nodeType === Node.TEXT_NODE && !/\s$/.test(prev.textContent)) {
        prev.textContent += ' ';
      }
    });
    heading.append(data.title);
  }
  const plans = el('div', 'pricing-table-plans');
  const track = el('ul', 'pricing-table-switch-track');
  const sticky = el('div', 'pricing-table-sticky-cta');
  const stickyTrack = el('div', 'pricing-table-sticky-track');
  data.plans.forEach((p, i) => {
    const plan = el('div', 'pricing-table-plan');
    if (p.name) p.name.classList.add('pricing-table-plan-title', 't-title4');
    if (p.price) p.price.classList.add('pricing-table-plan-price', 't-title4');
    plan.append(...[p.name, p.price].filter(Boolean));
    if (p.cta) {
      const a = p.cta.querySelector('a');
      a.className = 'btn btn-glass pricing-table-plan-btn';
      p.cta.className = 'pricing-table-plan-cta';
      plan.append(p.cta);
      const slide = el('div', 'pricing-table-cta-slide');
      const copy = copyOf(a);
      copy.className = 'btn btn-glass pricing-table-sticky-btn';
      slide.append(copy);
      stickyTrack.append(slide);
    }
    plans.append(plan);
    const li = el('li', 'pricing-table-switch-slide');
    const b = el('button', 'btn btn-glass pricing-table-switch-btn');
    b.type = 'button';
    b.dataset.plan = i;
    if (i === selected) b.classList.add('is-selected');
    const label = el('span');
    const t = el('span', 'pricing-table-switch-title');
    t.textContent = p.name ? plainText(p.name) : '';
    label.append(t, ` ${p.price ? plainText(p.price) : ''}`);
    b.append(label);
    li.append(b);
    track.append(li);
  });
  sticky.append(stickyTrack);
  const sw = el('div', 'pricing-table-switch');
  const swInner = el('div', 'pricing-table-switch-inner');
  swInner.append(track);
  sw.append(swInner);
  header.append(heading, plans, sw);

  const body = el('div', 'pricing-table-body');
  const desktop = data.cats.map((c, k) => desktopCat(c, k, selected));
  const slides = el('ul', 'pricing-table-slides');
  data.plans.forEach((_, i) => {
    const li = el('li', 'pricing-table-slide');
    li.dataset.plan = i;
    if (i === selected) li.classList.add('is-active');
    desktop.forEach((d, k) => li.append(mobileCat(d, i, k)));
    slides.append(li);
  });
  body.append(slides, ...desktop);
  if (data.notes.length) {
    const notes = el('div', 'pricing-table-disclaimers');
    data.notes.forEach((p) => {
      p.classList.add('pricing-table-disclaimer', 't-footnote');
      notes.append(p);
    });
    body.append(notes);
  }
  container.append(header, body);
  block.replaceChildren(container);
  if (data.plans.length) {
    sticky.style.setProperty('--plan', selected);
    document.body.append(sticky);
  }

  // category accordions: the open panel carries its measured integer height (source)
  const cats = [...block.querySelectorAll('.pricing-table-cat')];
  const fitSlides = () => {
    const active = slides.querySelector('.pricing-table-slide.is-active');
    if (!active || getComputedStyle(slides).display === 'none' || !slides.getClientRects().length) {
      slides.style.height = '';
      return;
    }
    slides.style.height = `${active.scrollHeight}px`;
  };
  cats.forEach((cat) => {
    const btn = cat.querySelector('.pricing-table-cat-title');
    const f = cat.querySelector('.pricing-table-features');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const open = !cat.classList.contains('is-open');
      if (!open) {
        f.style.height = `${f.scrollHeight}px`;
        f.getBoundingClientRect();
      }
      cat.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      f.style.height = open ? `${f.scrollHeight}px` : '0px';
      fitSlides();
    });
  });
  const fitAll = () => {
    cats.forEach(fitCat);
    fitSlides();
  };
  requestAnimationFrame(fitAll);
  window.addEventListener('resize', fitAll);
  // the section is hidden while it loads: measure again once it has a size
  let lastWidth = 0;
  new ResizeObserver(([entry]) => {
    const w = Math.round(entry.contentRect.width);
    if (!w || w === lastWidth) return;
    lastWidth = w;
    fitAll();
  }).observe(block);
  if (document.fonts) document.fonts.ready.then(fitAll);

  // plan switcher (phones): the chosen plan centres, its slide and its CTA show
  const setPlan = (i) => {
    block.style.setProperty('--plan', i);
    sticky.style.setProperty('--plan', i);
    block.querySelectorAll('.pricing-table-switch-btn')
      .forEach((b) => b.classList.toggle('is-selected', +b.dataset.plan === i));
    slides.querySelectorAll('.pricing-table-slide')
      .forEach((s) => s.classList.toggle('is-active', +s.dataset.plan === i));
    fitSlides();
  };
  block.querySelectorAll('.pricing-table-switch-btn')
    .forEach((b) => b.addEventListener('click', () => setPlan(+b.dataset.plan)));

  // stuck header + sticky CTA bar (source isStuck / isDesktopNavigationShowing / sticky)
  const onScroll = () => {
    const r = container.getBoundingClientRect();
    const stuck = r.top < 0;
    header.classList.toggle('is-stuck', stuck);
    const nav = document.querySelector('.site-header-wrapper');
    const navBottom = nav ? Math.max(0, nav.getBoundingClientRect().bottom) : 0;
    const showing = stuck && navBottom > 0;
    header.classList.toggle('is-nav-showing', showing);
    header.style.transform = showing ? `translateY(${navBottom}px)` : '';
    sticky.classList.toggle('is-sticky', stuck && r.bottom > 0);
  };
  window.addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
  onScroll();
}
