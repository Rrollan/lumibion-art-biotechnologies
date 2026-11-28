import { landing, labArtwork } from './landing.mjs';
import { icon } from './icons.mjs';
import { enquiryControl, studyDisclosure } from './sl-controls.mjs';

const brand = (root) => `<a class="brand" href="${root}" aria-label="LUMIBION Art Biotechnologies, home"><img src="${root}assets/lumibion-helix.webp" width="75" height="160" alt=""><span>LUMIBION <small class="wordmark-caption">ART BIOTECHNOLOGIES</small></span></a>`;

const button = (url, label, variant = 'solid', symbol = 'arrowRight') => `<a class="button ${variant}" href="${url}">${label}${icon(symbol)}</a>`;
function shell({ title, description, root = './', active, body, home = false }) {
  const pageLink = (page, text) => `<a href="${root}${page}/"${active === page ? ' aria-current="page"' : ''}>${text}</a>`;
  const index = home ? '' : root;
  const canonical = 'https://lumibion.com/' + (active ? active + '/' : '');
  const navigation = [
    [home ? '#research' : root + 'research/', 'Research', 'microscope', active === 'research'],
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
  <meta property="og:image" content="https://lumibion.com/assets/${home ? 'field/wheat-seasons.webp' : 'illustrations/company-greenhouse.webp'}">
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
  return `<div class="study-grid">
    ${researchPanels.map(([symbol, topic, title, copy]) => `<article class="study-card"${symbol === 'compare' ? ' id="controlled-study"' : ''}>
      <p class="study-topic">${icon(symbol)}${topic}</p>
      <h3>${title}</h3>
      <p>${copy}</p>
      ${symbol === 'compare' ? `<div class="study-groups">${studyDisclosure('<dl><div><dt>Control group</dt><dd>Plants without the study material.</dd></div><div><dt>Experimental group</dt><dd>Plants with the study material.</dd></div></dl>')}</div>` : ''}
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
          <h1><i>Nostoc commune</i> and crop nutrition</h1>
          <p>Can this soil cyanobacterium change how cereal crops take up nutrients? The study is in development.</p>
          ${button('#programme', 'Read the study plan', 'link', 'arrowDown')}
        </div>
        ${labArtwork('../', 'high')}
      </section>
      <section class="programme" id="programme" aria-labelledby="programme-title">
        <h2 id="programme-title">Study plan</h2>
        ${studyPlan()}
      </section>
      <section class="literature programme" id="preliminary-trials" aria-labelledby="preliminary-title">
        <div><h2 id="preliminary-title">Preliminary trials</h2></div>
        <div>
          <p>Our first candidate is <i>Nostoc commune</i>, a soil-dwelling cyanobacterium. In our preliminary trials, wheat, rye, and oats showed the strongest response to our product. We also saw promising responses in amaranth, sunflowers, and other crops.</p>
        </div>
      </section>
      <section class="literature programme" aria-labelledby="literature-title">
        <div>
          <h2 id="literature-title">Published studies</h2>
        </div>
        <div>
          <p>Researchers have tested specific cyanobacterial strains on maize and wheat seedlings. LUMIBION’s candidate needs its own evaluation.</p>
          <ul>
            <li><a class="text-link" href="https://doi.org/10.1016/j.algal.2025.104131">Maize seedling and hydroponic research <span>· Algal Research, 2025</span></a></li>
            <li><a class="text-link" href="https://doi.org/10.3389/fpls.2025.1659217">Wheat seedling research <span>· Frontiers in Plant Science, 2025</span></a></li>
          </ul>
        </div>
      </section>
      <section class="research-band research-partner" aria-labelledby="research-partner-title">
        <h2 id="research-partner-title">Help design the study</h2>
        ${button('../partnership/?topic=0', 'Contact the research team', 'outline', 'envelope')}
      </section>
    </div>`
});

const chapters = [
  ['soil', 'sprout', 'Crop', 'Choose a crop', 'Wheat and barley are candidates. The choice depends on the site and planting season.'],
  ['research-in-focus', 'measure', 'Measurements', 'Agree on what to measure', 'Start with nutrient uptake and early growth. Use the controlled study to decide which measurements belong in the field.'],
  ['pilot', 'location', 'Site', 'Find a site for the trial', 'We’re exploring the Netherlands for a pilot. Growers can help assess how a trial would fit their plots and field calendar.'],
];

const tourImages = [
  '<figure class="guide-field"><img src="../assets/illustrations/diverse-plots.webp" alt="Illustrative view of trial plots with sunflowers and amaranth" width="1200" height="800" loading="lazy"></figure>',
  labArtwork('../'),
  '<figure class="guide-field"><img src="../assets/illustrations/company-greenhouse.webp" alt="Illustrative view of crop rows in a greenhouse" width="1400" height="933" loading="lazy"></figure>',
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
        <p>Decisions to make with growers before a pilot.</p>
      </section>
      <div class="story">
        <nav class="story-nav" aria-label="Field guide chapters">
          ${chapters.map(([id, symbol, name]) => `<a href="#${id}">${icon(symbol)}${name}</a>`).join('')}
        </nav>
        ${chapters.map(([id,,,title,text], i) => `<section class="story-chapter" id="${id}" aria-labelledby="${id}-title">
          <div class="story-copy">
            <h2 id="${id}-title">${title}</h2>
            <p>${text}</p>
            ${i === 2 ? button('../partnership/?topic=1','Discuss a pilot', 'solid', 'envelope') : ''}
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

const foundingTeam = [
  ['Valerii Artemii', 'CEO', 'Strategy, financing and partnerships'],
  ['Yurii Yakubovskyi', 'Chief Scientific Officer', 'Research in chemistry and microbiology'],
  ['Roman Sobol', 'Co-founder', 'Agricultural operations and field trials'],
  ['Natalia Shcherbyna', 'COO', 'Operations and compliance'],
];

const companyMilestones = [
  ['Set up in the Netherlands', 'Form the company and formalise intellectual property arrangements.'],
  ['Validate with partner labs', 'Check whether results can be repeated and assess product stability.'],
  ['Work with growers', 'Use the lab results to plan greenhouse and field trials.'],
  ['Prepare for market', 'Evaluate quality controls, contract manufacturing and licensing after validation.'],
];

export const company = shell({
  title: 'Company | LUMIBION Art Biotechnologies',
  description: 'Meet LUMIBION’s founding team and see its plans for agricultural biotechnology research in the Netherlands.',
  root: '../',
  active: 'company',
  body: `
    <div class="wrap">
      <section class="research-header editorial-header company-header section" aria-labelledby="company-title">
        <div>
          <h1 id="company-title">About LUMIBION</h1>
          <p>We’re establishing LUMIBION Art Biotechnologies in the Netherlands to develop and test biological products for agriculture. We plan to start with partner labs and growers in the Netherlands before exploring other EU markets.</p>
          ${button('#company-team', 'Meet the founders', 'link', 'arrowDown')}
        </div>
        <figure><img src="../assets/illustrations/company-greenhouse.webp" alt="Illustrative view of crop rows in a research greenhouse" width="1400" height="933" fetchpriority="high"></figure>
      </section>
      <section class="programme" aria-labelledby="company-work-title">
        <h2 id="company-work-title">What we work on</h2>
        <div class="study-grid company-tracks">
          ${companyTracks.map(([symbol, title, copy]) => `<article class="study-card"><span class="partner-icon">${icon(symbol)}</span><h3>${title}</h3><p>${copy}</p></article>`).join('')}
        </div>
      </section>
      <section class="programme" id="company-team" aria-labelledby="company-team-title">
        <h2 id="company-team-title">Founding team</h2>
        <ul class="company-team">
          ${foundingTeam.map(([name, role, focus]) => `<li><h3>${name}</h3><p class="company-role">${role}</p><p>${focus}</p></li>`).join('')}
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
