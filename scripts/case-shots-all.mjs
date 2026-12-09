// Етап 9: усі скриншоти живого сайту для дощок. Тривалий пакет.
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
const sharp = createRequire(import.meta.url)('sharp');
const B = 'https://prestige-time.vercel.app';
const list = [
  ['home-d', '/en/', 1440, 6500, 2], ['coll-d', '/en/collection', 1440, 3600, 2],
  ['aurea-d', '/en/collection/aurea', 1440, 5000, 2], ['nocturne-d', '/en/collection/nocturne', 1440, 5000, 2],
  ['coll-her-d', '/en/collection?for=her', 1440, 3600, 2],
  ['home-t', '/en/', 768, 8000, 2], ['coll-t', '/en/collection', 768, 4800, 2], ['aurea-t', '/en/collection/aurea', 768, 6500, 2],
  ['home-m', '/en/', 390, 9500, 3], ['coll-m', '/en/collection', 390, 5600, 3], ['aurea-m', '/en/collection/aurea', 390, 7500, 3],
  ['home-ua-d', '/', 1440, 900, 2],
];
for (const [n, p, w, h, s] of list) {
  const out = `case/shots/${n}.png`;
  spawnSync('node', ['scripts/case-shot.mjs', B + p, out, w, h, s], { stdio: 'inherit' });
  if (h > 1000) {
    const { info } = await sharp(out).trim({ background: '#0B0A09', threshold: 8 }).toBuffer({ resolveWithObject: true });
    const bottom = Math.min(h * s, Math.round(-info.trimOffsetTop + info.height) + 40 * s);
    const buf = await sharp(out).extract({ left: 0, top: 0, width: w * s, height: bottom }).toBuffer();
    await sharp(buf).toFile(out + '.t.png'); (await import('node:fs')).renameSync(out + '.t.png', out);
    console.log(n, w * s, bottom);
  }
}
