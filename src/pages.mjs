import { landing } from './landing.mjs';
import { icon } from './icons.mjs';
import { enquiryControl, studyDisclosure } from './sl-controls.mjs';

const brand = (root) => `<a class="brand" href="${root}" aria-label="LUMIBION Art Biotechnologies, home"><img src="${root}assets/lumibion-helix.webp" width="75" height="160" alt=""><span>LUMIBION <small class="wordmark-caption">ART BIOTECHNOLOGIES</small></span></a>`;

const button = (url, label, variant = 'solid', symbol = 'arrowRight') => `<a class="button ${variant}" href="${url}">${label}${icon(symbol)}</a>`;
const editorialImages = {
  research: 'research-bench.webp',
  tour: 'guide-seeds.webp',
  company: 'company-dutch-glass.webp',
  partnership: 'contact-lab.webp',
};

function illustration({ image, alt, width, height, high = false }) {
  return `<img src="../assets/illustrations/${image}" alt="${alt}" width="${width}" height="${height}" ${high ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
}

function shell({ title, description, root = './', active, body, home = false }) {
  const pageLink = (page, text) => `<a href="${root}${page}/"${active === page ? ' aria-current="page"' : ''}>${text}</a>`;
  const index = home ? '' : root;
  const canonical = 'https://lumibion.com/' + (active ? active + '/' : '');
  const navigation = [
    [root + 'research/', 'Research', 'microscope', active === 'research'],
    [index + '#roadmap', 'Pilot plan', 'field'],
    [index + '#investors', 'Investors', 'investment'],
    [root + 'tour/', 'Field guide', 'guide', active === 'tour'],
    [root + 'company/', 'Company', 'company', active === 'company'],
  ];
  const menuLinks = navigation.map(([href, name, symbol, current]) =>
    `<a href="${href}"${current ? ' aria-current="page"' : ''}>${icon(symbol)}${name}</a>`
  ).join('');
  const libraryControl = active === 'research' ? 'disclosure' : active === 'partnership' ? 'send' : '';
  const contactLink = (className = '') => `<a${className ? ` class="${className}"` : ''} href="${root}partnership/"${active === 'partnership' ? ' aria-current="page"' : ''}>${icon('envelope')}Contact</a>`;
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
  <meta property="og:image" content="https://lumibion.com/assets/${home ? 'field/wheat-seasons.webp' : `illustrations/${editorialImages[active]}`}">
  <title>${title}</title>
  <link rel="icon" href="${root}assets/lumibion-helix-favicon.png" type="image/png" sizes="32x32">
  <link rel="icon" href="${root}assets/lumibion-helix-favicon.ico" sizes="any">
  <link rel="preload" href="${root}assets/instrument-sans.woff2" as="font" type="font/woff2" crossorigin>
  ${home || active === 'research' ? `<link rel="preload" href="${root}assets/instrument-sans-italic.woff2" as="font" type="font/woff2" crossorigin>` : ''}
  <link rel="preload" href="${root}assets/barlow-condensed.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${root}assets/type.css?v=__ASSET_VERSION__">
  ${libraryControl ? `<link rel="stylesheet" href="${root}assets/sl-ui/${libraryControl}/buttons.css?v=__ASSET_VERSION__">` : ''}
  <link rel="stylesheet" href="${root}assets/site.css?v=__ASSET_VERSION__">
  <link rel="stylesheet" href="${root}assets/icons.css?v=__ASSET_VERSION__">
  <link rel="stylesheet" href="${root}assets/landing.css?v=__ASSET_VERSION__">
  ${['research', 'tour', 'company'].includes(active) ? `<link rel="stylesheet" href="${root}assets/editorial.css?v=__ASSET_VERSION__">` : ''}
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
      ${contactLink('header-contact')}
      <details class="mobile-nav">
        <summary aria-label="Menu"><span>Menu</span>${icon('menu')}</summary>
        <nav aria-label="Mobile navigation">
          ${menuLinks}
          ${contactLink()}
        </nav>
      </details>
    </div>
  </header>
  <main id="main" tabindex="-1">${body}</main>
  <footer class="footer">
    <div class="wrap footer-inner">
      ${brand(root)}
      <nav aria-label="Footer navigation">${pageLink('research','Research')}${pageLink('tour','Field guide')}${pageLink('company','Company')}${pageLink('partnership','Contact')}</nav>
      <p>© LUMIBION</p>
    </div>
  </footer>
</body>
</html>`;
}


