const arrow = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>`;
const action = (url, text, variant = 'l-primary') => `<a class="l-action ${variant}" href="${url}">${text}${arrow}</a>`;

const milestones = [
  ['Controlled study', 'Compare nutrient uptake and root development in treated and untreated plants grown under the same conditions.'],
  ['Consistent trial material', 'Assess a photobioreactor as a way to prepare comparable material for repeat studies.'],
  ['Field pilot', 'Choose a cereal crop and trial site with growers, then agree on what to measure across plots.'],
];

const partners = [
  ['Research teams', 'Help design an independent study and agree on how to evaluate the results.', 'Discuss research'],
  ['Growers', 'Help frame a trial around field conditions and decisions that matter to your farm.', 'Discuss a field trial'],
  ['Investors', 'Explore what it will take to move from a controlled study to a field pilot.', 'Talk to the team'],
];

export function landing() {
  return `
    <section class="intro" aria-labelledby="hero-title">
      <div class="wrap intro-grid">
        <div class="intro-copy">
          <p class="section-label"><span></span> Crop science</p>
          <h1 id="hero-title">Crop nutrition starts in the <em>soil.</em></h1>
          <p class="intro-description">We’re studying whether soil microorganisms can help crops take up nutrients. Our first programme focuses on <i>Nostoc commune</i>, a cyanobacterium found in soils.</p>
          <div class="intro-actions">
            ${action('#research', 'Explore the research')}
            <a class="inline-link" href="#investors">For investors ${arrow}</a>
          </div>
        </div>
        <figure class="emblem-stage" aria-label="LUMIBION emblem, a gold double helix with two green leaves">
          <div class="emblem-background" aria-hidden="true"></div>
          <img class="emblem-fallback" src="./assets/emblem-poster.webp" width="600" height="700" alt="" fetchpriority="high">
          <canvas aria-hidden="true"></canvas>
          <figcaption>
            <span>The LUMIBION emblem</span>
            <div class="emblem-controls" data-emblem-controls hidden>
              <button type="button" data-emblem-turn="-.55" aria-label="Rotate emblem left">←</button>
              <button type="button" data-emblem-turn=".55" aria-label="Rotate emblem right">→</button>
              <button type="button" data-emblem-motion>Pause</button>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="study-overview wrap" id="approach" aria-label="Programme at a glance">
      <dl class="study-facts">
        <div><dt>Current stage</dt><dd>Research &amp; development</dd></div>
        <div><dt>First application</dt><dd>Cereal crop nutrition</dd></div>
        <div><dt>Next milestone</dt><dd>Independent evaluation</dd></div>
      </dl>
    </section>

    <section class="research-section wrap" id="research" aria-labelledby="research-title">
      <div class="research-visual">
        <img src="./assets/botanical/soil-section.webp" alt="Illustration of a seedling and its roots in a cross-section of soil" width="560" height="560" loading="lazy">
        <p>Root zone illustration</p>
      </div>
      <div class="research-copy">
        <p class="section-label"><span></span> Our research</p>
        <h2 id="research-title">What happens around the roots?</h2>
        <p>Plants absorb dissolved nutrients through their roots. We want to know whether <i>Nostoc commune</i> changes what a plant can take up, and whether the same response appears under field conditions.</p>
        <div class="research-details">
          <details>
            <summary>What would we measure?<span aria-hidden="true"></span></summary>
            <p>Nutrient uptake and root development would be the starting points. A study could also measure soil moisture to see how conditions around the roots differ.</p>
          </details>
          <details>
            <summary>Why start with cereals?<span aria-hidden="true"></span></summary>
            <p>Wheat and barley are candidates for the first programme. The trial crop will depend on the site, the growing season and the study design.</p>
          </details>
        </div>
        <a class="inline-link" href="./research/">View the research programme ${arrow}</a>
      </div>
    </section>

    <section class="field-story" aria-labelledby="field-title">
      <picture>
        <source media="(max-width: 680px)" srcset="./assets/botanical/field-photo-sm.webp">
        <img src="./assets/botanical/field-photo.webp" width="1440" height="960" alt="" loading="lazy">
      </picture>
      <div class="wrap field-story-inner">
        <h2 id="field-title">From lab<br> to field.</h2>
        <p>Field conditions vary with soil, weather and growing practices. A pilot would show whether a response we see in a controlled study can be repeated across plots.</p>
      </div>
    </section>

    <section class="plan-section wrap" id="roadmap" aria-labelledby="plan-title">
      <div>
        <p class="section-label"><span></span> Development plan</p>
        <h2 id="plan-title">The road to a field pilot</h2>
        <p>We’re exploring the Netherlands as a base for working with European researchers and growers.</p>
      </div>
      <ol class="milestones">
        ${milestones.map(([title, copy], i) => `<li><span aria-hidden="true">0${i + 1}</span><div><h3>${title}</h3><p>${copy}</p></div></li>`).join('')}
      </ol>
    </section>

    <section class="opportunity" id="investors" aria-labelledby="opportunity-title">
      <div class="wrap opportunity-inner" id="partner">
        <div class="opportunity-intro">
          <p class="section-label"><span></span> Partnerships</p>
          <h2 id="opportunity-title">Help take the research into the field.</h2>
          <p>We’re looking for partners for the next stage, from independent evaluation to designing and funding a pilot.</p>
        </div>
        <div class="partner-grid">
          ${partners.map(([title, copy, cta], i) => `<article><h3>${title}</h3><p>${copy}</p><a class="inline-link" href="./partnership/?topic=${i}">${cta} ${arrow}</a></article>`).join('')}
        </div>
      </div>
    </section>
  `;
}
