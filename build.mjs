import { readFile, writeFile, mkdir, copyFile, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { build as bundle } from 'esbuild';
import { createStyleString } from '@capsizecss/core';
import instrumentSans from '@capsizecss/metrics/instrumentSans';
import { generateFontFace, getMetricsForFamily, readMetrics } from 'fontaine';
import Typograf from 'typograf';
import { makeHome, research, tour, partnership } from './src/pages.mjs';

const out = new URL('./dist/', import.meta.url);
const asset = (name) => new URL('assets/' + name, out);
const publicFile = (name) => new URL('./public/' + name, import.meta.url);
const dependency = (name) => new URL('./node_modules/' + name, import.meta.url);
const typography = new Typograf({ locale: ['en-US'] });
const versionedSources = ['build.mjs', 'package-lock.json', 'src/site.css', 'src/landing.css', 'src/site.js', 'src/motion.js'];
const versionHash = createHash('sha256');
for (const contents of await Promise.all(versionedSources.map((name) => readFile(new URL(name, import.meta.url))))) {
  versionHash.update(contents);
}
const assetVersion = versionHash.digest('hex').slice(0, 12);
const fontRoot = '@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-';
const displayFontRoot = '@fontsource/instrument-serif/files/instrument-serif-latin-400-';

await rm(out, { recursive: true, force: true });
await mkdir(new URL('assets/', out), { recursive: true });
const normalFont = dependency(fontRoot + 'normal.woff2');
const [preferred, local] = await Promise.all([readMetrics(normalFont), getMetricsForFamily('Arial')]);
const typeCss = ['normal', 'italic'].map((style) => {
  const suffix = style === 'normal' ? '' : '-italic';
  return `@font-face{font-family:"Instrument Sans";src:url("./instrument-sans${suffix}.woff2") format("woff2");font-style:${style};font-weight:400 700;font-display:swap}`;
}).join('\n') + '\n' + generateFontFace(preferred, { name: 'Instrument Sans fallback', font: 'Arial', metrics: local });
const displayCss = ['normal', 'italic'].map((style) =>
  `@font-face{font-family:"Instrument Serif";src:url("./instrument-serif-${style}.woff2") format("woff2");font-style:${style};font-weight:400;font-display:swap}`
).join('\n');

const images = ['lumibion-emblem.webp', 'emblem-poster.webp', 'lumibion-gold-favicon.png', 'lumibion-gold-favicon.ico'];
const clips = ['wheat.mp4', 'wheat-small.mp4', 'roots.mp4', 'wheat.webp', 'wheat-small.webp', 'roots.webp'];
const botanicalImages = [
  'sunflower-specimen', 'field-photo', 'field-photo-sm',
  'nav-work', 'nav-research', 'nav-plan', 'nav-investors', 'nav-guide', 'nav-contact',
  'study-soil', 'study-seedling', 'study-wheat', 'study-microscope', 'study-column', 'study-clipboard',
  'measure-leaf', 'measure-soil', 'measure-plots', 'partner-vials', 'partner-grain', 'partner-papers',
  'microbial', 'reactor', 'soil-section',
  'seed', 'germination', 'seedling', 'vegetative', 'maturity',
  'maize', 'sunflower', 'soybeans', 'tomato',
];
const pages = { '': makeHome(), 'research/': research, 'tour/': tour, 'partnership/': partnership };

await mkdir(asset('botanical/'), { recursive: true });
await mkdir(asset('cinema/'), { recursive: true });
await Promise.all([
  ...images.map((name) => copyFile(publicFile('assets/' + name), asset(name))),
  ...clips.map((name) => copyFile(publicFile('assets/cinema/' + name), asset('cinema/' + name))),
  ...botanicalImages.map((name) => {
    const path = 'botanical/' + name + '.webp';
    return copyFile(publicFile('assets/' + path), asset(path));
  }),
  copyFile(normalFont, asset('instrument-sans.woff2')),
  copyFile(dependency(fontRoot + 'italic.woff2'), asset('instrument-sans-italic.woff2')),
  ...['normal', 'italic'].map((style) => copyFile(dependency(displayFontRoot + style + '.woff2'), asset('instrument-serif-' + style + '.woff2'))),
  copyFile(new URL('./src/landing.css', import.meta.url), asset('landing.css')),
  copyFile(dependency('@fontsource-variable/instrument-sans/LICENSE'), asset('instrument-sans-OFL.txt')),
  copyFile(dependency('@fontsource/instrument-serif/LICENSE'), asset('instrument-serif-OFL.txt')),
  copyFile(new URL('./src/site.css', import.meta.url), asset('site.css')),
  copyFile(new URL('./src/site.js', import.meta.url), asset('site.js')),
  copyFile(new URL('./src/motion.js', import.meta.url), asset('motion.js')),
  bundle({
    entryPoints: [fileURLToPath(new URL('./src/emblem.js', import.meta.url))],
    outfile: fileURLToPath(asset('emblem.js')),
    bundle: true,
    minify: true,
    format: 'esm',
    target: 'es2020',
  }),
  writeFile(asset('type.css'), typeCss + '\n' + displayCss + '\n' + createStyleString('wordmark-caption', { fontMetrics: instrumentSans, fontSize: 8, leading: 11 })),
  ...Object.entries(pages).map(async ([route, html]) => {
    const folder = new URL(route, out);
    await mkdir(folder, { recursive: true });
    await writeFile(new URL('index.html', folder), typography.execute(html.replaceAll('__ASSET_VERSION__', assetVersion)));
  })
]);
