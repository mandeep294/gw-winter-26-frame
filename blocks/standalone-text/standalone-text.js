/**
 * Standalone text (source StandaloneText_* / allLockup) — template-slotted text lockup
 * on its own (no media, no repeat group): eyebrow paragraph(s) before the heading, the
 * heading, then body paragraphs and CTA paragraphs (**link** = white, _link_ = glass).
 * A heading that opens with “ is a pull quote: the paragraphs after it are its
 * attribution label (name, then the role in italics).
 *
 * Variants: `center` (centred over 12 columns; default left on 8),
 * `revealed` (extra top room: the section slides out from under the one above),
 * `covered` (extra bottom room pulled under the next, covering section),
 * `title-2` (heading on the title2 step), `body-medium` (body on the bodyMedium step).
 */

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

/**
 * `quote-display`: the source sets its display quote with SplitText — each word an
 * inline-block of inline-block letters, spaces kept as hidden inline runs.
 */
function splitText(heading) {
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    const frag = document.createDocumentFragment();
    node.textContent.split(/( +)/).filter(Boolean).forEach((part) => {
      if (/^ +$/.test(part)) {
        const space = document.createElement('span');
        space.className = 'split-space';
        space.textContent = part;
        frag.append(space);
        return;
      }
      const word = document.createElement('span');
      word.className = 'split-word';
      [...part].forEach((ch) => {
        const letter = document.createElement('span');
        letter.className = 'split-letter';
        letter.textContent = ch;
        word.append(letter);
      });
      frag.append(word);
    });
    node.replaceWith(frag);
  });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .standalone-text-inner')) return;

  const lockup = div('standalone-text-lockup');
  const eyebrow = div('standalone-text-eyebrow t-eyebrow');
  const title = div(`standalone-text-title ${block.classList.contains('title-2') ? 't-title2' : 't-title3'}`);
  const body = div(`standalone-text-body ${block.classList.contains('body-medium') ? 't-body-medium' : 't-body'}`);
  const label = div('standalone-text-label t-label');
  const ctas = div('standalone-text-ctas');

  const elements = [...block.querySelectorAll(':scope > div > div')].flatMap((cell) => {
    if (!cell.children.length && cell.textContent.trim()) {
      const p = document.createElement('p');
      p.append(...cell.childNodes);
      cell.append(p);
    }
    return [...cell.children];
  });
  const head = elements.find(isHeading);
  const quote = head && /^\s*“/.test(head.textContent);
  elements.forEach((el) => {
    if (el === head) {
      if (block.classList.contains('quote-display')) splitText(el);
      title.append(el);
    } else if (isCtaParagraph(el)) ctas.append(el);
    else if (el.textContent.trim()) {
      if (!title.children.length) eyebrow.append(el);
      else if (quote) label.append(el);
      else body.append(el);
    }
  });

  lockup.append(...[eyebrow, title, body, label, ctas].filter((n) => n.children.length));
  const inner = div('standalone-text-inner fio-grid');
  inner.append(lockup);
  block.replaceChildren(inner);
}
