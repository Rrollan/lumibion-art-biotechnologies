const arrow = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>`;
const arrowDown = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15m-6-6 6 6 6-6"/></svg>`;

export const milestones = [
  ['Controlled study', 'Compare nutrient uptake in plants grown with and without the study material under the same conditions.'],
  ['Repeatable material', 'Assess whether we can prepare consistent trial material for repeat studies.'],
  ['Field pilot', 'Work with growers to choose a cereal crop, a site and the measurements that matter.'],
];

export const partners = [
  ['Research teams', 'Help design an independent study.'],
  ['Growers', 'Help frame a trial around real farming decisions.'],
  ['Investors', 'Discuss the next research milestone and what it will take to reach it.'],
];

const views = [
  { id: 'study', tab: 'The study', title: 'Run a controlled comparison', copy: 'Grow comparable plants under the same conditions, with and without the study material. Compare nutrient uptake and early growth.' },
  { id: 'grain', tab: 'The crop', title: 'Start with cereals', copy: 'Wheat and barley are candidates for our first studies. We want to know if the cyanobacterium <i>Nostoc commune</i> affects how much nutrition a plant takes up.' },
  { id: 'field', tab: 'The field', title: 'See what holds up in the field', copy: 'Soil and weather vary across sites. A field pilot would show whether any response we see in the lab repeats across plots.' },
];

function grainArtwork(root = './') {
  return `<figure class="grain-artwork" data-inspect data-reveal-at=".62">
    <img src="${root}assets/illustrations/grain-still.webp" alt="Illustration of a wheat kernel" width="960" height="540" loading="lazy">
    <video muted playsinline preload="none" data-inspect-src="${root}assets/illustrations/grain-turn.mp4" aria-hidden="true" hidden></video>
    <button class="grain-angle" type="button" data-inspect-toggle aria-pressed="false" hidden>Inspect the grain ${arrow}</button>
  </figure>`;
}

export function labArtwork(root = './') {
  return `<figure class="lab-artwork" data-inspect data-reveal-mode="lens">
    <img src="${root}assets/illustrations/lab-bench.webp" alt="Illustrative view of a laboratory bench with an optical microscope and a glass Petri dish" width="1080" height="720" loading="lazy">
    <video muted playsinline preload="none" data-inspect-src="${root}assets/illustrations/lab-focus.mp4" aria-hidden="true" hidden></video>
    <button class="grain-angle" type="button" data-inspect-toggle aria-pressed="false" hidden>Focus on the sample ${arrow}</button>
  </figure>`;
}

export function partnerLinks(root = './') {
  return `<div class="partner-grid">
    ${partners.map(([title, copy], i) => `<a class="partner-link" href="${root}partnership/?topic=${i}"><div><h3>${title}</h3><p>${copy}</p></div><span>${arrow}</span></a>`).join('')}
  </div>`;
}

function studyArtwork(id) {
  if (id === 'grain') return grainArtwork();
  return id === 'study'
    ? labArtwork()
    : `<figure class="field-artwork"><img src="./assets/illustrations/cereal-field.webp" alt="Drawn landscape of cereal fields" width="1500" height="844" loading="lazy"></figure>`;
}

export function landing() {
  return `
    <section class="intro" aria-labelledby="hero-title">
      <div class="wrap intro-grid">
        <div class="intro-copy">
        <h1 id="hero-title"><span>What feeds</span><br> a crop?</h1>
          <p>We study how soil microbes affect cereal crop nutrition.</p>
          <a class="l-action" href="#research">Explore the research ${arrowDown}</a>
        </div>
        <figure class="hero-art">
          <span class="hero-sun" aria-hidden="true"></span>
          <picture>
            <source media="(max-width: 680px)" srcset="./assets/illustrations/wheat-ear-small.webp">
            <img src="./assets/illustrations/wheat-ear.webp" alt="Botanical illustration of a golden wheat ear" width="1024" height="1280" fetchpriority="high">
          </picture>
        </figure>
        <button class="sway-control" type="button" data-sway-control hidden>Pause sway</button>
      </div>
    </section>

    <section class="study-overview" id="approach" aria-label="Programme at a glance">
      <dl class="study-facts wrap">
        <div><dt>Current stage</dt><dd>Research &amp; development</dd></div>
        <div><dt>First application</dt><dd>Cereal crop nutrition</dd></div>
        <div><dt>Next milestone</dt><dd>Independent evaluation</dd></div>
      </dl>
    </section>

    <section class="research-section wrap" id="research" aria-labelledby="research-title">
      <div class="research-heading">
        <h2 id="research-title">What we’re testing</h2>
        <p>Can a soil microorganism help cereal crops take up more nutrients?</p>
      </div>
      <div class="research-lens" data-lens>
        <div class="lens-tabs" data-lens-tabs role="tablist" aria-label="Explore the research" hidden>
          ${views.map(({id,tab}, i) => `<button type="button" id="tab-${id}" role="tab" aria-selected="${i === 0}" aria-controls="lens-${id}" tabindex="${i === 0 ? 0 : -1}">${tab}</button>`).join('')}
        </div>
        ${views.map(({id,title,copy}) => `<div class="lens-panel lens-${id}" id="lens-${id}" data-lens-panel>
          <div class="lens-media">${studyArtwork(id)}</div>
          <div class="lens-copy"><h3>${title}</h3><p>${copy}</p><a class="inline-link" href="./research/">View the study plan ${arrow}</a></div>
        </div>`).join('')}
      </div>
    </section>

    <section class="plan-section" id="roadmap" aria-labelledby="plan-title">
      <div class="wrap plan-heading">
        <h2 id="plan-title">From lab<br> to field</h2>
        <p>We’re exploring the Netherlands as a base for working with European researchers and growers.</p>
      </div>
      <figure class="field-panorama" data-field-motion>
        <img src="./assets/illustrations/field-motion.webp" alt="Illustrated wheat fields and a tractor on a farm track" width="1280" height="720" loading="lazy">
        <video data-field-src="./assets/illustrations/field-motion.mp4" muted loop playsinline preload="none" aria-hidden="true" hidden></video>
        <button class="field-control" type="button" data-field-control hidden>Play field motion</button>
      </figure>
      <ol class="milestones wrap">
        ${milestones.map(([title, copy], i) => `<li><span class="milestone-count" aria-hidden="true">0${i + 1}</span><div><h3>${title}</h3><p>${copy}</p></div></li>`).join('')}
      </ol>
    </section>

    <section class="opportunity" id="investors" aria-labelledby="opportunity-title">
      <div class="wrap opportunity-inner" id="partner">
        <div class="opportunity-intro"><h2 id="opportunity-title">Work with us</h2><p>We’re looking for partners to evaluate the research and design a field pilot.</p></div>
        ${partnerLinks()}
      </div>
    </section>
  `;
}