const topics = [
  ['Research', 'microscope', 'Tell us what you’d like to study or how you could help evaluate the candidate.'],
  ['Field trial', 'sprout', 'Tell us about your crops, growing region and interest in a field trial.'],
  ['Investment', 'investment', 'Tell us what you’d like to know about the study, pilot or investment opportunity.'],
];

export function makeHome() {
  return shell({
    title: 'LUMIBION Art Biotechnologies | Crop Nutrition Research',
    description: 'LUMIBION is developing a study on the soil microbe Nostoc commune and nutrient uptake in cereal crops.',
    home: true,
    body: landing()
  });
}

const researchPanels = [
  ['sample', 'Trial material', 'Use a consistent sample', 'Prepare comparable material for each repeat and document what goes into the study.'],
  ['compare', 'Controlled Study', 'Assessing Plant Response', 'Compare the nutrient uptake and early growth metrics of plants in the control and experimental groups.'],
  ['field', 'Field pilot', 'Check that it repeats', 'If the lab study supports a pilot, agree on the crop, site and measurements with growers.'],
];

function studyPlan() {
  return `<ol class="protocol">
    ${researchPanels.map(([symbol, topic, title, copy]) => `<li class="protocol-step"${symbol === 'compare' ? ' id="controlled-study"' : ''}>
      <span class="protocol-icon">${icon(symbol)}</span>
      <div><p class="protocol-topic">${topic}</p>
        <h3>${title}</h3>
        <p>${copy}</p>
        ${symbol === 'compare' ? `<div class="study-groups">${studyDisclosure('<dl><div><dt>Control group</dt><dd>Plants without the study material.</dd></div><div><dt>Experimental group</dt><dd>Plants with the study material.</dd></div></dl>')}</div>` : ''}
      </div>
    </li>`).join('')}
  </ol>`;
}

