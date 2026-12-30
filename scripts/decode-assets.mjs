/**
 * Binary brand assets (OG card, favicons, WebP portrait, self-hosted
 * fonts) are stored in assets-b64/ as base64 text and decoded here
 * before dev/build. Reason: this repo is written through an API that
 * only carries UTF-8 text, which corrupts raw binaries; base64 text
 * round-trips exactly. Decoded outputs are gitignored.
 */
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'assets-b64');
for (const name of await readdir(srcDir)) {
  if (!name.endsWith('.b64')) continue;
  const rel = name.slice(0, -4).replaceAll('__', '/');
  const dest = path.join(root, rel);
  await mkdir(path.dirname(dest), { recursive: true });
  await writeFile(dest, Buffer.from(await readFile(path.join(srcDir, name), 'utf8'), 'base64'));
}
console.log('decode-assets: binary assets restored from assets-b64/');
