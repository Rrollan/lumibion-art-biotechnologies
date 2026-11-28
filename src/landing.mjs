import { icon } from './icons.mjs';
import { studyDisclosure } from './sl-controls.mjs';
const chapters = [
  {
    id: 'lab', label: 'Laboratory', title: 'One soil microbe',
    copy: [
      'Our first candidate is <i>Nostoc commune</i>, a soil-dwelling cyanobacterium.',
      'Among major agricultural crops, cereals—such as wheat, rye, and oats—show the greatest response to our product.',
      'Furthermore, a series of preliminary trials has demonstrated excellent results with dicotyledonous plants as well, including amaranth, sunflowers, and a variety of other agricultural crops.',
    ],
    link: ['./research/', 'Read the research plan'],
  },
  {
    id: 'trial', label: 'Controlled study', title: 'Measure nutrient uptake',
    copy: ['Compare nutrient uptake and early growth with and without the study material.'],
    comparison: true,
  },
  {
    id: 'field', label: 'Field pilot', title: 'Test across plots',
    copy: ['If a response repeats in the lab, check whether it holds in the field.'],
    link: ['#roadmap', 'Continue to the field'],
  },
];

const partners = [
  ['microscope', 'Research teams', 'Design an independent study.'],
  ['sprout', 'Growers', 'Plan a trial that fits a working farm.'],
  ['investment', 'Investors', 'Discuss funding for independent evaluation.'],
];

export function labArtwork(root = './', priority) {
  return `<figure class="lab-artwork"><img src="${root}assets/illustrations/lab-bench.webp" alt="Illustrative view of a laboratory bench with an optical microscope and a glass Petri dish" width="1200" height="800" ${priority === 'high' ? 'fetchpriority="high"' : 'loading="lazy"'}></figure>`;
}

function partnerLinks() {
  return `<div class="partner-grid">
    ${partners.map(([symbol, title, copy], i) => `<a class="partner-link" href="./partnership/?topic=${i}"><span class="partner-icon">${icon(symbol)}</span><div><h3>${title}</h3><p>${copy}</p></div>${icon('arrowRight')}</a>`).join('')}
  </div>`;
}

function comparison() {
  return studyDisclosure('<dl><div><dt>Comparison group</dt><dd>Plants without the study material.</dd></div><div><dt>Study group</dt><dd>Plants with the study material.</dd></div></dl>');
}

function researchJourney() {
  return `<section class="research-section wrap" id="research" aria-labelledby="research-title" data-journey>
    <div class="research-heading">
      <h2 id="research-title">From lab to field</h2>
      <p id="approach">Seeking partners for an independent study.</p>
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
            <img src="./assets/field/open-field-tractor-hd.webp" alt="" width="1600" height="900" loading="lazy">
          </div>
        </div>
        <nav class="journey-navigation" aria-label="Research journey">
          <div class="journey-rail" aria-hidden="true"></div>
          <ol>${chapters.map(({id,label}) => `<li><a href="#chapter-${id}" data-journey-link><span class="journey-icon"><img src="./assets/illustrations/journey-${id}.webp" alt="" width="144" height="144" loading="lazy"></span><span>${label}</span></a></li>`).join('')}</ol>
        </nav>
      </div>
      <div class="journey-chapters">
        ${chapters.map(({id,title,copy,link,comparison:hasComparison}) => `<article class="journey-chapter" id="chapter-${id}" data-journey-chapter aria-labelledby="chapter-title-${id}">
          <div class="journey-chapter-body">
            <h3 id="chapter-title-${id}">${title}</h3>
            <div class="journey-chapter-copy">${copy.map((paragraph) => `<p>${paragraph}</p>`).join('')}</div>
            ${link ? `<a class="inline-link" href="${link[0]}">${link[1]} ${icon('arrowRight')}</a>` : ''}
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
        <img src="./assets/field/wheat-seasons.webp" alt="" width="1600" height="900" fetchpriority="high">
        <video muted playsinline loop preload="none" data-source="./assets/field/wheat-seasons-hd.mp4" data-small-source="./assets/field/wheat-seasons-hd-small.mp4"></video>
        <video muted playsinline loop preload="none" data-source="./assets/field/wheat-closeup-hd.mp4" data-small-source="./assets/field/wheat-closeup-hd-small.mp4"></video>
      </div>
      <div class="wrap intro-grid">
        <div class="intro-copy">
          <h1 id="hero-title">What feeds a crop?</h1>
          <p>Can a soil microbe help wheat and barley take up nutrients? We are developing technologies that confirm this.</p>
          <a class="l-action" href="#research">Explore the research ${icon('arrowDown')}</a>
        </div>
      </div>
      <button class="intro-playback" type="button" data-motion-control hidden><span data-motion-label>Play background film</span></button>
    </section>

    ${researchJourney()}

    <section class="plan-section" id="roadmap" aria-labelledby="plan-title">
      <figure class="field-panorama" data-motion="field" data-field-loop>
        <img src="./assets/field/open-field-sunset-hd.webp" alt="Wheat stretching to the horizon at sunset" width="1600" height="900" loading="lazy">
        <video muted playsinline loop preload="none" data-source="./assets/field/open-field-sunset-hd.mp4" data-small-source="./assets/field/open-field-sunset-hd-small.mp4" aria-hidden="true"></video>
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
