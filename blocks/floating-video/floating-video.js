/**
 * Floating video (source FloatingVideoPreview_*) — template-slotted: the small glass video
 * card that floats at the bottom right of the viewport over a hero (in flow below the hero
 * on phones).
 *
 * Authored content (classified by content): one poster image; an optional paragraph
 * linking an .mp4 right after it (the play button opens it in a dialog); optional text —
 * a ribbon paragraph and a heading shown over the poster.
 *
 * @ew-exempt <p> video source link (config: the .mp4 URL is read, never displayed)
 */

const PLAY_SVG = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"'
  + ' aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 7.504c0-1.206'
  + ' 1.404-1.92 2.441-1.241l6.876 4.498c.91.596.91 1.887 0 2.482l-6.877 4.495C9.403 18.415'
  + ' 8 17.702 8 16.496z" clip-rule="evenodd"></path></svg>';

function div(className) {
  const el = document.createElement('div');
  if (className) el.className = className;
  return el;
}

const isVideoLink = (a) => /\.mp4(\?|#|$)/i.test(a.getAttribute('href') || '');

function cellElements(cell) {
  if (!cell.children.length && cell.textContent.trim()) {
    const p = document.createElement('p');
    p.append(...cell.childNodes);
    cell.append(p);
  }
  return [...cell.children];
}

function openVideo(block, src) {
  const dialog = document.createElement('dialog');
  dialog.className = 'floating-video-dialog';
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'floating-video-close';
  close.setAttribute('aria-label', 'Close');
  const video = document.createElement('video');
  video.src = src;
  video.controls = true;
  video.autoplay = true;
  video.playsInline = true;
  dialog.append(close, video);
  block.append(dialog);
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    video.pause();
    dialog.remove();
  });
  dialog.showModal();
}

export default function decorate(block) {
  if (block.querySelector(':scope > .floating-video-card')) return;

  const poster = div('floating-video-poster');
  const ui = div('floating-video-ui');
  let videoSrc = null;
  [...block.querySelectorAll(':scope > div > div')].forEach((cell) => {
    cellElements(cell).forEach((el) => {
      const pic = el.matches('picture, img') ? el : el.querySelector('picture, img');
      const links = [...el.querySelectorAll('a')];
      if (pic && !el.textContent.trim() && !poster.children.length) {
        poster.append(pic);
        if (el !== pic) el.remove();
      } else if (links.length === 1 && isVideoLink(links[0]) && !videoSrc) {
        videoSrc = links[0].getAttribute('href');
        el.remove();
      } else if (/^H[1-6]$/.test(el.tagName)) {
        const title = div('floating-video-title t-title6');
        title.append(el);
        ui.append(title);
      } else if (el.textContent.trim()) {
        const ribbon = div('floating-video-ribbon');
        ribbon.append(el);
        ui.append(ribbon);
      }
    });
  });

  const card = div('floating-video-card');
  card.append(poster);
  const play = div('floating-video-play');
  play.innerHTML = PLAY_SVG;
  play.setAttribute('aria-hidden', 'true');
  if (videoSrc) {
    // source FloatingVideoPreview_overlay: one button holds the dim and the text lockup
    const overlay = document.createElement('button');
    overlay.type = 'button';
    overlay.className = 'floating-video-overlay';
    overlay.append(div('floating-video-dim'));
    if (ui.children.length) overlay.append(ui);
    overlay.addEventListener('click', () => openVideo(block, videoSrc));
    card.append(overlay);
  } else {
    card.append(div('floating-video-dim'));
    if (ui.children.length) card.append(ui);
  }
  card.append(play);
  block.replaceChildren(card);
}
