/**
 * Pricing card (source PricingCard_*) — template-slotted. Used on its own or built by the
 * pricing-overview block from each of its rows.
 *
 * Authored cells (classified by content, any order):
 * - head (first plain cell): the eyebrow paragraph and the plan name (paragraph or heading)
 * - price (next plain cell): the price paragraph, then optional context lines
 * - description (next plain cell): the plan summary paragraph
 * - details: the list title paragraph and the feature list; a nested list under a feature
 *   is its info tooltip (shown on the info button's hover / focus)
 * - CTA paragraph (**link** = white button); a link to an in-page action marker (`#…`, e.g.
 *   `#talk-with-sales`) is a button that triggers that action, not a navigation
 * - optional option cell: `highlight` (the featured plan)
 *
 * Variant `full` (source data-variant="full", the pricing page): the button sits under the
 * summary and a plain link paragraph (e.g. View all Features) is the card's foot link.
 *
 * @ew-exempt <p> option keyword `highlight` (config: read, never displayed)
 */

const INFO_SVG = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 16 17"'
  + ' aria-hidden="true" focusable="false"><path fill="#9195AE" fill-opacity="0.55" d="M8 6.5a1 1'
  + ' 0 1 0 0-2 1 1 0 0 0 0 2M8 7.5a.75.75 0 0 0-.75.75v3.5a.75.75 0 0 0 1.5 0v-3.5A.75.75 0 0 0'
  + ' 8 7.5"></path><path fill="#9195AE" fill-opacity="0.55" fill-rule="evenodd" d="M15 8.5a7 7 0'
  + ' 1 1-14 0 7 7 0 0 1 14 0M8 14A5.5 5.5 0 1 0 8 3a5.5 5.5 0 0 0 0 11" clip-rule="evenodd">'
  + '</path></svg>';

const ALL_SVG = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 12 12"'
  + ' aria-hidden="true" focusable="false"><path fill="#F1F4FF" fill-opacity="0.9"'
  + ' fill-rule="evenodd" d="m7.798 9.385-6.03-6.029a.78.78 0 0 1 1.104-1.103L8.899 8.28V4.365a.78'
  + '.78 0 1 1 1.56 0v5.8c0 .43-.35.78-.78.78h-5.8a.78.78 0 1 1 0-1.56z" clip-rule="evenodd">'
  + '</path></svg>';

let tipCount = 0;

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

function decorateList(list) {
  list.classList.add('pricing-card-list');
  [...list.children].forEach((li) => {
    li.classList.add('pricing-card-item');
    // the feature text runs inline (source item-text span): its leading text nodes are moved
    const text = document.createElement('span');
    text.className = 'pricing-card-item-text';
    while (li.firstChild && li.firstChild.nodeName !== 'UL') text.append(li.firstChild);
    li.prepend(text);
    const tip = li.querySelector(':scope > ul');
    if (!tip) return;
    tipCount += 1;
    tip.id = `pricing-card-tip-${tipCount}`;
    tip.classList.add('pricing-card-tip');
    tip.setAttribute('role', 'tooltip');
    const info = document.createElement('button');
    info.type = 'button';
    info.className = 'pricing-card-info';
    info.setAttribute('aria-describedby', tip.id);
    // the source names the info button by its tooltip (derived, the list item stays editable)
    info.setAttribute('aria-label', tip.textContent.trim());
    info.innerHTML = INFO_SVG;
    tip.before(info);
  });
}

/** A CTA linking an in-page action marker is a button for that action (EW6: href read). */
function decorateActionCta(link) {
  const href = link.getAttribute('href');
  const p = link.closest('p');
  const button = div(link.classList.contains('secondary') ? 'btn btn-glass' : 'btn btn-white');
  button.setAttribute('role', 'button');
  button.tabIndex = 0;
  link.replaceWith(...link.childNodes);
  p.classList.remove('button-wrapper');
  p.replaceWith(button);
  button.append(p);
  const run = () => {
    window.location.hash = href;
  };
  button.addEventListener('click', run);
  button.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      run();
    }
  });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .pricing-card-intro')) return;

  const eyebrow = div('pricing-card-eyebrow t-eyebrow');
  const title = div('pricing-card-title t-card-price');
  const priceRow = div('pricing-card-price-row');
  const price = div('pricing-card-price t-card-price');
  const context = div('pricing-card-context');
  const desc = div('pricing-card-desc t-body');
  const details = div('pricing-card-details');
  const detailsTitle = div('pricing-card-details-title t-eyebrow');
  const cta = div('pricing-card-cta');
  const rest = [];

  [...block.querySelectorAll(':scope > div > div')].forEach((cell) => {
    const els = cellElements(cell);
    const text = cell.textContent.trim().toLowerCase();
    if (text === 'highlight') {
      block.classList.add('highlight');
      cell.remove();
    } else if (els.some((el) => /^(UL|OL)$/.test(el.tagName))) {
      els.forEach((el) => {
        if (/^(UL|OL)$/.test(el.tagName)) {
          decorateList(el);
          details.append(el);
        } else {
          detailsTitle.append(el);
        }
      });
    } else if (els.length && els.every(isCtaParagraph)) {
      cta.append(...els);
    } else if (els.length) {
      rest.push(els);
    }
  });

  // plain cells in order: the head (eyebrow, plan name), the price (first line) with its
  // context lines, the summary
  const [headEls = [], priceEls = [], descEls = []] = rest;
  const nameEl = headEls.find(isHeading) || headEls[headEls.length - 1];
  headEls.forEach((el) => (el === nameEl ? title : eyebrow).append(el));
  priceEls.forEach((el, i) => (i === 0 ? price : context).append(el));
  // a paid amount (source: an inline figure) vs $0 / a word price (Free, Custom: a block)
  // (the full card draws $0 as an inline figure too)
  const amount = block.classList.contains('full') ? /^\s*[$€£]\s*\d/ : /^\s*[$€£]\s*[1-9]/;
  if (amount.test(price.textContent)) price.classList.add('is-amount');
  desc.append(...descEls);
  priceRow.append(...[price, context].filter((n) => n.children.length));

  const intro = div('pricing-card-intro');
  intro.append(...[priceRow, desc].filter((n) => n.children.length));
  details.prepend(...(detailsTitle.children.length ? [detailsTitle] : []));

  if (block.classList.contains('full')) {
    // full card (source data-variant="full"): the button sits in the intro, under the
    // summary; a plain link is the "all features" text link at the card foot
    const all = div('pricing-card-all');
    [...cta.querySelectorAll(':scope > p')].forEach((p) => {
      const link = p.querySelector('a');
      if (link && !link.classList.contains('button')) {
        link.insertAdjacentHTML('beforeend', ALL_SVG);
        all.append(p);
      }
    });
    if (cta.children.length) intro.append(cta);
    cta.querySelectorAll('a[href^="#"]').forEach(decorateActionCta);
    block.replaceChildren(...[eyebrow, title, intro, details, all]
      .filter((n) => n.children.length));
    return;
  }

  cta.querySelectorAll('a[href^="#"]').forEach(decorateActionCta);
  block.replaceChildren(...[eyebrow, title, intro, details, cta]
    .filter((n) => n.children.length));
}
