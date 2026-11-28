export const pictogramNames = [
  'microscope', 'field', 'investment', 'guide', 'envelope', 'company',
  'sprout', 'compare', 'sample', 'measure', 'location', 'environment',
];

const controls = {
  menu: '<path d="M4 8h16M4 16h16"/>',
  send: '<path d="m3 10 18-6-6 17-3.1-7.6L3 10Zm8.9 3.4L21 4"/>',
  arrowRight: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  arrowDown: '<path d="M12 4v15m-6-6 6 6 6-6"/>',
};

export function icon(name) {
  if (pictogramNames.includes(name)) {
    return `<span class="site-icon site-pictogram" data-icon="${name}" aria-hidden="true"></span>`;
  }
  if (!Object.hasOwn(controls, name)) throw new Error(`Unknown site icon: ${name}`);
  return `<svg class="site-icon" data-icon="${name}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${controls[name]}</svg>`;
}
