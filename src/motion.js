const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(pointer: fine)');
const hero = document.querySelector('.intro-grid');

if (hero) {
  const artwork = hero.querySelector('.hero-art');
  const swayButton = hero.querySelector('[data-sway-control]');
  const reset = () => {
    artwork.style.removeProperty('--aim-x');
    artwork.style.removeProperty('--aim-y');
  };
  hero.addEventListener('pointermove', (event) => {
    if (!finePointer.matches || reducedMotion.matches) return;
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    artwork.style.setProperty('--aim-x', `${x * 27}px`);
    artwork.style.setProperty('--aim-y', `${y * 23}px`);
  });
  hero.addEventListener('pointerleave', reset);
  swayButton.hidden = reducedMotion.matches;
  swayButton.addEventListener('click', () => {
    const paused = artwork.classList.toggle('is-sway-paused');
    swayButton.textContent = paused ? 'Resume sway' : 'Pause sway';
  });
  reducedMotion.addEventListener('change', reset);
  reducedMotion.addEventListener('change', () => { swayButton.hidden = reducedMotion.matches; });
}

const field = document.querySelector('[data-field-motion]');
if (field) {
  const video = field.querySelector('video');
  const button = field.querySelector('[data-field-control]');
  let enabled = !reducedMotion.matches && !navigator.connection?.saveData;
  let visible = false;

  function refreshField() {
    if (!enabled || !visible || document.hidden) {
      video.pause();
      return;
    }
    if (!video.getAttribute('src')) {
      video.hidden = false;
      video.src = video.dataset.fieldSrc;
    }
    video.play().catch(() => {});
  }

  video.addEventListener('playing', () => {
    field.classList.add('has-field-motion');
    button.textContent = 'Pause field motion';
  });
  video.addEventListener('pause', () => { button.textContent = 'Play field motion'; });
  video.addEventListener('error', () => {
    field.classList.remove('has-field-motion');
    button.hidden = true;
  });
  button.addEventListener('click', () => {
    enabled = video.paused;
    refreshField();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .15;
    refreshField();
  }, {threshold: [.15]}).observe(field);
  reducedMotion.addEventListener('change', () => {
    enabled = !reducedMotion.matches && !navigator.connection?.saveData;
    refreshField();
  });
  document.addEventListener('visibilitychange', refreshField);
  button.hidden = false;
}

for (const artwork of document.querySelectorAll('[data-inspect]')) {
  const button = artwork.querySelector('[data-inspect-toggle]');
  const video = artwork.querySelector('video');
  let revealed = false;
  let frame = 0;
  let target = 0;
  let visualReady = false;
  const usesLens = artwork.dataset.revealMode === 'lens';

  function seek() {
    if (!Number.isFinite(video.duration) || video.readyState === 0 || video.seeking) return;
    const time = Math.min(video.duration - .1, target);
    if (Math.abs(video.currentTime - time) > .035) video.currentTime = time;
    else if (video.readyState >= 2) {
      visualReady = true;
      artwork.classList.add('has-angle');
    }
  }

  function transition() {
    if (!Number.isFinite(video.duration)) return;
    cancelAnimationFrame(frame);
    const startTime = performance.now();
    const startPosition = video.currentTime;
    const revealAt = Number(artwork.dataset.revealAt ?? 1);
    const endPosition = revealed ? Math.min(video.duration - .14, video.duration * revealAt) : .04;
    const duration = reducedMotion.matches ? 0 : usesLens ? 1500 : 1050;
    function step(now) {
      const progress = duration ? Math.min(1, (now - startTime) / duration) : 1;
      target = startPosition + (endPosition - startPosition) * (1 - (1 - progress) ** 2);
      seek();
      if (progress < 1) frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
  }

  video.addEventListener('loadedmetadata', transition);
  video.addEventListener('loadeddata', seek);
  video.addEventListener('seeked', seek);
  video.addEventListener('error', () => {
    visualReady = false;
    artwork.classList.remove('has-angle');
  });
  button.addEventListener('click', () => {
    revealed = !revealed;
    button.setAttribute('aria-pressed', String(revealed));
    artwork.classList.toggle('is-revealed', revealed);
    if (usesLens && !revealed) {
      cancelAnimationFrame(frame);
      return;
    }
    if (reducedMotion.matches && !visualReady && !usesLens) return;
    if (!video.getAttribute('src')) {
      video.hidden = false;
      video.preload = 'auto';
      video.src = video.dataset.inspectSrc;
    } else {
      transition();
    }
  });
  button.hidden = false;
}
