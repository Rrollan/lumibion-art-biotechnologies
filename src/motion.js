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
  let chosenChapter;
  let choiceTimeout;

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
    const band = reducedMotion.matches ? 0 : 20;
    const next = chosenChapter ?? Math.max(0, positions.findLastIndex((top, index) =>
      top <= readingLine + (index > current ? -band : band)));

    stage.style.setProperty('--journey-progress', progress);
    if (next === current) return;

    frames.forEach((frame, index) => {
      frame.classList.toggle('is-previous', !reducedMotion.matches && index === current);
      frame.classList.toggle('is-active', index === next);
    });
    current = next;
    links.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });
  }

  function scheduleJourney() {
    frameRequest ??= requestAnimationFrame(updateJourney);
  }

  function followScroll() {
    if (chosenChapter === undefined) return;
    clearTimeout(choiceTimeout);
    chosenChapter = undefined;
    scheduleJourney();
  }

  links.forEach((link, index) => link.addEventListener('click', (event) => {
    if (reducedMotion.matches || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    chosenChapter = index;
    clearTimeout(choiceTimeout);
    choiceTimeout = setTimeout(followScroll, 840);
    scheduleJourney();
  }));
  addEventListener('wheel', followScroll, { passive: true });
  addEventListener('touchstart', followScroll, { passive: true });
  updateJourney();
  addEventListener('scroll', scheduleJourney, { passive: true });
  addEventListener('resize', scheduleJourney);
  addEventListener('hashchange', scheduleJourney);
  if ('ResizeObserver' in window) new ResizeObserver(scheduleJourney).observe(journey);
}

if ('IntersectionObserver' in window) {
  const mobile = matchMedia('(max-width: 680px)');

  document.querySelectorAll('[data-motion]').forEach((scene) => {
    const films = [...scene.querySelectorAll('video')];
    const control = scene.querySelector('[data-motion-control]');
    const controlText = control.querySelector('[data-motion-label]') ?? control;
    const label = films.length > 1 ? 'background film' : 'field scene';
    let current = films[0];
    let requestedPlayback;
    let visible = false;
    let switching = false;

    function canPlay() {
      const enabled = requestedPlayback ?? (!reducedMotion.matches && !navigator.connection?.saveData);
      return visible && enabled && !document.hidden;
    }

    function loadFilm(film) {
      if (film.hasAttribute('src')) return;
      film.preload = 'auto';
      film.src = mobile.matches ? film.dataset.smallSource : film.dataset.source;
    }

    function updatePlayback() {
      if (!canPlay()) {
        films.forEach((film) => film.pause());
        return;
      }
      loadFilm(current);
      current.play().catch(() => { controlText.textContent = `Play ${label}`; });
    }

    async function alternate(film) {
      if (film !== current || films.length < 2 || !canPlay() || switching) return;
      const remaining = film.duration - film.currentTime;
      if (!Number.isFinite(remaining) || remaining > 8) return;

      const incoming = films.find((candidate) => candidate !== film);
      loadFilm(incoming);
      if (remaining > 1.25 || incoming.readyState < HTMLMediaElement.HAVE_CURRENT_DATA || incoming.error) return;

      switching = true;
      try {
        await incoming.play();
        if (!canPlay()) {
          incoming.pause();
          return;
        }
        film.classList.add('is-outgoing');
        film.classList.remove('is-current');
        incoming.classList.add('is-current');
        current = incoming;
        controlText.textContent = `Pause ${label}`;
        setTimeout(() => {
          film.pause();
          film.currentTime = 0;
          film.classList.remove('is-outgoing');
        }, reducedMotion.matches ? 0 : 950);
      } catch {
        incoming.pause();
      } finally {
        switching = false;
      }
    }

    control.hidden = false;
    control.addEventListener('click', () => {
      requestedPlayback = current.paused;
      updatePlayback();
    });
    films.forEach((film) => {
      film.muted = true;
      film.addEventListener('playing', () => {
        if (film !== current) return;
        film.classList.add('is-current');
        scene.classList.add('has-played');
        controlText.textContent = `Pause ${label}`;
      });
      film.addEventListener('pause', () => {
        if (film === current) controlText.textContent = `Play ${label}`;
      });
      film.addEventListener('timeupdate', () => { void alternate(film); });
      film.addEventListener('error', () => {
        if (film !== current) return;
        scene.classList.remove('has-played');
        film.classList.remove('is-current');
        control.hidden = true;
      });
    });
    reducedMotion.addEventListener('change', updatePlayback);
    document.addEventListener('visibilitychange', updatePlayback);
    new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .18;
      updatePlayback();
    }, { threshold: .18 }).observe(scene);
  });
}
