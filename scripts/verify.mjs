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
  // Prerendered case-study routes (vercel.json rewrites do this in prod).
  if (/^\/work\/[a-z-]+\/?$/.test(url)) {
    file = path.join(dist, url.replace(/\/$/, ''), 'index.html');
  }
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
  if (m.type() === 'error' && !/fonts\.g|ERR_TUNNEL|Failed to load resource|_vercel\/insights/.test(m.text())) consoleErrors.push(m.text());
});
page.on('pageerror', (e) => consoleErrors.push(`pageerror: ${e.message}`));
page.on('requestfailed', (r) => { if (!/fonts\.g|_vercel\/insights/.test(r.url())) failed.push(r.url()); });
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
  proof: [...document.querySelectorAll('.proof b')].map((e) => e.textContent),
  artefacts: document.querySelectorAll('.artefact').length,
  writeRows: document.querySelectorAll('.write-row').length,
  themeBtn: !!document.querySelector('.theme-btn'),
  bodyBg: getComputedStyle(document.body).backgroundColor,
  chrome: document.querySelector('meta[name="theme-color"]')?.getAttribute('content'),
  colorScheme: document.querySelector('meta[name="color-scheme"]')?.getAttribute('content'),
  googleFonts: [...document.querySelectorAll('link[href]')].some((e) => /fonts\.g/.test(e.href)),
  liveLine: document.querySelector('.live-line')?.textContent.replace(/\s+/g, ' ').trim(),
  caseLinks: [...document.querySelectorAll('.work-links a')].map((e) => e.getAttribute('href')),
  mailto: document.querySelector('.contact-email a')?.getAttribute('href'),
  canonical: document.querySelector('link[rel="canonical"]')?.href,
  workIndents: [...document.querySelectorAll('.work-row')].map((e) => getComputedStyle(e).paddingLeft),
}));
check(consoleErrors.length === 0, `console/page errors: ${consoleErrors.join(' | ') || 'none'}`);
check(failed.length === 0, `failed requests: ${failed.join(' | ') || 'none'}`);
check(a.csp.length === 0, `CSP violations: ${a.csp.join(' | ') || 'none'}`);
check(a.title.includes('Application & Cloud Security Engineer'), `title: ${a.title}`);
check(a.h1 === 1 && a.h1Text.includes('Deepanshu'), `h1: ${a.h1Text}`);
check(a.workRows === 4 && a.workNums.join() === '01,02,03,04', `work index: ${a.workNums.join(',')}`);
check(a.certRows === 5, `certs shown by default: ${a.certRows} (expected 5)`);
check(a.socials.length === 4 && a.socials.every(Boolean), `icon socials with aria-labels: ${a.socials.join(', ')}`);
check(a.nav.join() === 'Work,Experience,Skills,Certifications,Writing,Contact', `nav: ${a.nav.join(',')}`);
check(a.dates[0] === 'Nov 2025 — Present' && a.dates[2] === 'Sep 2022 — Jun 2025', `dates: ${a.dates.join(' | ')}`);
check(a.imgsNoAlt === 0, `imgs missing alt: ${a.imgsNoAlt}`);
check(a.overflow <= 0, `horizontal overflow: ${a.overflow}px`);
check(a.jsonld === 'Application & Cloud Security Engineer', `JSON-LD jobTitle: ${a.jsonld}`);
check(a.githubLink, 'More on GitHub link present');
check(a.proof.join('|') === 'Liquid Web · Zoho|Top 5%|18/18|CAPen · CCSP-AWS', `proof strip: ${a.proof.join(' | ')}`);
check(a.artefacts === 4, `project artefacts: ${a.artefacts} (expected 4)`);
check(a.writeRows === 4, `writing entries: ${a.writeRows} (expected 4)`);
check(!a.themeBtn && a.bodyBg === 'rgb(16, 16, 20)' && a.chrome === '#101014' && a.colorScheme === 'dark',
  `dark only: toggle=${a.themeBtn}, body=${a.bodyBg}, chrome=${a.chrome}, scheme=${a.colorScheme}`);
check(!a.googleFonts, 'no Google Fonts requests (self-hosted)');
check(/Bengaluru — \d{2}:\d{2} IST · Open to security roles/.test(a.liveLine || ''), `live line: ${a.liveLine}`);
check(a.caseLinks.includes('/work/authdiff') && a.caseLinks.includes('/work/iam-pathfinder'),
  `case-study links: ${a.caseLinks.join(', ')}`);
check((a.mailto || '').includes('subject='), `mailto prefilled subject: ${a.mailto}`);
check(a.canonical === 'https://su6osec.vercel.app/', `canonical: ${a.canonical}`);
check(a.workIndents.join() === '0px,180px,60px,180px',
  `desktop work stagger preserved: ${a.workIndents.join(', ')}`);

// Certifications toggle → all 11
await page.click('.cert-toggle');
await new Promise((r) => setTimeout(r, 300));
const certAll = await page.evaluate(() => document.querySelectorAll('.cert-row').length);
check(certAll === 11, `certs after toggle: ${certAll} (expected 11)`);

// Command palette: ⌘K opens, type filters, arrows + Enter navigate, Esc closes
await page.keyboard.down('Meta');
await page.keyboard.press('k');
await page.keyboard.up('Meta');
await new Promise((r) => setTimeout(r, 400));
const palOpen = await page.evaluate(() => ({
  dialog: !!document.querySelector('[role="dialog"]'),
  focused: document.activeElement?.classList.contains('palette-input'),
  options: document.querySelectorAll('.palette-item').length,
}));
check(palOpen.dialog && palOpen.focused && palOpen.options >= 10,
  `palette opens focused with ${palOpen.options} actions`);
