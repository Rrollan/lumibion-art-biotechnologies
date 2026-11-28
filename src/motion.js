const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const journey = document.querySelector('[data-journey]');
if (journey) {
  const runway = journey.querySelector('[data-journey-runway]');
  const stage = journey.querySelector('[data-journey-stage]');
  const chapters = [...journey.querySelectorAll('[data-journey-chapter]')];
  const links = journey.querySelectorAll('[data-journey-link]');
  const maxStep = chapters.length - 1;
  let frameRequest;
  let active = -1;
  let pinned = false;
  let pinnedTop = 0;

  function travel() {
    return runway.offsetHeight - stage.offsetHeight;
  }

  function renderProgress() {
    frameRequest = undefined;
    if (!pinned) return;

    const offset = pinnedTop - runway.getBoundingClientRect().top;
    const step = Math.max(0, Math.min(maxStep, offset / travel() * maxStep));
    const whole = Math.floor(step);
    // Keep each chapter fully visible before using the middle of the scroll span for the transition.
    const t = Math.max(0, Math.min(1, ((step - whole) - .24) / .52));
    const position = whole + t * t * (3 - 2 * t);
    stage.style.setProperty('--journey-offset', `${-position * 100}%`);
    stage.style.setProperty('--journey-position', `${position * 100}%`);

    const index = Math.round(position);
    if (index === active) return;
    active = index;
    chapters.forEach((chapter, i) => { chapter.inert = i !== index; });
    links.forEach((link, i) => {
      if (i === index) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });
  }

  function scheduleProgress() {
    if (pinned) frameRequest ??= requestAnimationFrame(renderProgress);
  }

  function setLayout() {
    pinned = !reducedMotion.matches;
    journey.classList.toggle('journey-pinned', pinned);
    pinnedTop = parseFloat(getComputedStyle(stage).top) || 0;
    pinned = pinned && stage.offsetHeight + pinnedTop + 16 <= innerHeight;
    journey.classList.toggle('journey-pinned', pinned);
    if (pinned) {
      scheduleProgress();
    } else {
      active = -1;
      chapters.forEach((chapter) => { chapter.inert = false; });
      links.forEach((link) => link.removeAttribute('aria-current'));
    }
  }

  function goToChapter(index, behavior) {
    const runwayTop = runway.getBoundingClientRect().top + scrollY;
    scrollTo({ top: runwayTop - pinnedTop + travel() * index / maxStep, behavior });
  }

  function followChapterHash() {
    if (!pinned) return;
    const index = chapters.findIndex((chapter) => `#${chapter.id}` === location.hash);
    if (index !== -1) goToChapter(index, 'instant');
  }

  links.forEach((link, index) => link.addEventListener('click', (event) => {
    if (!pinned || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const hash = link.getAttribute('href');
    if (location.hash !== hash) history.pushState(null, '', hash);
    goToChapter(index, 'smooth');
  }));
  addEventListener('scroll', scheduleProgress, { passive: true });
  addEventListener('resize', setLayout);
  addEventListener('hashchange', followChapterHash);
  reducedMotion.addEventListener('change', setLayout);
  setLayout();
  followChapterHash();
}

if ('IntersectionObserver' in window) {
  const mobile = matchMedia('(max-width: 680px)');

  document.querySelectorAll('[data-motion]').forEach((scene) => {
    const films = [...scene.querySelectorAll('video')];
    let current = films[0];
    let visible = false;
    let switching = false;

    function canPlay() {
      return visible && !reducedMotion.matches && !navigator.connection?.saveData && !document.hidden;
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
      current.play().catch(() => { /* The poster covers unavailable autoplay. */ });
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

    films.forEach((film) => {
      film.muted = true;
      film.addEventListener('playing', () => {
        if (film !== current) return;
        film.classList.add('is-current');
        scene.classList.add('has-played');
      });
      film.addEventListener('timeupdate', () => { void alternate(film); });
      film.addEventListener('error', () => {
        if (film !== current) return;
        scene.classList.remove('has-played');
        film.classList.remove('is-current');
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
