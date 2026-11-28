import { icon } from './icons.mjs';
const chapters = [
  {
    id: 'lab', label: 'The lab', title: 'It starts in the soil',
    copy: 'Our first candidate is <i>Nostoc commune</i>, a soil-dwelling cyanobacterium.',
    link: ['./research/#preliminary-trials', 'Read the research notes'],
    image: 'research-lab.webp', width: 1080, height: 838,
  },
  {
    id: 'trial', label: 'The study', title: 'Measure what changes',
    copy: 'Compare nutrient uptake and early growth in control and experimental groups.',
    link: ['./research/#programme', 'See the study plan'],
    image: 'research-study.webp', width: 890, height: 1040,
  },
  {
    id: 'field', label: 'The field', title: 'Take it into the field',
    copy: 'A field pilot would test whether promising responses hold across plots.',
    link: ['#roadmap', 'See the field pilot'],
    image: 'research-plots.webp', width: 1280, height: 960, film: true,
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

function researchJourney() {
  return `<section class="research-section wrap" id="research" aria-labelledby="research-title" data-journey>
    <div class="research-heading" id="approach">
      <h2 id="research-title">From lab to field</h2>
    </div>
    <div class="journey-runway" data-journey-runway>
      <div class="journey-stage" data-journey-stage>
        <nav class="journey-navigation" aria-label="Research journey">
          <ol>${chapters.map(({id,label}) => `<li><a href="#chapter-${id}" data-journey-link><img src="./assets/illustrations/research-icon-${id}.webp" alt="" width="144" height="144" loading="lazy">${label}</a></li>`).join('')}</ol>
          <div class="journey-rail" aria-hidden="true"></div>
        </nav>
        <div class="journey-window">
          <div class="journey-thread" aria-hidden="true"></div>
          <div class="journey-track">
            ${chapters.map(({id,title,copy,link,image,width,height,film}) => `<article class="journey-chapter journey-${id}" id="chapter-${id}" data-journey-chapter aria-labelledby="chapter-title-${id}">
              <div class="journey-caption">
                <h3 id="chapter-title-${id}">${title}</h3>
                <p>${copy}</p>
                <a class="inline-link" href="${link[0]}">${link[1]} ${icon('arrowRight')}</a>
              </div>
              <div class="journey-media" aria-hidden="true">
                <div class="journey-figure"${film ? ' data-motion="plots" data-study-film' : ''}>
                  <img src="./assets/illustrations/${image}" alt="" width="${width}" height="${height}" loading="lazy">
                  ${film ? '<video muted playsinline loop preload="none" data-source="./assets/field/research-plots.mp4" data-small-source="./assets/field/research-plots-small.mp4"></video>' : ''}
                </div>
              </div>
            </article>`).join('')}
          </div>
        </div>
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
    </section>

    ${researchJourney()}

    <section class="plan-section" id="roadmap" aria-labelledby="plan-title">
      <figure class="field-panorama" data-motion="field" data-field-loop>
        <img src="./assets/field/open-field-sunset-hd.webp" alt="Wheat stretching to the horizon at sunset" width="1600" height="900" loading="lazy">
        <video muted playsinline loop preload="none" data-source="./assets/field/open-field-sunset-hd.mp4" data-small-source="./assets/field/open-field-sunset-hd-small.mp4" aria-hidden="true"></video>
        <div class="field-caption wrap">
          <div><h2 id="plan-title">The field pilot</h2><p>We’re exploring a pilot in the Netherlands and looking for growers to help choose a site.</p></div>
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
