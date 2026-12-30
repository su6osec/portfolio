/**
 * Prerenders static HTML shells for the case-study routes so crawlers,
 * link unfurlers and direct loads/refreshes get route-specific title,
 * meta description, canonical and OG/Twitter tags — plus a rich
 * <noscript> summary — without a server or a routing library.
 *
 * dist/work/<slug>/index.html is a copy of dist/index.html (same hashed
 * assets, so the SPA boots and renders the case study) with the head
 * metadata swapped. vercel.json rewrites /work/<slug> to it.
 * Runs via postbuild, after csp-hash.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CASE_STUDIES } from '../src/data/content.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const shell = await readFile(path.join(dist, 'index.html'), 'utf8');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const study of Object.values(CASE_STUDIES)) {
  const url = `https://su6osec.vercel.app/work/${study.slug}`;
  let html = shell
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(study.metaTitle)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(study.metaDesc)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:type" content=")[^"]*(")/, '$1article$2')
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(study.metaTitle)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(study.metaDesc)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(study.metaTitle)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(study.metaDesc)}$2`);

  const noscript = `<noscript>
  <main style="max-width:720px;margin:40px auto;padding:16px 20px;font-family:Georgia,serif;color:#EDE8DE">
    <h1>${esc(study.title)} — case study by Deepanshu Chauhan</h1>
    <p>${esc(study.lede)}</p>
    ${study.sections.map(([h, b]) => `<h2>${esc(h)}</h2><p>${esc(b)}</p>`).join('\n    ')}
    <p><a href="${study.href}">${esc(study.title)} on GitHub</a> · <a href="/">Deepanshu Chauhan — portfolio</a></p>
  </main>
</noscript>`;
  html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, noscript);

  const dir = path.join(dist, 'work', study.slug);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), html);
  console.log(`prerender: /work/${study.slug}`);
}
