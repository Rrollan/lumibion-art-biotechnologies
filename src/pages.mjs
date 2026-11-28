import { landing, labArtwork } from './landing.mjs';

const brand = (root) => `<a class="brand" href="${root}" aria-label="LUMIBION Art Biotechnologies, home"><img src="${root}assets/lumibion-emblem.webp" width="48" height="60" alt=""><span>LUMIBION <small class="wordmark-caption">ART BIOTECHNOLOGIES</small></span></a>`;

const button = (url, label, variant = 'solid') => `<a class="button ${variant}" href="${url}">${label}</a>`;
function shell({ title, description, root = './', active, body, home = false }) {
  const pageLink = (page, text) => `<a href="${root}${page}/"${active === page ? ' aria-current="page"' : ''}>${text}</a>`;
  const index = home ? '' : root;
  const canonical = 'https://lumibion.com/' + (active ? active + '/' : '');
  const navigation = [
    [home ? '#research' : root + 'research/', 'Research', active === 'research'],
    [index + '#roadmap', 'Pilot plan'],
    [index + '#investors', 'Investors'],
    [root + 'tour/', 'Field guide', active === 'tour'],
  ];
  const menuLinks = navigation.map(([href, name, current]) =>
    `<a href="${href}"${current ? ' aria-current="page"' : ''}>${name}</a>`
  ).join('');
  const contactLink = `<a class="header-contact" href="${root}partnership/">Contact <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></a>`;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#f4efdb">
  <link rel="canonical" href="${canonical}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="https://lumibion.com/assets/illustrations/cereal-field.webp">
  <title>${title}</title>
  <link rel="icon" href="${root}assets/lumibion-gold-favicon.png" type="image/png" sizes="32x32">
  <link rel="icon" href="${root}assets/lumibion-gold-favicon.ico" sizes="any">
  <link rel="preload" href="${root}assets/instrument-sans.woff2" as="font" type="font/woff2" crossorigin>
  ${home || active === 'research' ? `<link rel="preload" href="${root}assets/instrument-sans-italic.woff2" as="font" type="font/woff2" crossorigin>` : ''}
  <link rel="preload" href="${root}assets/barlow-condensed.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${root}assets/type.css?v=__ASSET_VERSION__">
  <link rel="stylesheet" href="${root}assets/site.css?v=__ASSET_VERSION__">
  <link rel="stylesheet" href="${root}assets/landing.css?v=__ASSET_VERSION__">
  <script type="module" src="${root}assets/site.js?v=__ASSET_VERSION__"></script>
</head>
<body class="${home ? 'home' : ''} ${active || ''}">
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap header-inner">
      ${brand(root)}
      <nav class="site-nav" aria-label="Main navigation">
        ${menuLinks}
      </nav>
      ${contactLink}
      <details class="mobile-nav">
        <summary aria-label="Menu"><span>Menu</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h16M4 15h16"/></svg></summary>
        <nav aria-label="Mobile navigation">
          ${menuLinks}
          <a href="${root}partnership/">Contact</a>
        </nav>
      </details>
    </div>
  </header>
  <main id="main" tabindex="-1">${body}</main>
  <footer class="footer">
    <div class="wrap footer-inner">
      ${brand(root)}
      <nav aria-label="Footer navigation">${pageLink('research','Research')}${pageLink('tour','Field guide')}<a href="${root}#partner">Partnerships</a></nav>
      <p>© LUMIBION Art Biotechnologies</p>
    </div>
  </footer>
</body>
</html>`;
}


const topics = ['Research', 'Field trial', 'Investment'];

export function makeHome() {
  return shell({
    title: 'LUMIBION Art Biotechnologies | Crop Nutrition Research',
    description: 'LUMIBION studies soil microorganisms and crop nutrition, starting with Nostoc commune and a research programme for cereal crops.',
    home: true,
    body: landing()
  });
}

const researchPanels = [
  ['Research question', 'Can <i>Nostoc commune</i> improve nutrient uptake?', 'We want to compare plants grown under the same conditions with and without the material.'],
  ['Current stage', 'The programme is in development', 'We’re considering how to make consistent trial material and looking for a research partner to design an independent study.'],
  ['Field trial', 'What a field trial would test', 'We want to see whether a response in the lab also appears in the field. Wheat and barley are initial candidates. The final crop, site and measurements would be agreed with trial partners.'],
];

function studyPlan() {
  return `<div class="study-grid">
    ${researchPanels.map(([topic, title, copy]) => `<article class="study-card">
      <p class="study-topic">${topic}</p>
      <h3>${title}</h3>
      <p>${copy}</p>
    </article>`).join('')}
  </div>`;
}

export const research = shell({
  title: 'Nostoc commune research | LUMIBION',
  description: 'Read how LUMIBION plans to study Nostoc commune, from the first lab comparison to a possible field trial.',
  root: '../',
  active: 'research',
  body: `
    <div class="wrap">
      <section class="research-header editorial-header section">
        <div>
          <h1>Can microbes help feed crops?</h1>
          <p>Our first study focuses on <i>Nostoc commune</i>, a cyanobacterium found in soils.</p>
          ${button('#programme', 'Read the study plan', 'link')}
        </div>
        <figure><img src="../assets/illustrations/kernels.webp" alt="Botanical illustration of three wheat kernels" width="1000" height="750" fetchpriority="high"></figure>
      </section>
      <section class="programme" id="programme" aria-labelledby="programme-title">
        <h2 id="programme-title">Study plan</h2>
        ${studyPlan()}
      </section>
      <section class="study-chapter" aria-labelledby="lab-title">
        <div class="study-chapter-copy"><h2 id="lab-title">In the lab</h2><p>We would compare plants under the same conditions before asking whether a response can be repeated in a field trial.</p></div>
        ${labArtwork('../')}
      </section>
      <section class="literature programme" aria-labelledby="literature-title">
        <div>
          <p class="section-label"><span></span> Published literature</p>
          <h2 id="literature-title">What other researchers have studied</h2>
        </div>
        <div>
          <p>Independent studies have investigated particular <i>Nostoc commune</i> strains in early plant growth. Their findings apply to the strains and conditions studied. Our proposed trials address how the material we select performs under controlled conditions and in the field.</p>
          <ul>
            <li><a class="text-link" href="https://www.sciencedirect.com/science/article/pii/S2211926425002425">Maize seedling and hydroponic research <span>· Algal Research, 2025</span></a></li>
            <li><a class="text-link" href="https://www.frontiersin.org/journals/plant-science/articles/10.3389/fpls.2025.1659217/full">Wheat seedling research <span>· Frontiers in Plant Science, 2025</span></a></li>
          </ul>
        </div>
      </section>
      <section class="research-band research-partner" aria-labelledby="research-partner-title">
        <h2 id="research-partner-title">Help design the study</h2>
        ${button('../partnership/?topic=0', 'Contact the research team', 'outline')}
      </section>
    </div>`
});

const chapters = [
  ['soil', 'Cereals', 'Why start with cereals?', 'Wheat and barley are candidates for our first studies. The trial crop will depend on the site, the season and the study design.'],
  ['research-in-focus', 'Research', 'What we want to learn about <i>Nostoc commune</i>', 'We’re asking whether this cyanobacterium changes nutrient uptake. A lab comparison would tell us what to look for in a field trial.'],
  ['pilot', 'Field trial', 'What to check in the field', 'Researchers and growers would choose a crop and a site, then agree on what to measure. One question is whether a plant response appears consistently across plots.'],
];

const tourImages = [
  `<figure class="guide-specimen"><img src="../assets/illustrations/kernels.webp" alt="Botanical illustration of wheat kernels" width="1000" height="750" loading="lazy"><figcaption>Wheat grains</figcaption></figure>`,
  `<figure class="specimen-stage guide-specimen">
    <img class="specimen-main" src="../assets/botanical/microbial.webp" alt="" width="560" height="560" loading="lazy">
    <figcaption>Illustration of a microbial colony</figcaption>
  </figure>`,
  `<figure class="guide-field">
    <img src="../assets/illustrations/cereal-field.webp" alt="Drawn landscape of cereal fields" width="1500" height="844" loading="lazy">
  </figure>`,
];

export const tour = shell({
  title: 'Field guide | LUMIBION',
  description: 'A short guide to cereal crops and how LUMIBION plans to study soil microbes in the lab and field.',
  root: '../',
  active: 'tour',
  body: `
    <div class="wrap">
      <section class="tour-header section">
        <h1>Field guide</h1>
        <p>See why the programme starts with cereals and what a field pilot would measure.</p>
      </section>
      <div class="story">
        <nav class="story-nav" aria-label="Field guide chapters">
          ${chapters.map(([id, name]) => `<a href="#${id}">${name}</a>`).join('')}
        </nav>
        ${chapters.map(([id,,title,text], i) => `<section class="story-chapter" id="${id}" aria-labelledby="${id}-title">
          <div class="story-copy">
            <h2 id="${id}-title">${title}</h2>
            <p>${text}</p>
            ${i === 2 ? button('../partnership/?topic=1','Discuss a pilot') : ''}
          </div>
          ${tourImages[i]}
        </section>`).join('')}
      </div>
    </div>`
});

export const partnership = shell({
  title: 'Contact LUMIBION',
  description: 'Contact LUMIBION about research, a field trial or investment.',
  root: '../',
  active: 'partnership',
  body: `
    <section class="section wrap contact-layout">
      <div>
        <h1>Contact LUMIBION</h1>
        <p class="contact-description">Get in touch about research, field trials or investment.</p>
        <a class="text-link" href="../#investors">Explore partnership opportunities</a>
        <figure class="contact-illustration"><img src="../assets/illustrations/cereal-field.webp" alt="Illustration of cereal fields at harvest" width="1500" height="844" loading="lazy"></figure>
      </div>
      <form class="enquiry-form" action="../api/enquiries" method="post" data-enquiry>
        <label for="topic">Topic</label>
        <select id="topic" name="topic">${topics.map((topic, index) => `<option value="${index}">${topic}</option>`).join('')}</select>
        <label for="name">Name</label>
        <input id="name" name="name" autocomplete="name" maxlength="100" required>
        <label for="organisation">Organisation <span>(optional)</span></label>
        <input id="organisation" name="organisation" autocomplete="organization" maxlength="140">
        <label for="email">Email</label>
        <input id="email" name="email" type="email" autocomplete="email" maxlength="200" required>
        <label for="message">What would you like to discuss?</label>
        <textarea id="message" name="message" rows="5" maxlength="3000" required></textarea>
        <div class="trap-field" hidden inert>
          <label for="fax">Fax number</label>
          <input id="fax" name="fax" autocomplete="off" tabindex="-1">
        </div>
        <p class="form-note" id="form-note">We use these details to respond to your enquiry and keep submissions for up to 90 days.</p>
        <button class="button solid" type="submit" aria-describedby="form-note">Send enquiry</button>
        <p class="form-status" role="status"></p>
      </form>
    </section>`
});
