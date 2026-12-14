/**
 * Calendly (source Calendly_*) — the floating "Schedule a Meeting" button, bottom right.
 *
 * Authored content: one CTA paragraph, the link to the Calendly scheduling page (the
 * source opens it in Calendly's popup; with the site's third-party tags off it opens the
 * page itself).
 *
 * The button lives on <body> (source: outside the content root), desktop only (1240px+),
 * and fades in once the page has scrolled the viewport past 100vw from the top (the
 * source's sentinel at top: 100vw).
 */

const CALENDAR_SVG = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 19"'
  + ' aria-hidden="true" focusable="false"><path fill="#8952FD" fill-rule="evenodd"'
  + ' d="M1 3.531A2.53'
  + ' 2.53 0 0 1 3.531 1H16.47A2.53 2.53 0 0 1 19 3.531V16.47A2.53 2.53 0 0 1 16.469 19H3.53A2.53'
  + ' 2.53 0 0 1 1 16.469zM2.687 16.47c0 .465.378.843.844.843H16.47a.844.844 0 0 0 .843-.843V3.53a'
  + '.844.844 0 0 0-.843-.844H3.53a.844.844 0 0 0-.844.844z" clip-rule="evenodd"></path><path'
  + ' fill="#8952FD" d="M6.25.25a.875.875 0 0 0-.875.875v1.25a.875.875 0 0 0 1.75 0v-1.25A.875.875'
  + ' 0 0 0 6.25.25m7.5 0a.875.875 0 0 0-.875.875v1.25a.875.875 0 0 0 1.75 0v-1.25A.875.875 0 0 0'
  + ' 13.75.25M3.5 5h13v1h-13zm1 3.5h2.2v2.182H4.5zm4.4 0h2.2v2.182H8.9zm4.4 0h2.2v2.182h-2.2zm-8.8'
  + ' 3.818h2.2V14.5H4.5zm4.4 0h2.2V14.5H8.9zm4.4 0h2.2V14.5h-2.2z"></path></svg>';

export default function decorate(block) {
  const link = block.querySelector('a');
  if (!link) return;
  const p = link.closest('p') || link;
  const floating = document.createElement('div');
  floating.className = 'calendly-floating is-hidden';
  link.className = 'btn btn-white calendly-btn';
  const label = document.createElement('span');
  label.className = 'calendly-label';
  label.append(...link.childNodes);
  const icon = document.createElement('span');
  icon.className = 'calendly-icon';
  icon.innerHTML = CALENDAR_SVG;
  link.append(label, icon);
  p.classList.remove('button-wrapper');
  floating.append(p);
  block.replaceChildren();
  block.closest('.calendly-wrapper')?.classList.add('calendly-moved');
  document.body.append(floating);

  const update = () => {
    const past = window.scrollY + window.innerHeight > window.innerWidth;
    floating.classList.toggle('is-hidden', !past);
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}
