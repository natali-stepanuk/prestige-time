// Етап 9: скриншот живого сайту у вікні точної ширини (iframe у ширшому вікні, бо Edge не звужується менше ~500 px).
// node scripts/case-shot.mjs <url> <out.png> <width> <height> [scale=2] [fullpage-height]
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { writeFileSync, existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
const sharp = createRequire(import.meta.url)('sharp');
const [url, out, w, h, scale = '2'] = process.argv.slice(2);
const W = +w, H = +h, S = +scale;
const wrap = `${tmpdir()}/pt-frame-${Date.now()}.html`;
writeFileSync(wrap, `<!doctype html><body style="margin:0;background:#0B0A09"><iframe src="${url}" style="border:0;width:${W}px;height:${H}px;display:block"></iframe>`);
const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const tmp = out + '.tmp.png';
spawnSync(edge, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-prefers-reduced-motion', `--user-data-dir=${tmpdir()}/pt-edge-${Date.now()}-${process.pid}`,
  `--force-device-scale-factor=${S}`, `--window-size=${Math.max(W, 600)},${H + 200}`, '--virtual-time-budget=' + (process.env.VB || 9000), `--screenshot=${resolve(tmp)}`, pathToFileURL(wrap).href], { encoding: 'utf8' });
for (let i = 0; i < 20 && !existsSync(tmp); i++) await new Promise(r => setTimeout(r, 1000));
await new Promise(r => setTimeout(r, 800));
await sharp(tmp).extract({ left: 0, top: 0, width: W * S, height: H * S }).toFile(out);
import('node:fs').then(f => f.unlinkSync(tmp));
console.log('shot', out);
