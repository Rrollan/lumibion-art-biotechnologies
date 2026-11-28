const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const journey = document.querySelector('[data-journey]');
if (journey) {
  const stage = journey.querySelector('[data-journey-stage]');
  const chapters = [...journey.querySelectorAll('[data-journey-chapter]')];
  const frames = journey.querySelectorAll('[data-journey-frame]');
  const links = journey.querySelectorAll('[data-journey-link]');
  const narrow = matchMedia('(max-width: 760px) and (min-height: 456px)');
  let current = -1;
  let frameRequest;

  journey.classList.add('has-journey');

  function updateJourney() {
    frameRequest = undefined;
    const positions = chapters.map((chapter) => chapter.getBoundingClientRect().top);
    const readingLine = narrow.matches
      ? Math.min(innerHeight - 45, stage.getBoundingClientRect().bottom + 42)
      : Math.max(116, innerHeight * .44);
    const last = positions.length - 1;
    const distance = positions[last] - positions[0];
    const progress = Math.min(1, Math.max(0, (readingLine - positions[0]) / Math.max(1, distance)));
    const next = Math.max(0, positions.findLastIndex((top) => top <= readingLine));

    stage.style.setProperty('--journey-progress', progress);
    if (next === current) return;

    current = next;
    frames.forEach((frame, index) => frame.classList.toggle('is-active', index === current));
    links.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });
  }

  function scheduleJourney() {
    frameRequest ??= requestAnimationFrame(updateJourney);
  }

  updateJourney();
  addEventListener('scroll', scheduleJourney, { passive: true });
  addEventListener('resize', scheduleJourney);
  addEventListener('hashchange', scheduleJourney);
  if ('ResizeObserver' in window) new ResizeObserver(scheduleJourney).observe(journey);
}

if ('IntersectionObserver' in window) {
  const mobile = matchMedia('(max-width: 680px)');

  document.querySelectorAll('[data-motion]').forEach((scene) => {
    const film = scene.querySelector('video');
    const control = scene.querySelector('[data-motion-control]');
    const controlText = control.querySelector('[data-motion-label]') ?? control;
    const label = scene.dataset.motion === 'aerial' ? 'aerial view' : 'field scene';
    let requestedPlayback;
    let visible = false;

    function updatePlayback() {
      const enabled = requestedPlayback ?? (!reducedMotion.matches && !navigator.connection?.saveData);
      if (!visible || !enabled || document.hidden) {
        film.pause();
        return;
      }
      if (film.ended) return;

      if (!film.hasAttribute('src')) {
        film.src = mobile.matches ? film.dataset.smallSource : film.dataset.source;
      }
      film.play().catch(() => { controlText.textContent = `Play ${label}`; });
    }

    film.muted = true;
    control.hidden = false;
    control.addEventListener('click', () => {
      requestedPlayback = film.paused;
      if (film.ended) film.currentTime = 0;
      updatePlayback();
    });
    film.addEventListener('playing', () => {
      scene.classList.add('has-played');
      controlText.textContent = `Pause ${label}`;
    });
    film.addEventListener('pause', () => { controlText.textContent = `Play ${label}`; });
    film.addEventListener('ended', () => { controlText.textContent = `Replay ${label}`; });
    film.addEventListener('error', () => {
      scene.classList.remove('has-played');
      control.hidden = true;
    });
    reducedMotion.addEventListener('change', updatePlayback);
    document.addEventListener('visibilitychange', updatePlayback);
    new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .18;
      updatePlayback();
    }, { threshold: .18 }).observe(scene);
  });
}
