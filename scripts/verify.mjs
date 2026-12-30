/**
 * Local verification pass for the human-editorial design.
 * Serves dist/ with vercel.json's security headers so the CSP is exercised.
 * Usage: npm run build && npm run verify
 * Note: Google Fonts may be unreachable in sandboxed CI; font requests to
 * fonts.googleapis.com / fonts.gstatic.com are not counted as failures.
 */
import http from 'node:http';
import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const PORT = Number(process.env.PORT || 4179);
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml',
  '.pdf': 'application/pdf', '.woff2': 'font/woff2', '.webp': 'image/webp',
};
const vercel = JSON.parse(await readFile(path.join(root, 'vercel.json'), 'utf8'));
const globalHeaders = vercel.headers.find((h) => h.source === '/(.*)').headers;
const server = http.createServer(async (req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  let file = path.join(dist, url === '/' ? 'index.html' : url);
  try {
    if (!file.startsWith(dist)) throw new Error('outside dist');
    await access(file);
  } catch { file = path.join(dist, 'index.html'); }
  try {
    const body = await readFile(file);
    for (const h of globalHeaders) res.setHeader(h.key, h.value);
    res.setHeader('Content-Type', MIME[path.extname(file)] || 'application/octet-stream');
    res.end(body);
  } catch (e) { res.statusCode = 500; res.end(String(e)); }
});
await new Promise((r) => server.listen(PORT, r));
const BASE = `http://localhost:${PORT}`;

const fail = []; const ok = [];
const check = (cond, msg) => (cond ? ok : fail).push(msg);
const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1000 });
const consoleErrors = []; const failed = [];
page.on('console', (m) => {
  if (m.type() === 'error' && !/fonts\.g|ERR_TUNNEL|Failed to load resource/.test(m.text())) consoleErrors.push(m.text());
});
page.on('pageerror', (e) => consoleErrors.push(`pageerror: ${e.message}`));
page.on('requestfailed', (r) => { if (!/fonts\.g/.test(r.url())) failed.push(r.url()); });
await page.evaluateOnNewDocument(() => {
  document.addEventListener('securitypolicyviolation', (e) => {
    window.__csp = [...(window.__csp || []), `${e.violatedDirective} → ${e.blockedURI}`];
  });
});
await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 45000 });
await page.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 600) {
    window.scrollTo({ top: y, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 90));
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
});
await new Promise((r) => setTimeout(r, 800));

const a = await page.evaluate(() => ({
  title: document.title,
  h1: document.querySelectorAll('h1').length,
  h1Text: document.querySelector('h1')?.textContent.replace(/\s+/g, ' ').trim(),
  workRows: document.querySelectorAll('.work-row').length,
  workNums: [...document.querySelectorAll('.work-num')].map((e) => e.textContent),
  certRows: document.querySelectorAll('.cert-row').length,
  socials: [...document.querySelectorAll('.socials a')].map((e) => e.getAttribute('aria-label')),
  nav: [...document.querySelectorAll('.links a')].map((e) => e.textContent),
  dates: [...document.querySelectorAll('.exp-date')].map((e) => e.textContent),
  imgsNoAlt: [...document.images].filter((i) => !i.hasAttribute('alt')).length,
  overflow: document.documentElement.scrollWidth - window.innerWidth,
  jsonld: (() => { try { return JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)['@graph'][0].jobTitle; } catch { return null; } })(),
  csp: window.__csp || [],
  githubLink: [...document.querySelectorAll('a')].some((e) => e.textContent.includes('More on GitHub — github.com/su6osec')),
}));
check(consoleErrors.length === 0, `console/page errors: ${consoleErrors.join(' | ') || 'none'}`);
check(failed.length === 0, `failed requests: ${failed.join(' | ') || 'none'}`);
check(a.csp.length === 0, `CSP violations: ${a.csp.join(' | ') || 'none'}`);
check(a.title.includes('Application & Cloud Security Engineer'), `title: ${a.title}`);
check(a.h1 === 1 && a.h1Text.includes('Deepanshu'), `h1: ${a.h1Text}`);
check(a.workRows === 4 && a.workNums.join() === '01,02,03,04', `work index: ${a.workNums.join(',')}`);
check(a.certRows === 5, `certs shown by default: ${a.certRows} (expected 5)`);
check(a.socials.length === 4 && a.socials.every(Boolean), `icon socials with aria-labels: ${a.socials.join(', ')}`);
check(a.nav.join() === 'Work,Experience,Skills,Certifications,Contact', `nav: ${a.nav.join(',')}`);
check(a.dates[0] === 'Nov 2025 — Present' && a.dates[2] === 'Sep 2022 — Jun 2025', `dates: ${a.dates.join(' | ')}`);
check(a.imgsNoAlt === 0, `imgs missing alt: ${a.imgsNoAlt}`);
check(a.overflow <= 0, `horizontal overflow: ${a.overflow}px`);
check(a.jsonld === 'Application & Cloud Security Engineer', `JSON-LD jobTitle: ${a.jsonld}`);
check(a.githubLink, 'More on GitHub link present');