export const research = shell({
  title: 'Nostoc commune research | LUMIBION',
  description: 'Read how LUMIBION plans to study Nostoc commune, from the first lab comparison to a possible field trial.',
  root: '../',
  active: 'research',
  body: `
    <div class="wrap">
      <section class="research-lead" aria-labelledby="research-heading">
        <div class="editorial-intro">
          <h1 id="research-heading"><i>Nostoc commune</i><br>and crop nutrition</h1>
          <div>
            <p>Can this soil cyanobacterium change how cereal crops take up nutrients? The study is in development.</p>
            ${button('#programme', 'Read the study plan', 'link', 'arrowDown')}
          </div>
        </div>
        <figure class="editorial-frame research-lead-image" data-editorial-motion>${illustration({ image: editorialImages.research, alt: 'Illustration of a microscope and plant material on a laboratory bench', width: 1440, height: 810, high: true })}</figure>
      </section>
      <section class="candidate programme" aria-labelledby="candidate-title">
        <figure>
          <div class="editorial-frame candidate-frame" data-editorial-motion>${illustration({ image: 'research-nostoc.webp', alt: 'Illustration of winding chains of rounded Nostoc commune cells', width: 1280, height: 720 })}</div>
          <figcaption>Scientific illustration of <i>Nostoc commune</i></figcaption>
        </figure>
        <div>
          <h2 id="candidate-title">The first candidate</h2>
          <p><i>Nostoc commune</i> is a soil-dwelling cyanobacterium. Its rounded cells form winding chains surrounded by a gelatinous sheath.</p>
          <a class="text-link" href="https://doi.org/10.3390/microorganisms9030487">See published microscopy ${icon('arrowRight')}</a>
        </div>
      </section>
      <section class="programme protocol-layout" id="programme" aria-labelledby="programme-title">
        <div>
          <h2 id="programme-title">Study plan</h2>
          <p>Start with a controlled comparison, then use the results to decide whether to run a field pilot.</p>
        </div>
        ${studyPlan()}
      </section>
      <section class="trial-feature programme" id="preliminary-trials" aria-labelledby="preliminary-title">
        <figure class="editorial-frame trial-photo" data-editorial-motion>${illustration({ image: 'research-trial-leaves.webp', alt: 'An illustrative botanical arrangement of crop leaves', width: 1120, height: 840 })}</figure>
        <div>
          <h2 id="preliminary-title">Preliminary trials</h2>
          <p>Our first candidate is <i>Nostoc commune</i>, a soil-dwelling cyanobacterium. In our preliminary trials, wheat, rye, and oats showed the strongest response to our product. We also saw promising responses in amaranth, sunflowers, and other crops.</p>
          <p>Next, we want to see whether those responses hold up in an independent study.</p>
        </div>
      </section>
      <section class="sources programme" aria-labelledby="literature-title">
        <div>
          <h2 id="literature-title">Published studies</h2>
          <p>Researchers have tested specific cyanobacterial strains on maize and wheat seedlings. LUMIBION’s candidate needs its own evaluation.</p>
        </div>
        <ul>
          <li><a href="https://doi.org/10.1016/j.algal.2025.104131"><span><strong>Maize seedling and hydroponic research</strong><small>Algal Research, 2025</small></span>${icon('arrowRight')}</a></li>
          <li><a href="https://doi.org/10.3389/fpls.2025.1659217"><span><strong>Wheat seedling research</strong><small>Frontiers in Plant Science, 2025</small></span>${icon('arrowRight')}</a></li>
        </ul>
      </section>
      <section class="research-band research-partner" aria-labelledby="research-partner-title">
        <h2 id="research-partner-title">Help design the study</h2>
        ${button('../partnership/?topic=0', 'Contact the research team', 'outline', 'envelope')}
      </section>
    </div>`
});

const chapters = [
  { id: 'soil', symbol: 'sprout', name: 'Crop', title: 'Choose a crop',
    text: 'Wheat and barley are candidates. The choice depends on the site and planting season.',
    image: editorialImages.tour, alt: 'Illustrative close-up of sunflower, amaranth and barley seeds', high: true },
  { id: 'research-in-focus', symbol: 'measure', name: 'Measurements', title: 'Agree on what to measure',
    text: 'Start with nutrient uptake and early growth. Use the controlled study to decide which measurements belong in the field.',
    image: 'guide-measurement.webp', alt: 'Illustration of seedling height being measured with a steel ruler',
    action: ['../research/#controlled-study', 'Read the controlled study', 'link', 'arrowRight'] },
  { id: 'pilot', symbol: 'location', name: 'Site', title: 'Find a site for the trial',
    text: 'We’re exploring the Netherlands for a pilot. Growers can help assess how a trial would fit their plots and field calendar.',
    image: 'guide-trial-site.webp', alt: 'Illustrative view of a Dutch crop field beside a drainage canal',
    action: ['../partnership/?topic=1', 'Discuss a pilot', 'solid', 'envelope'] },
];

