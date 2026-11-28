const arrow = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>`;
const arrowDown = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15m-6-6 6 6 6-6"/></svg>`;

const chapters = [
  {
    id: 'lab', label: 'Laboratory', title: 'Start with one soil microbe',
    copy: 'Our first candidate is <i>Nostoc commune</i>, a cyanobacterium found in soil. Wheat and barley are candidate crops.',
    link: ['./research/', 'Read the research plan'],
  },
  {
    id: 'trial', label: 'Controlled study', title: 'Measure nutrient uptake',
    copy: 'Compare nutrient uptake and early growth in two groups raised under the same conditions.',
    comparison: true,
  },
  {
    id: 'field', label: 'Field pilot', title: 'Test across field plots',
    copy: 'If a response repeats in the lab, a field pilot would check whether it holds across plots.',
    link: ['#roadmap', 'Continue to the field'],
  },
];

const partners = [
  ['Research teams', 'Design an independent study.'],
  ['Growers', 'Plan a trial that fits a working farm.'],
  ['Investors', 'Discuss funding for independent evaluation.'],
];

export function labArtwork(root = './', priority) {
  return `<figure class="lab-artwork"><img src="${root}assets/illustrations/lab-bench.webp" alt="Illustrative view of a laboratory bench with an optical microscope and a glass Petri dish" width="1200" height="800" ${priority === 'high' ? 'fetchpriority="high"' : 'loading="lazy"'}></figure>`;
}

function partnerLinks() {
  return `<div class="partner-grid">
    ${partners.map(([title, copy], i) => `<a class="partner-link" href="./partnership/?topic=${i}"><div><h3>${title}</h3><p>${copy}</p></div><span>${arrow}</span></a>`).join('')}
  </div>`;
}

function comparison() {
  return `<details class="journey-comparison">
    <summary>What will we compare?<span aria-hidden="true"></span></summary>
    <dl><div><dt>Comparison group</dt><dd>Plants without the study material.</dd></div><div><dt>Study group</dt><dd>Plants with the study material.</dd></div></dl>
  </details>`;
}

function researchJourney() {
  return `<section class="research-section wrap" id="research" aria-labelledby="research-title" data-journey>
    <div class="research-heading">
      <h2 id="research-title">From lab to field</h2>
      <p id="approach">Study in development. Seeking independent research partners.</p>
    </div>
    <div class="journey-layout">
      <div class="journey-stage" data-journey-stage>
        <div class="journey-art" aria-hidden="true">
          <div class="journey-frame journey-frame-lab is-active" data-journey-frame>
            <img src="./assets/illustrations/lab-bench.webp" alt="" width="1200" height="800" loading="lazy">
          </div>
          <div class="journey-frame journey-frame-trial" data-journey-frame>
            <img src="./assets/illustrations/wheat-seedlings.webp" alt="" width="1200" height="800" loading="lazy">
          </div>
          <div class="journey-frame journey-frame-field" data-journey-frame>
            <img src="./assets/field/field-pilot.webp" alt="" width="1280" height="720" loading="lazy">
          </div>
        </div>
        <nav class="journey-navigation" aria-label="Research journey">
          <div class="journey-rail" aria-hidden="true"></div>
          <ol>${chapters.map(({id,label}, index) => `<li><a href="#chapter-${id}" data-journey-link><span aria-hidden="true">${index + 1}</span>${label}</a></li>`).join('')}</ol>
        </nav>
      </div>
      <div class="journey-chapters">
        ${chapters.map(({id,label,title,copy,link,comparison:hasComparison}) => `<article class="journey-chapter" id="chapter-${id}" data-journey-chapter aria-labelledby="chapter-title-${id}">
          <div class="journey-chapter-body">
            <p class="journey-label">${label}</p>
            <h3 id="chapter-title-${id}">${title}</h3>
            <p>${copy}</p>
            ${link ? `<a class="inline-link" href="${link[0]}">${link[1]} ${arrow}</a>` : ''}
            ${hasComparison ? comparison() : ''}
          </div>
        </article>`).join('')}
      </div>
    </div>
  </section>`;
}

export function landing() {
  return `
    <section class="intro" aria-labelledby="hero-title" data-motion="aerial">
      <div class="intro-media" aria-hidden="true">
        <img src="./assets/field/aerial-wheat.webp" alt="" width="1280" height="720" fetchpriority="high">
        <video muted playsinline preload="none" data-source="./assets/field/aerial-wheat.mp4" data-small-source="./assets/field/aerial-wheat-small.mp4"></video>
      </div>
      <div class="wrap intro-grid">
        <div class="intro-copy">
          <h1 id="hero-title"><span>What feeds</span><br> a crop?</h1>
          <p>Can a soil microbe help wheat and barley take up nutrients? We’re designing a study to find out.</p>
          <a class="l-action" href="#research">Explore the research ${arrowDown}</a>
        </div>
        <button class="motion-control" type="button" data-motion-control hidden>Play aerial view</button>
      </div>
    </section>

    ${researchJourney()}

    <section class="plan-section" id="roadmap" aria-labelledby="plan-title">
      <figure class="field-panorama" data-motion="field" data-field-loop>
        <img src="./assets/field/tractor-sunset.webp" alt="Wheat at sunset beside a farm track" width="1280" height="720" loading="lazy">
        <video muted playsinline loop preload="none" data-source="./assets/field/tractor-sunset.mp4" data-small-source="./assets/field/tractor-sunset-small.mp4" aria-hidden="true"></video>
        <div class="field-caption wrap">
          <div><h2 id="plan-title">The field pilot</h2><p>We’re exploring a pilot in the Netherlands and looking for growers to help choose a site.</p></div>
          <button type="button" class="motion-control" data-motion-control hidden>Play field scene</button>
        </div>
      </figure>
    </section>

    <section class="opportunity" id="investors" aria-labelledby="opportunity-title">
      <div class="wrap opportunity-inner" id="partner">
        <h2 id="opportunity-title">Work with us</h2>
        ${partnerLinks()}
      </div>
    </section>
  `;
}
