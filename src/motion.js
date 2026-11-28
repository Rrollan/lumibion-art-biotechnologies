const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(pointer: fine)');
const hero = document.querySelector('.intro-grid');

if (hero) {
  const artwork = hero.querySelector('.hero-art');
  const swayButton = hero.querySelector('[data-sway-control]');
  let paused = false;
  const reset = () => {
    artwork.style.removeProperty('--aim-x');
    artwork.style.removeProperty('--aim-y');
  };
  hero.addEventListener('pointermove', (event) => {
    if (paused || !finePointer.matches || reducedMotion.matches) return;
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    artwork.style.setProperty('--aim-x', `${x * 27}px`);
    artwork.style.setProperty('--aim-y', `${y * 23}px`);
  });
  hero.addEventListener('pointerleave', reset);
  swayButton.hidden = reducedMotion.matches;
  swayButton.addEventListener('click', () => {
    paused = artwork.classList.toggle('is-sway-paused');
    if (paused) reset();
    swayButton.textContent = paused ? 'Resume sway' : 'Pause sway';
  });
  reducedMotion.addEventListener('change', reset);
  reducedMotion.addEventListener('change', () => { swayButton.hidden = reducedMotion.matches; });
}
