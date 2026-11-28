import { icon } from './icons.mjs';
const chapters = [
  {
    id: 'lab', symbol: 'microscope', label: 'The lab', title: 'It starts in the soil',
    copy: 'Our first candidate is <i>Nostoc commune</i>, a soil-dwelling cyanobacterium.',
    link: ['./research/#preliminary-trials', 'Read the research notes'],
    image: 'research-lab.webp', width: 1080, height: 838,
  },
  {
    id: 'trial', symbol: 'compare', label: 'The study', title: 'Measure what changes',
    copy: 'Compare nutrient uptake and early growth in control and experimental groups.',
    link: ['./research/#controlled-study', 'See the study plan'],
    image: 'research-sunflower.webp', width: 1040, height: 880,
  },
  {
    id: 'field', symbol: 'field', label: 'The field', title: 'Take it into the field',
    copy: 'A field pilot would test whether promising responses hold across plots.',
    link: ['#roadmap', 'See the field pilot'],
    image: 'diverse-plots.webp', width: 1200, height: 800,
  },
];

const partners = [
  ['microscope', 'Research teams', 'Help design the independent study.'],
  ['sprout', 'Growers', 'Plan a trial that fits your farm.'],
];

export function labArtwork(root = './', priority) {
  return `<figure class="lab-artwork"><img src="${root}assets/illustrations/contact-lab.webp" alt="Illustrative view of glass sample vessels on a laboratory bench" width="1200" height="800" ${priority === 'high' ? 'fetchpriority="high"' : 'loading="lazy"'}></figure>`;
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
          <ol>${chapters.map(({id,symbol,label}) => `<li><a href="#chapter-${id}" data-journey-link>${icon(symbol)}${label}</a></li>`).join('')}</ol>
          <div class="journey-rail" aria-hidden="true"></div>
        </nav>
        <div class="journey-window">
          <div class="journey-thread" aria-hidden="true"></div>
          <div class="journey-track">
            ${chapters.map(({id,title,copy,link,image,width,height}) => `<article class="journey-chapter journey-${id}" id="chapter-${id}" data-journey-chapter aria-labelledby="chapter-title-${id}">
              <div class="journey-caption">
                <h3 id="chapter-title-${id}">${title}</h3>
                <p>${copy}</p>
                <a class="inline-link" href="${link[0]}">${link[1]} ${icon('arrowRight')}</a>
              </div>
              <div class="journey-media" aria-hidden="true">
                <div class="journey-figure">
                  <img src="./assets/illustrations/${image}" alt="" width="${width}" height="${height}" loading="lazy">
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
        <img src="./assets/field/pilot-greenhouse.webp" alt="Illustrative scene of an agricultural researcher among greenhouse crops" width="1280" height="720" loading="lazy">
        <video muted playsinline loop preload="none" data-source="./assets/field/pilot-greenhouse.mp4" data-small-source="./assets/field/pilot-greenhouse-small.mp4" aria-hidden="true"></video>
        <div class="field-caption wrap">
          <div><h2 id="plan-title">The field pilot</h2><p>We’re exploring a pilot in the Netherlands and looking for growers to help choose a site.</p></div>
        </div>
      </figure>
    </section>

    <section class="opportunity" id="investors" aria-labelledby="opportunity-title">
      <div class="wrap">
        <article class="investor-panel" id="partner">
          <div class="investor-copy">
            <p class="investor-label">${icon('investment')}For investors</p>
            <h2 id="opportunity-title">Fund an independent study.</h2>
            <p>Help us test how a soil microbe affects crop nutrition. The results would guide a field pilot with growers in the Netherlands.</p>
            <div class="investor-actions">
              <a class="button solid" href="./partnership/?topic=2">Discuss investment ${icon('arrowRight')}</a>
              <a class="inline-link" href="./company/#company-plan">See the development plan ${icon('arrowRight')}</a>
            </div>
          </div>
          <figure class="investor-image" aria-hidden="true">
            <img src="./assets/illustrations/investor-trial-plots.webp" alt="" width="1360" height="850" loading="lazy" decoding="async">
          </figure>
        </article>
        <div class="opportunity-inner">
          ${partnerLinks()}
        </div>
      </div>
    </section>
  `;
}
