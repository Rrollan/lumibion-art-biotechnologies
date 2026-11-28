const preference = matchMedia('(prefers-reduced-motion: reduce)');
const saveData = navigator.connection?.saveData;
const intro = document.querySelector('.intro');
const scene = intro.querySelector('.intro-scene');
const motionButton = intro.querySelector('[data-scroll-motion]');
const rootReveal = document.querySelector('[data-root-reveal]');
const rootControls = document.querySelector('[data-root-controls]');
const clamp = (value) => Math.max(0, Math.min(1, value));
const scenes = [];
let scrollEnabled = !preference.matches && !saveData;
let rootOverride = null;
let frame = 0;

function schedule() {
  if (!frame) frame = requestAnimationFrame(update);
}

function seek(shot, progress) {
  shot.target = progress;
  const video = shot.video;
  if (!Number.isFinite(video.duration) || video.readyState === 0 || video.seeking) return;
  const time = Math.min(video.duration - .05, Math.max(.035, progress * video.duration));
  if (Math.abs(time - video.currentTime) >= .036) video.currentTime = time;
  else if (video.readyState >= 2) shot.film.classList.add('has-frame');
}

function load(shot) {
  const video = shot.video;
  if (video.getAttribute('src')) return;
  const mobile = video.dataset.filmSmall && matchMedia('(max-width: 640px)').matches;
  video.preload = 'auto';
  video.src = mobile ? video.dataset.filmSmall : video.dataset.filmSrc;
}

function update() {
  frame = 0;
  if (document.hidden) return;
  for (const shot of scenes) {
    if (shot.failed) continue;
    const box = shot.film.getBoundingClientRect();
    if (!box.height || box.bottom < -80 || box.top > innerHeight + 80) continue;
    if (shot.hero && scrollEnabled) {
      const pinnedTop = parseFloat(getComputedStyle(scene).top) || 0;
      const travel = Math.max(1, intro.offsetHeight - scene.offsetHeight);
      const progress = clamp((pinnedTop - intro.getBoundingClientRect().top) / travel);
      scene.style.setProperty('--scene-progress', progress.toFixed(4));
      load(shot);
      seek(shot, progress);
    } else if (!shot.hero && (scrollEnabled || rootOverride !== null)) {
      const travel = Math.min(box.height, innerHeight * .49);
      const progress = rootOverride ?? clamp((innerHeight * .88 - box.top) / Math.max(travel, 1));
      if (rootOverride === null && document.activeElement !== rootReveal) rootReveal.value = Math.round(progress * 100);
      load(shot);
      seek(shot, progress);
    }
  }
}

function updateMotionButton() {
  motionButton.textContent = scrollEnabled ? 'Pause motion' : 'Enable motion';
}

for (const film of document.querySelectorAll('[data-film]')) {
  const video = film.querySelector('video');
  const shot = { film, video, hero: film.dataset.film === 'hero', failed: false, target: 0 };
  scenes.push(shot);
  for (const event of ['loadedmetadata', 'loadeddata', 'seeked']) {
    video.addEventListener(event, () => seek(shot, shot.target));
  }
  video.addEventListener('error', () => {
    shot.failed = true;
    film.classList.remove('has-frame');
    if (shot.hero) {
      intro.classList.remove('has-scrub');
      motionButton.hidden = true;
    } else {
      rootControls.hidden = true;
    }
  });
}

const observer = new IntersectionObserver(schedule, {rootMargin: '80px 0px'});
scenes.forEach(({film}) => observer.observe(film));

intro.classList.toggle('has-scrub', scrollEnabled);
updateMotionButton();
motionButton.hidden = false;
rootControls.hidden = false;

motionButton.addEventListener('click', () => {
  scrollEnabled = !scrollEnabled;
  if (scrollEnabled) intro.classList.add('has-scrub');
  updateMotionButton();
  schedule();
});
preference.addEventListener('change', () => {
  scrollEnabled = !preference.matches && !saveData;
  intro.classList.toggle('has-scrub', scrollEnabled);
  updateMotionButton();
  schedule();
});
rootReveal.addEventListener('pointerdown', () => {
  rootOverride = Number(rootReveal.value) / 100;
});
rootReveal.addEventListener('input', () => {
  rootOverride = Number(rootReveal.value) / 100;
  schedule();
});
addEventListener('scroll', schedule, {passive: true});
addEventListener('resize', schedule, {passive: true});
document.addEventListener('visibilitychange', schedule);
schedule();
