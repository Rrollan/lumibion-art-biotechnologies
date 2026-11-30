import { readFile, writeFile, mkdir, copyFile, rm } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createStyleString } from '@capsizecss/core';
import instrumentSans from '@capsizecss/metrics/instrumentSans';
import { generateFontFace, getMetricsForFamily, readMetrics } from 'fontaine';
import Typograf from 'typograf';
import { makeHome, research, tour, partnership, company, companyTeam } from './src/pages.mjs';
import { pictogramNames } from './src/icons.mjs';

const out = new URL('./dist/', import.meta.url);
const asset = (name) => new URL('assets/' + name, out);
const publicFile = (name) => new URL('./public/' + name, import.meta.url);
const dependency = (name) => new URL('./node_modules/' + name, import.meta.url);
const typography = new Typograf({ locale: ['en-US'] });
typography.addSafeTag(/\bR&amp;D\b/g);
const versionedSources = ['build.mjs', 'package-lock.json', 'src/icons.mjs', 'src/site.css', 'src/landing.css', 'src/editorial.css', 'src/site.js', 'src/motion.js'];
const versionHash = createHash('sha256');
for (const contents of await Promise.all(versionedSources.map((name) => readFile(new URL(name, import.meta.url))))) {
  versionHash.update(contents);
}
const assetVersion = versionHash.digest('hex').slice(0, 12);
const fontRoot = '@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-';
const displayFont = dependency('@fontsource/barlow-condensed/files/barlow-condensed-latin-800-normal.woff2');

await rm(out, { recursive: true, force: true });
await mkdir(new URL('assets/', out), { recursive: true });
const normalFont = dependency(fontRoot + 'normal.woff2');
const [preferred, local] = await Promise.all([readMetrics(normalFont), getMetricsForFamily('Arial')]);
const typeCss = ['normal', 'italic'].map((style) => {
  const suffix = style === 'normal' ? '' : '-italic';
  return `@font-face{font-family:"Instrument Sans";src:url("./instrument-sans${suffix}.woff2") format("woff2");font-style:${style};font-weight:400 700;font-display:swap}`;
}).join('\n') + '\n' + generateFontFace(preferred, { name: 'Instrument Sans fallback', font: 'Arial', metrics: local });
const displayCss = '@font-face{font-family:"Barlow Condensed";src:url("./barlow-condensed.woff2") format("woff2");font-style:normal;font-weight:800;font-display:swap}';

const images = ['lumibion-emblem.webp', 'lumibion-helix.webp', 'lumibion-helix-favicon.png', 'lumibion-helix-favicon.ico'];
const illustrationFiles = [
  'wheat-ear.webp', 'wheat-ear-small.webp', 'kernels.webp', 'cereal-field.webp', 'lab-bench.webp', 'wheat-seedlings.webp',
  'research-icon-lab.webp', 'research-icon-trial.webp', 'research-icon-field.webp', 'research-lab.webp', 'research-study.webp',
  'research-plots.webp', 'research-cta.webp', 'research-sunflower.webp', 'diverse-plots.webp', 'company-greenhouse.webp', 'contact-lab.webp', 'investor-trial-plots.webp',
  'research-bench.webp', 'research-trial-leaves.webp', 'research-nostoc.webp', 'guide-seeds.webp', 'guide-measurement.webp',
  'guide-trial-site.webp', 'company-dutch-glass.webp', 'company-water-glass.webp', 'investor-soil-samples.webp',
];
const fieldFiles = [
  'open-field-tractor-hd.webp', 'open-field-sunset-hd.webp', 'open-field-sunset-hd.mp4', 'open-field-sunset-hd-small.mp4',
  'aerial-wheat.webp', 'aerial-wheat.mp4', 'aerial-wheat-small.mp4', 'wheat-seasons.webp', 'wheat-seasons-hd.mp4',
  'wheat-seasons-hd-small.mp4', 'wheat-closeup-hd.mp4', 'wheat-closeup-hd-small.mp4', 'research-plots.mp4',
  'research-plots-small.mp4', 'greenhouse.webp', 'greenhouse.mp4', 'greenhouse-small.mp4',
  'pilot-greenhouse.webp', 'pilot-greenhouse.mp4', 'pilot-greenhouse-small.mp4',
];
const pages = { '': makeHome(), 'research/': research, 'tour/': tour, 'partnership/': partnership, 'company/': company };
const iconCss = pictogramNames.map((name) => `.site-pictogram[data-icon="${name}"]{mask-image:url("./icons/${name}.webp")}`).join('\n');

await mkdir(asset('botanical/'), { recursive: true });
await mkdir(asset('illustrations/'), { recursive: true });
await mkdir(asset('field/'), { recursive: true });
await mkdir(asset('icons/'), { recursive: true });
await mkdir(asset('team/'), { recursive: true });
const slVariants = ['disclosure', 'send'];
const slAssets = ['buttons.js', 'buttons.css', 'instrument-sans-variable.woff2', 'LICENSE', 'OFL.txt'];
await Promise.all(slVariants.map((variant) => mkdir(asset(`sl-ui/${variant}/`), { recursive: true })));
await Promise.all([
  ...slVariants.flatMap((variant) => slAssets.map((name) => {
    const file = `sl-ui/${variant}/${name}`;
    return copyFile(new URL(`./vendor/${file}`, import.meta.url), asset(file));
  })),
  ...images.map((name) => copyFile(publicFile('assets/' + name), asset(name))),
  ...companyTeam.map(({ portrait }) => copyFile(publicFile(`assets/team/${portrait}`), asset(`team/${portrait}`))),
  ...pictogramNames.map((name) => copyFile(publicFile(`assets/icons/${name}.webp`), asset(`icons/${name}.webp`))),
  writeFile(asset('icons.css'), iconCss + '\n'),
  ...illustrationFiles.map((name) => copyFile(publicFile('assets/illustrations/' + name), asset('illustrations/' + name))),
  ...fieldFiles.map((name) => copyFile(publicFile('assets/field/' + name), asset('field/' + name))),
  copyFile(publicFile('assets/botanical/microbial.webp'), asset('botanical/microbial.webp')),
  copyFile(normalFont, asset('instrument-sans.woff2')),
  copyFile(dependency(fontRoot + 'italic.woff2'), asset('instrument-sans-italic.woff2')),
  copyFile(displayFont, asset('barlow-condensed.woff2')),
  copyFile(new URL('./src/landing.css', import.meta.url), asset('landing.css')),
  copyFile(new URL('./src/editorial.css', import.meta.url), asset('editorial.css')),
  copyFile(dependency('@fontsource-variable/instrument-sans/LICENSE'), asset('instrument-sans-OFL.txt')),
  copyFile(dependency('@fontsource/barlow-condensed/LICENSE'), asset('barlow-condensed-OFL.txt')),
  copyFile(new URL('./src/site.css', import.meta.url), asset('site.css')),
  copyFile(new URL('./src/site.js', import.meta.url), asset('site.js')),
  copyFile(new URL('./src/motion.js', import.meta.url), asset('motion.js')),
  writeFile(asset('type.css'), typeCss + '\n' + displayCss + '\n' + createStyleString('wordmark-caption', { fontMetrics: instrumentSans, fontSize: 8, leading: 11 })),
  ...Object.entries(pages).map(async ([route, html]) => {
    const folder = new URL(route, out);
    await mkdir(folder, { recursive: true });
    await writeFile(new URL('index.html', folder), typography.execute(html.replaceAll('__ASSET_VERSION__', assetVersion)));
  })
]);
