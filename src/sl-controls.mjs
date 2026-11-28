import { readFileSync } from 'node:fs';

function exportedControl(variant) {
  const html = readFileSync(new URL(`../vendor/sl-ui/${variant}/index.html`, import.meta.url), 'utf8');
  return html.split('<body>')[1].split('</body>')[0].trim();
}

export function studyDisclosure(groups) {
  return `<div class="journey-comparison">
    <details data-disclosure-fallback><summary>Show study groups</summary>${groups}</details>
    <div data-sl-disclosure hidden>${exportedControl('disclosure')
      .replace('aria-label="Details disclosure"', 'aria-label="Study groups"')
      .replace('<p>Updated today · 3 collaborators · local example</p>', groups)}</div>
  </div>`;
}

export function enquiryControl() {
  return `<div data-sl-send hidden>${exportedControl('send')}</div>`;
}