export const tour = shell({
  title: 'Field guide | LUMIBION',
  description: 'A short guide to cereal crops and how LUMIBION plans to study soil microbes in the lab and field.',
  root: '../',
  active: 'tour',
  body: `
    <div class="wrap">
      <div class="guide-layout">
        <div class="guide-sidebar">
          <h1>Field guide</h1>
          <p>Decisions to make with growers before a pilot.</p>
          <nav class="guide-index" aria-label="Field guide chapters" data-guide-index>
            ${chapters.map(({id, symbol, name}) => `<a href="#${id}">${icon(symbol)}${name}${icon('arrowRight')}</a>`).join('')}
          </nav>
        </div>
        <div class="guide-chapters">
          ${chapters.map(({id, title, text, image, alt, high, action}) => `<section class="guide-chapter" id="${id}" aria-labelledby="${id}-title">
            <figure class="editorial-frame" data-editorial-motion>${illustration({ image, alt, high, width: 1280, height: 850 })}</figure>
            <div class="guide-copy">
              <h2 id="${id}-title">${title}</h2>
              <div><p>${text}</p>${action ? button(...action) : ''}</div>
            </div>
          </section>`).join('')}
        </div>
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
      <div class="contact-intro">
        <h1>Let’s talk.</h1>
        <p class="contact-description">Get in touch with LUMIBION about a study, a field trial or funding the next stage.</p>
        <figure class="contact-illustration"><img src="../assets/illustrations/contact-lab.webp" alt="" width="1200" height="800" fetchpriority="high"></figure>
      </div>
      <form class="enquiry-form" action="../api/enquiries" method="post" data-enquiry>
        <fieldset class="enquiry-topics">
          <legend>What brings you here?</legend>
          <div class="topic-options">
            ${topics.map(([topic, symbol, hint], index) => `<label class="topic-option"><input type="radio" name="topic" value="${index}" data-topic-hint="${hint}"${index === 0 ? ' checked' : ''}><span>${icon(symbol)}${topic}</span></label>`).join('')}
          </div>
        </fieldset>
        <div class="enquiry-fields">
          <label>Name<input name="name" autocomplete="name" maxlength="100" required></label>
          <label>Email<input name="email" type="email" autocomplete="email" maxlength="200" required></label>
          <label class="enquiry-wide">Organisation <span>(optional)</span><input name="organisation" autocomplete="organization" maxlength="140"></label>
          <label class="enquiry-wide">Message<textarea name="message" rows="4" maxlength="3000" aria-describedby="topic-hint" required></textarea></label>
        </div>
        <p class="enquiry-hint" id="topic-hint">${topics[0][2]}</p>
        <div class="trap-field" hidden inert>
          <label for="fax">Fax number</label>
          <input id="fax" name="fax" autocomplete="off" tabindex="-1">
        </div>
        <p class="form-note" id="form-note">We share your enquiry with our team in Telegram and keep a copy on our server for up to 90 days.</p>
        <button class="button solid" type="submit" aria-describedby="form-note">Send enquiry${icon('send')}</button>
        ${enquiryControl()}
        <p class="form-status" role="status"></p>
      </form>
    </section>`
});

const companyTracks = [
  ['microscope', 'Microbial biotechnology', 'Study how microbes interact with plants and soil.'],
  ['sprout', 'Plant nutrition', 'Develop biological products for crop nutrition and test their effects.'],
  ['environment', 'Environmental biotechnology', 'Explore longer-term uses in resource recovery and remediation.'],
];

export const companyTeam = [
  {
    name: 'Valerii Artemii',
    role: 'CEO',
    portrait: 'valerii-artemii.webp',
    bio: 'A veterinary academy graduate, Valerii founded three businesses operating across Italy, Moldova, the Netherlands and Czechia. He won international tenders for projects involving 130 farms in Moldova and construction at Milan Malpensa Airport.',
  },
  {
    name: 'Yurii Yakubovskyi',
    role: 'Head of Research &amp; Development (R&amp;D)',
    portrait: 'yurii-yakubovskyi.webp',
    bio: 'A biochemist and biotechnologist, Yurii has led research on microbial biofertilisers and plant biostimulants. He holds a master’s degree in biology.',
  },
  {
    name: 'Roman Sobol',
    role: 'Co-founder · Agronomy',
    portrait: 'roman-sobol.webp',
    bio: 'Roman has 25 years of experience as an agronomist and grew strawberries and flowers on his own farm. His businesses include Organic Synthesis, which produces microbial products for agriculture.',
  },
  {
    name: 'Natalia Shcherbyna',
    role: 'COO',
    portrait: 'natalia-shcherbyna.webp',
    bio: 'Natalia focuses on strategic development and international and institutional relations. She advises on working with regulators and meeting compliance requirements.',
  },
  {
    name: 'Kristina Demianiuk',
    role: 'Business Development',
    portrait: 'kristina-demianiuk.webp',
    bio: 'Kristina graduated from the State Agrarian and Engineering University in Podilia and has experience running and developing businesses.',
  },
];