// Certifications toggle → all 11
await page.click('.cert-toggle');
await new Promise((r) => setTimeout(r, 300));
const certAll = await page.evaluate(() => document.querySelectorAll('.cert-row').length);
check(certAll === 11, `certs after toggle: ${certAll} (expected 11)`);

// Theme toggle
const before = await page.evaluate(() => document.documentElement.dataset.theme);
await page.click('.theme-btn');
const after = await page.evaluate(() => document.documentElement.dataset.theme);
check(before !== after, `theme toggles ${before} → ${after}`);

// Mobile: two-line menu opens, no overflow
await page.setViewport({ width: 390, height: 844 });
await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 45000 });
const mob = await page.evaluate(() => ({
  overflow: document.documentElement.scrollWidth - window.innerWidth,
  menuLabel: document.querySelector('.menu-btn')?.getAttribute('aria-label'),
  lines: document.querySelectorAll('.menu-line').length,
}));
await page.click('.menu-btn');
await new Promise((r) => setTimeout(r, 400));
const menuOpen = await page.evaluate(() => ({
  expanded: document.querySelector('.menu-btn').getAttribute('aria-expanded'),
  visible: !document.getElementById('mobile-menu').hidden,
}));
check(mob.overflow <= 0, `mobile overflow: ${mob.overflow}px`);
check(mob.menuLabel === 'Menu' && mob.lines === 2, `mobile menu: aria-label=${mob.menuLabel}, lines=${mob.lines}`);
check(menuOpen.expanded === 'true' && menuOpen.visible, 'mobile menu opens with aria-expanded=true');

// Mobile light mode on a dark-mode phone (the reported bug): fresh visit
// follows the OS, toggling to light must fully apply — paper background,
// ink text, light browser chrome (theme-color) — and persist on reload.
{
  const ctx = await browser.createBrowserContext();
  const mp = await ctx.newPage();
  await mp.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
  await mp.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await mp.goto(BASE, { waitUntil: 'networkidle0', timeout: 45000 });
  const probeTheme = () => mp.evaluate(() => ({
    theme: document.documentElement.dataset.theme,
    bodyBg: getComputedStyle(document.body).backgroundColor,
    htmlBg: getComputedStyle(document.documentElement).backgroundColor,
    chrome: document.getElementById('theme-color')?.getAttribute('content'),
    stored: localStorage.getItem('theme'),
  }));
  const fresh = await probeTheme();
  check(fresh.theme === 'dark' && fresh.chrome === '#101014',
    `mobile OS-dark fresh visit: theme=${fresh.theme}, chrome=${fresh.chrome}`);
  await mp.tap('.theme-btn');
  await new Promise((r) => setTimeout(r, 700));
  const light = await probeTheme();
  check(light.theme === 'light' && light.bodyBg === 'rgb(246, 241, 233)' && light.htmlBg === 'rgb(246, 241, 233)',
    `mobile light mode applies: theme=${light.theme}, body=${light.bodyBg}, html=${light.htmlBg}`);
  check(light.chrome === '#F6F1E9' && light.stored === 'light',
    `mobile light chrome + persistence: chrome=${light.chrome}, stored=${light.stored}`);
  await mp.reload({ waitUntil: 'networkidle0', timeout: 45000 });
  await new Promise((r) => setTimeout(r, 400));
  const reloaded = await probeTheme();
  check(reloaded.theme === 'light' && reloaded.chrome === '#F6F1E9',
    `mobile light survives reload on dark OS: theme=${reloaded.theme}, chrome=${reloaded.chrome}`);
  await mp.tap('.theme-btn');
  await new Promise((r) => setTimeout(r, 700));
  const back = await probeTheme();
  check(back.theme === 'dark' && back.chrome === '#101014',
    `mobile toggles back to dark: theme=${back.theme}, chrome=${back.chrome}`);
  await ctx.close();
}

await browser.close();
server.close();
for (const m of ok) console.log(`  ✓ ${m}`);
for (const m of fail) console.log(`  ✗ ${m}`);
console.log(fail.length ? `\n${fail.length} check(s) FAILED` : '\nAll checks passed.');
process.exit(fail.length ? 1 : 0);