await page.keyboard.type('authdiff');
await new Promise((r) => setTimeout(r, 250));
const palFiltered = await page.evaluate(() =>
  [...document.querySelectorAll('.palette-item')].map((e) => e.textContent.replace(/\s+/g, ' ').trim()));
check(palFiltered.length === 1 && palFiltered[0].includes('Case study — authdiff'),
  `palette filter: ${palFiltered.join(' | ')}`);
await page.keyboard.press('Escape');
await new Promise((r) => setTimeout(r, 250));
const palClosed = await page.evaluate(() => !document.querySelector('[role="dialog"]'));
check(palClosed, 'palette closes on Esc');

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

// Dark only on mobile, whatever the OS or a stored light preference says;
// footer stays one row (copyright left, Back to top right) at 360px.
{
  const ctx = await browser.createBrowserContext();
  const mp = await ctx.newPage();
  await mp.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
  await mp.setViewport({ width: 360, height: 740, isMobile: true, hasTouch: true });
  await mp.evaluateOnNewDocument(() => { try { localStorage.setItem('theme', 'light'); } catch {} });
  await mp.goto(BASE, { waitUntil: 'networkidle0', timeout: 45000 });
  const probe = await mp.evaluate(() => {
    const foot = document.querySelector('.foot');
    const kids = [...foot.children].map((e) => e.getBoundingClientRect());
    return {
      bodyBg: getComputedStyle(document.body).backgroundColor,
      htmlBg: getComputedStyle(document.documentElement).backgroundColor,
      chrome: document.querySelector('meta[name="theme-color"]')?.getAttribute('content'),
      stored: localStorage.getItem('theme'),
      themeBtn: !!document.querySelector('.theme-btn'),
      footSameRow: Math.abs(kids[0].top - kids[1].top) < 4 && kids[1].left > kids[0].right,
      footGap: Math.round(kids[1].left - kids[0].right),
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      // Single vertical line: every number, title and preview card shares
      // one left edge and the cards share one full-content width.
      workLefts: ['.work-num', '.work-title', '.work-desc', '.artefact'].map((sel) =>
        [...document.querySelectorAll(sel)].map((e) => Math.round(e.getBoundingClientRect().left))),
      artefactWidths: [...document.querySelectorAll('.artefact')]
        .map((e) => Math.round(e.getBoundingClientRect().width)),
      workIndents: [...document.querySelectorAll('.work-row')]
        .map((e) => getComputedStyle(e).paddingLeft),
    };
  });
  check(probe.bodyBg === 'rgb(16, 16, 20)' && probe.htmlBg === 'rgb(16, 16, 20)' && probe.chrome === '#101014',
    `mobile dark-only on light OS: body=${probe.bodyBg}, html=${probe.htmlBg}, chrome=${probe.chrome}`);
  check(probe.stored === null && !probe.themeBtn,
    `stored light pref cleared, no toggle: stored=${probe.stored}, toggle=${probe.themeBtn}`);
  check(probe.footSameRow && probe.footGap >= 16,
    `mobile footer one row at 360px: sameRow=${probe.footSameRow}, gap=${probe.footGap}px`);
  check(probe.overflow <= 0, `mobile 360 overflow: ${probe.overflow}px`);
  check(probe.workIndents.every((v) => v === '0px')
    && probe.workLefts.every((lefts) => lefts.length === 4 && lefts.every((x) => x === 20))
    && probe.artefactWidths.every((w) => w === 320),
    `mobile work single left edge: indents=${probe.workIndents.join(',')}, `
    + `lefts=${JSON.stringify(probe.workLefts)}, card widths=${probe.artefactWidths.join(',')}`);
  await mp.tap('.palette-btn');
  await new Promise((r) => setTimeout(r, 400));
  const palMobile = await mp.evaluate(() => !!document.querySelector('[role="dialog"]'));
  check(palMobile, 'palette opens from mobile nav tap target');
  await ctx.close();
}

// Case-study routes: direct load renders, route meta is specific
for (const [slug, needle] of [['authdiff', 'authdiff'], ['iam-pathfinder', 'iam-pathfinder']]) {
  const cp = await browser.newPage();
  await cp.setViewport({ width: 1280, height: 900 });
  const resp = await cp.goto(`${BASE}/work/${slug}`, { waitUntil: 'networkidle0', timeout: 45000 });
  const info = await cp.evaluate(() => ({
    title: document.title,
    h1: document.querySelector('h1')?.textContent.trim(),
    canonical: document.querySelector('link[rel="canonical"]')?.href,
    desc: document.querySelector('meta[name="description"]')?.getAttribute('content')?.length,
    sections: document.querySelectorAll('.case-section').length,
  }));
  check(resp.status() === 200 && info.h1?.includes(needle) && info.sections === 5,
    `/work/${slug} direct load: status=${resp.status()}, h1=${info.h1}, sections=${info.sections}`);
  check(info.canonical === `https://su6osec.vercel.app/work/${slug}` && info.desc > 80 && info.title.includes(needle),
    `/work/${slug} SEO meta: canonical=${info.canonical}, descLen=${info.desc}`);
  await cp.close();
}

// Sitemap lists home + both case studies
{
  const sm = await (await fetch(`${BASE}/sitemap.xml`)).text();
  check(sm.includes('<loc>https://su6osec.vercel.app/</loc>')
    && sm.includes('/work/authdiff</loc>') && sm.includes('/work/iam-pathfinder</loc>'),
    'sitemap.xml lists home + case studies');
}

await browser.close();
server.close();
for (const m of ok) console.log(`  ✓ ${m}`);
for (const m of fail) console.log(`  ✗ ${m}`);
console.log(fail.length ? `\n${fail.length} check(s) FAILED` : '\nAll checks passed.');
process.exit(fail.length ? 1 : 0);
