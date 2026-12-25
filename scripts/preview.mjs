// Standalone single-file preview generator.
// Inlines built CSS/JS/images AND prerenders the React tree into #root,
// so the file renders fully styled even where inline module scripts are
// blocked (e.g. sandboxed preview panels). Normal build/Vercel untouched.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const out = join(root, '..', 'portfolio-preview.html');

let html = readFileSync(join(dist, 'index.html'), 'utf8');
const assets = readdirSync(join(dist, 'assets'));
const cssFile = assets.find((f) => f.endsWith('.css'));
const jsFile = assets.find((f) => f.startsWith('index-') && f.endsWith('.js'));
const css = readFileSync(join(dist, 'assets', cssFile), 'utf8');
let js = readFileSync(join(dist, 'assets', jsFile), 'utf8');
const theme = readFileSync(join(dist, 'theme.js'), 'utf8');

// Embed public images referenced by the bundle as data URIs.
for (const [name, mime] of [['developer-3d.webp', 'image/webp'], ['profile-head.jpg', 'image/jpeg'], ['profile.jpg', 'image/jpeg']]) {
  try {
    const b64 = readFileSync(join(dist, name)).toString('base64');
    js = js.split(`/${name}`).join(`data:${mime};base64,${b64}`);
    js = js.split(name).join(`data:${mime};base64,${b64}`);
  } catch {}
}
js = js.replaceAll('</script', '<\\/script');

// Strip external asset tags; we inline everything ourselves.
html = html
  .replace(/<link[^>]+rel="stylesheet"[^>]*>/g, '')
  .replace(/<script[^>]+src="\/theme\.js"[^>]*><\/script>/, '')
  .replace(/<script[^>]+src="\/assets\/[^"]+"[^>]*><\/script>/g, '')
  .replace(/<link[^>]+rel="modulepreload"[^>]*>/g, '')
  .replace(/<noscript>[\s\S]*?<\/noscript>/, '')
  .replace(/<link[^>]+(?:site\.webmanifest|favicon)[^>]*>/g, '');

// CSS early in <head> (before any script), theme init after it.
html = html.replace('</head>', () => `<style>${css}</style>\n<script>${theme}</script>\n</head>`);

// Classic (non-module) bundle at end of body: runs after #root exists and
// is not blocked the way inline type=module can be in preview panels.
const chunkFile = assets.find((f) => f.endsWith('.js') && f !== jsFile);
let importmap = '';
if (chunkFile) {
  const chunk = readFileSync(join(dist, 'assets', chunkFile)).toString('base64');
  importmap = `<script type="importmap">${JSON.stringify({imports:{[`./${chunkFile}`]:`data:text/javascript;base64,${chunk}`}})}</script>\n`;
}
html = html.replace('</body>', () => `${importmap}<script type="module">${js}</script>\n</body>`);

writeFileSync(out, html);

// Prerender: load the standalone file, capture rendered #root, bake it in.
const browser = await puppeteer.launch({ args: ['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 900 });
await page.goto(`file://${out}`, { waitUntil: 'networkidle0', timeout: 30000 }).catch(() => {});
await new Promise((r) => setTimeout(r, 3500));
const rendered = await page.evaluate(() => {
  document.querySelectorAll('.preloader,.cursor').forEach((e) => e.remove());
  document.querySelectorAll('.reveal').forEach((e) => e.classList.add('in'));
  return document.getElementById('root').innerHTML;
});
await browser.close();
if (!rendered || rendered.length < 5000) throw new Error('Prerender failed: empty root');

html = html.replace('<div id="root"></div>', () => `<div id="root">${rendered}</div>`);
writeFileSync(out, html);
console.log(`Preview written: ${out} (${html.length} bytes, prerendered ${rendered.length} bytes)`);