const companyMilestones = [
  ['Set up in the Netherlands', 'Form the company and formalise intellectual property arrangements.'],
  ['Validate with partner labs', 'Check whether results can be repeated and assess product stability.'],
  ['Work with growers', 'Use the lab results to plan greenhouse and field trials.'],
  ['Prepare for market', 'Evaluate quality controls, contract manufacturing and licensing after validation.'],
];

export const company = shell({
  title: 'Company | LUMIBION Art Biotechnologies',
  description: 'Meet the LUMIBION team and learn about its plans for agricultural biotechnology research in the Netherlands.',
  root: '../',
  active: 'company',
  body: `
    <div class="wrap">
      <section class="company-feature" aria-labelledby="company-title">
        <figure class="editorial-frame company-hero-image" data-editorial-motion>${illustration({ image: editorialImages.company, alt: 'Illustrative aerial view of Dutch glasshouses along a canal', width: 1440, height: 810, high: true })}</figure>
        <div class="company-intro">
          <h1 id="company-title">About LUMIBION</h1>
          <p>We’re establishing LUMIBION Art Biotechnologies in the Netherlands to develop and test biological products for agriculture.</p>
          <p>We plan to start with Dutch research labs and growers before exploring other EU markets.</p>
          ${button('#company-team', 'Meet the team', 'link', 'arrowDown')}
        </div>
      </section>
      <section class="programme company-work" aria-labelledby="company-work-title">
        <figure class="company-work-image editorial-frame" data-editorial-motion>${illustration({ image: 'company-water-glass.webp', alt: 'Illustration of water in glass sampling vessels', width: 960, height: 960 })}</figure>
        <div>
          <h2 id="company-work-title">What we work on</h2>
          <ul class="company-work-list">
            ${companyTracks.map(([symbol, title, copy]) => `<li><span class="protocol-icon">${icon(symbol)}</span><div><h3>${title}</h3><p>${copy}</p></div></li>`).join('')}
          </ul>
        </div>
      </section>
      <section class="programme company-directory" id="company-team" aria-labelledby="company-team-title">
        <h2 id="company-team-title">Team</h2>
        <ul class="company-team" role="list">
          ${companyTeam.map(({ name, role, portrait, bio }) => `
          <li>
            <img class="company-portrait" src="../assets/team/${portrait}" alt="" width="560" height="700" loading="lazy" decoding="async">
            <div class="company-profile">
              <h3>${name}</h3>
              <p class="company-role">${role}</p>
              <p>${bio}</p>
            </div>
          </li>`).join('')}
        </ul>
      </section>
      <section class="programme company-milestones" id="company-plan" aria-labelledby="company-milestones-title">
        <h2 id="company-milestones-title">Development plan</h2>
        <ol>
          ${companyMilestones.map(([title, copy]) => `<li><h3>${title}</h3><p>${copy}</p></li>`).join('')}
        </ol>
      </section>
      <section class="research-band" aria-labelledby="company-contact-title">
        <h2 id="company-contact-title">Partner with LUMIBION</h2>
        ${button('../partnership/', 'Contact the team', 'outline', 'envelope')}
      </section>
    </div>`
});
