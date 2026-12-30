/**
 * Generates the static brand assets that can't be hand-authored:
 *   public/favicon-32.png      32×32   DC monogram, rounded corners,
 *   public/favicon-192.png     192×192 transparent outside the tile
 *   public/apple-touch-icon.png 180×180
 *   public/og.png              1200×630 dark editorial share card
 *
 * Usage: npm run og
 */
import puppeteer from 'puppeteer';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const pub = path.join(root, 'public');

const svg = await readFile(path.join(pub, 'favicon.svg'), 'utf8');

const browser = await puppeteer.launch({ args: ['--no-sandbox', '--font-render-hinting=none'] });

/* ---------- 1. Round PNG icons ---------- */

const iconPage = await browser.newPage();

for (const [file, size] of [
  ['favicon-32.png', 32],
  ['favicon-192.png', 192],
  ['apple-touch-icon.png', 180],
]) {
  await iconPage.setViewport({ width: size, height: size, deviceScaleFactor: 1 });
  await iconPage.setContent(
    `<!doctype html><html><head><style>
       html,body{margin:0;padding:0;width:${size}px;height:${size}px;overflow:hidden;background:transparent}
       svg{display:block;width:${size}px;height:${size}px}
     </style></head><body>${svg}</body></html>`,
    { waitUntil: 'load' }
  );
  await iconPage.screenshot({
    path: path.join(pub, file),
    omitBackground: true,
    clip: { x: 0, y: 0, width: size, height: size },
  });
  console.log(`✓ ${file} (${size}×${size})`);
}

await iconPage.close();

/* ---------- 2. Open Graph card ---------- */

const ogPage = await browser.newPage();
await ogPage.setViewport({ width: 1200, height: 630, deviceScaleFactor: 2 });

/* Inline the self-hosted brand faces as data URLs: the card renders
   identically whether or not the network is up. Run after
   scripts/decode-assets.mjs (npm run build does) so public/fonts
   contains the woff2 files. After regenerating og.png/favicons,
   re-encode them into assets-b64/ (see scripts/decode-assets.mjs). */
const b64 = async (file) => (await readFile(path.join(pub, 'fonts', file))).toString('base64');
const ogHtml = (await readFile(path.join(here, 'og.html'), 'utf8'))
  .replace('__FRAUNCES_ITALIC__', await b64('fraunces-italic.woff2'))
  .replace('__FRAUNCES__', await b64('fraunces.woff2'))
  .replace('__PLEX_MONO__', await b64('plex-mono-500.woff2'));

if (/__(FRAUNCES|PLEX)_/.test(ogHtml)) {
  throw new Error('og.html: an asset placeholder was left unsubstituted');
}

await ogPage.setContent(ogHtml, { waitUntil: 'networkidle0' });
await ogPage.evaluate(() => document.fonts.ready);
await new Promise((r) => setTimeout(r, 800));
await ogPage.screenshot({ path: path.join(pub, 'og.png'), clip: { x: 0, y: 0, width: 1200, height: 630 } });
console.log('✓ og.png (1200×630 @2x)');

await ogPage.close();
await browser.close();
