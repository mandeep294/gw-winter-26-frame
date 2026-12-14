/**
 * FAQ (source Faq_* / AccordionItem_* / FaqItem_*) — reconstructive: one row per item,
 * question cell (a heading or paragraph) + answer cell (paragraphs, lists, links).
 * A two-cell-less item falls back to "first element = question, the rest = answer".
 *
 * Title: the heading authored as default content right before the block is moved into
 * the block (EW8); a Shift+Enter line break in it shows from 768px up.
 *
 * EW7: the question stays the authored heading; its text sits in a focusable
 * role="button" span with the chevron (no <button> hosts authored text).
 */

const CHEVRON_SVG = '<svg viewBox="0 0 9 6" aria-hidden="true" focusable="false">'
  + '<path fill="#fff" fill-rule="evenodd" d="M4.75 5.75a.75.75 0 0 1-.53-.22l-3.5-3.5A.75.75'
  + ' 0 0 1 1.78.97l2.97 2.97L7.72.97a.75.75 0 0 1 1.06 1.06l-3.5 3.5a.75.75 0 0 1-.53.22"'
  + ' clip-rule="evenodd"></path></svg>';

let faqCount = 0;

function div(className) {
  const el = document.createElement('div');
  if (className) el.className = className;
  return el;
}

function cellElements(cell) {
  if (!cell.children.length && cell.textContent.trim()) {
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    cell.append(p);
  }
  return [...cell.children];
}

/** Text of a heading sits in a span, as in the source (h2 > span, h3 > button). */
function spanWrap(el) {
  if (!/^H[1-6]$/.test(el.tagName) || el.querySelector(':scope > span:only-child')) return el;
  const span = document.createElement('span');
  span.append(...el.childNodes);
  el.append(span);
  return el;
}

/**
 * The editor drops the space before an authored <br>; where the break is hidden (phones)
 * the words would run together, so a space is put back before each break.
 */
function spaceBeforeBreaks(el) {
  el.querySelectorAll('br').forEach((br) => {
    const prev = br.previousSibling;
    if (prev && prev.nodeType === Node.TEXT_NODE && !/\s$/.test(prev.textContent)) {
      prev.textContent += ' ';
    }
  });
}

function reabsorbTitle(block) {
  const wrapper = block.parentElement;
  const prev = wrapper && wrapper.previousElementSibling;
  if (!prev || !prev.classList.contains('default-content-wrapper')) return null;
  const title = div('faq-title t-title3');
  title.append(...[...prev.children].map(spanWrap));
  spaceBeforeBreaks(title);
  prev.remove();
  return title;
}

function toggle(item, open) {
  const trigger = item.querySelector('.accordion-item-trigger');
  const panel = item.querySelector('.accordion-item-panel');
  item.classList.toggle('is-open', open);
  if (trigger) trigger.setAttribute('aria-expanded', String(open));
  panel.style.height = open ? `${panel.scrollHeight}px` : '0px';
}

/**
 * The question's text moves into a trigger span inside the authored heading (source:
 * h3 > button); the span, not a <button>, takes focus and clicks (EW7), the chevron
 * sits beside the text.
 */
function buildTrigger(question, id) {
  const heading = question.find((el) => /^H[1-6]$/.test(el.tagName)) || question[0];
  if (!heading) return null;
  const trigger = document.createElement('span');
  trigger.className = 'accordion-item-trigger';
  trigger.id = `${id}-q`;
  trigger.setAttribute('role', 'button');
  trigger.tabIndex = 0;
  trigger.setAttribute('aria-expanded', 'false');
  trigger.setAttribute('aria-controls', `${id}-panel`);
  trigger.append(...heading.childNodes);
  const icon = document.createElement('span');
  icon.className = 'accordion-item-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.innerHTML = CHEVRON_SVG;
  trigger.append(icon);
  heading.append(trigger);
  return trigger;
}

function buildItem(row, index) {
  faqCount += 1;
  const id = `faq-${faqCount}-${index}`;
  const cells = [...row.children];
  let question = [];
  let answer = [];
  if (cells.length >= 2) {
    question = cellElements(cells[0]);
    answer = cells.slice(1).flatMap(cellElements);
  } else if (cells.length === 1) {
    const els = cellElements(cells[0]);
    [question, answer] = [els.slice(0, 1), els.slice(1)];
  }

  const item = div('accordion-item');
  const header = div('accordion-item-header t-title6');
  header.append(...question);
  const trigger = buildTrigger(question, id);

  const panel = div('accordion-item-panel');
  panel.id = `${id}-panel`;
  panel.setAttribute('role', 'region');
  if (trigger) panel.setAttribute('aria-labelledby', trigger.id);
  const body = div('accordion-item-body');
  body.append(...answer);
  panel.append(body);

  const onToggle = () => toggle(item, !item.classList.contains('is-open'));
  header.addEventListener('click', onToggle);
  if (trigger) {
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onToggle();
      }
    });
  }
  item.append(header, panel);
  return item;
}

export default function decorate(block) {
  if (block.querySelector(':scope > .faq-inner')) return;
  const inner = div('faq-inner fio-grid');
  const title = reabsorbTitle(block);
  const items = div('faq-items');
  [...block.children].forEach((row, i) => {
    if (row.textContent.trim()) items.append(buildItem(row, i + 1));
  });
  if (title) inner.append(title);
  inner.append(items);
  block.replaceChildren(inner);
}
