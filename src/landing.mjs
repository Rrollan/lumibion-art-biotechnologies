const arrow = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>`;
const arrowDown = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15m-6-6 6 6 6-6"/></svg>`;
const action = (url, text) => `<a class="l-action" href="${url}">${text}${arrow}</a>`;

const milestones = [
  ['Controlled study', 'Compare nutrient uptake and root development in treated and untreated plants grown under the same conditions.'],
  ['Consistent trial material', 'Assess whether a photobioreactor can prepare comparable material for repeat studies.'],
  ['Field pilot', 'Choose a cereal crop and trial site with growers, then agree on what to measure across plots.'],
];

const partners = [
  ['Research teams', 'Help design an independent study and agree on how to evaluate the results.'],
  ['Growers', 'Help frame a trial around field conditions and decisions that matter to your farm.'],
  ['Investors', 'Discuss what it will take to move from a controlled study to a field pilot.'],
];

const lens = [
  ['Root zone', 'Where nutrients enter', 'Plants absorb dissolved nutrients through their roots. We’re studying whether <i>Nostoc commune</i> changes what wheat or barley can take up.', 'root'],
  ['Plant response', 'What changes in the plant?', 'We would start by measuring nutrient uptake and root development in comparable growing conditions.', 'seedling'],
  ['Field conditions', 'Does the response repeat?', 'Soil, weather and farming practices vary. A field pilot would show whether a response from the lab repeats across plots.', 'plots'],
];

const photos = {
  seedling: '<img src="./assets/botanical/sunflower-specimen.webp" alt="Illustration of a sunflower showing its roots" width="512" height="1530" loading="lazy">',
  plots: '<img src="./assets/botanical/field-photo.webp" alt="Rows of cereals in a field" width="1440" height="960" loading="lazy">',
};

function film(name, alt, hero = false) {
  return `<figure class="film film-${name}" data-film="${hero ? 'hero' : 'roots'}">
    <picture>${name === 'wheat' ? `<source media="(max-width: 640px)" srcset="./assets/cinema/${name}-small.webp">` : ''}
      <img src="./assets/cinema/${name}.webp" alt="${alt}" width="1280" height="720" ${hero ? 'fetchpriority="high"' : 'loading="lazy"'}>
    </picture>
    <video data-film-src="./assets/cinema/${name}.mp4" muted playsinline preload="none" aria-hidden="true"${hero ? ' data-film-small="./assets/cinema/wheat-small.mp4"' : ''}></video>
    ${hero ? '' : `<figcaption class="root-caption">Root zone illustration</figcaption><div class="root-controls" data-root-controls hidden>
      <label for="root-reveal">Reveal the roots</label>
      <input id="root-reveal" type="range" min="0" max="100" value="0" data-root-reveal>
    </div>`}
  </figure>`;
}

function emblem() {
  return `<figure class="emblem-stage" aria-label="LUMIBION emblem, a gold double helix with two green leaves">
    <div class="emblem-background" aria-hidden="true"></div>
    <img class="emblem-fallback" src="./assets/emblem-poster.webp" width="429" height="768" alt="" loading="lazy">
    <canvas aria-hidden="true"></canvas>
    <figcaption>
      <span>The LUMIBION emblem</span>
      <div class="emblem-controls" data-emblem-controls hidden>
        <button type="button" data-emblem-turn="-.55" aria-label="Rotate emblem left">←</button>
        <button type="button" data-emblem-turn=".55" aria-label="Rotate emblem right">→</button>
        <button type="button" data-emblem-motion>Pause</button>
      </div>
    </figcaption>
  </figure>`;
}

export function landing() {
  return `
    <section class="intro" aria-labelledby="hero-title">
      <div class="intro-scene">
        ${film('wheat', '', true)}
        <div class="wrap intro-grid">
          <div class="intro-copy">
            <p class="section-label"><span></span> Crop nutrition research</p>
            <h1 id="hero-title">It starts<br><em>in the soil.</em></h1>
            <p class="intro-description">Can a soil microorganism help cereal crops take up nutrients? LUMIBION is developing a research programme around <i>Nostoc commune</i>.</p>
            <div class="intro-actions">
              ${action('#research', 'Explore the research')}
              <a class="inline-link" href="#investors">For investors ${arrow}</a>
            </div>
          </div>
          <a class="hero-down" href="#approach" aria-label="Continue to programme overview">${arrowDown}</a>
          <div class="intro-controls"><button class="film-button" type="button" data-scroll-motion hidden>Pause motion</button></div>
        </div>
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
        <div>
          <p class="section-label"><span></span> Our research</p>
          <h2 id="research-title">Below the surface</h2>
        </div>
        <p>We’re following one question from the root zone to the field. Explore what we plan to measure along the way.</p>
      </div>
      <div class="research-lens" data-lens>
        <div class="lens-tabs" data-lens-tabs role="tablist" aria-label="Explore the research" hidden>
          ${lens.map(([label,,,id], i) => `<button type="button" id="tab-${id}" role="tab" aria-selected="${i === 0}" aria-controls="lens-${id}" tabindex="${i === 0 ? 0 : -1}">${label}</button>`).join('')}
        </div>
        ${lens.map(([, title, copy, id]) => `<div class="lens-panel lens-${id}" id="lens-${id}" data-lens-panel>
          <div class="lens-media">${id === 'root' ? film('roots', 'Illustration of fine roots extending through soil') : photos[id]}</div>
          <div class="lens-copy"><h3>${title}</h3><p>${copy}</p><a class="inline-link" href="./research/">View the study plan ${arrow}</a></div>
        </div>`).join('')}
      </div>
    </section>

    <section class="plan-section" id="roadmap" aria-labelledby="plan-title">
      <div class="wrap plan-grid">
        <div class="plan-copy">
          <p class="section-label"><span></span> Development plan</p>
          <h2 id="plan-title">The road to<br> a field pilot</h2>
          <p>We’re exploring the Netherlands as a base for working with European researchers and growers.</p>
          <ol class="milestones">
            ${milestones.map(([title, copy], i) => `<li><span class="milestone-count" aria-hidden="true">0${i + 1}</span><div><h3>${title}</h3><p>${copy}</p></div></li>`).join('')}
          </ol>
        </div>
        ${emblem()}
      </div>
    </section>

    <section class="opportunity" id="investors" aria-labelledby="opportunity-title">
      <div class="wrap opportunity-inner" id="partner">
        <div class="opportunity-intro">
          <p class="section-label"><span></span> Partnerships</p>
          <h2 id="opportunity-title">Take the research into the field.</h2>
          <p>We’re looking for partners for independent evaluation and for designing and funding a pilot.</p>
        </div>
        <div class="partner-grid">
          ${partners.map(([title, copy], i) => `<a class="partner-link" href="./partnership/?topic=${i}"><div><h3>${title}</h3><p>${copy}</p></div><span>${arrow}</span></a>`).join('')}
        </div>
      </div>
    </section>
  `;
}
