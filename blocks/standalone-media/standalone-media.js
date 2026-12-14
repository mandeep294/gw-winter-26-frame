/**
 * Standalone media (source StandaloneMedia_*) — template-slotted: one image in a glass
 * frame across the 12-column grid.
 *
 * Authored content: one image; an optional paragraph linking an .mp4 right after it.
 * Variants: `playable` (the source's PlayableVideo: a glass play button over the poster
 * opens the video in a dialog; without it an .mp4 plays muted and looped while in view),
 * `covered` (extra room below, pulled under the next, covering section),
 * `revealed` (extra room above: the section slides out from under the one above).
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
  dialog.className = 'standalone-media-dialog';
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'standalone-media-close';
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

function attachLoop(host, src) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const video = document.createElement('video');
  video.className = 'media-video';
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.setAttribute('aria-hidden', 'true');
  video.addEventListener('playing', () => video.classList.add('is-playing'));
  host.append(video);
  new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        if (!video.src) video.src = src;
        video.play().catch(() => {});
      } else if (video.src) video.pause();
    });
  }, { rootMargin: '200px 0px' }).observe(host);
}

export default function decorate(block) {
  if (block.querySelector(':scope > .standalone-media-inner')) return;

  const frame = div('glass-content');
  let picture = null;
  let videoSrc = null;
  [...block.querySelectorAll(':scope > div > div')].forEach((cell) => {
    cellElements(cell).forEach((el) => {
      const pic = el.matches('picture, img') ? el : el.querySelector('picture, img');
      const links = [...el.querySelectorAll('a')];
      if (pic && !el.textContent.trim() && !picture) {
        picture = pic;
        frame.append(pic);
        if (el !== pic) el.remove();
      } else if (links.length === 1 && isVideoLink(links[0]) && !videoSrc) {
        videoSrc = links[0].getAttribute('href');
        el.remove();
      }
    });
  });

  const glass = div('glass standalone-media-glass');
  glass.append(frame);
  if (videoSrc && block.classList.contains('playable')) {
    const play = div('standalone-media-play');
    play.setAttribute('role', 'button');
    play.setAttribute('aria-label', 'Play');
    play.tabIndex = 0;
    play.innerHTML = PLAY_SVG;
    const open = () => openVideo(block, videoSrc);
    play.addEventListener('click', open);
    play.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
    glass.append(play);
  } else if (videoSrc) {
    attachLoop(frame, videoSrc);
  }

  const media = div('standalone-media-media');
  media.append(glass);
  const inner = div('standalone-media-inner fio-grid');
  inner.append(media);
  block.replaceChildren(inner);
}
