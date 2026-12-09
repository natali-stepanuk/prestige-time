// Етап 9: рендер HTML-дошки в PNG (Edge headless). Використання:
// node scripts/case-render.mjs <board.html> <out.png> <width> <height> [scale=2]
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';
const [html, out, w, h, scale = '2'] = process.argv.slice(2);
import { unlinkSync as _u, existsSync as _e } from 'node:fs'; if (_e(out)) _u(out);
const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const r = spawnSync(edge, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--user-data-dir=${tmpdir()}/pt-edge-${Date.now()}-${process.pid}`,
  `--force-device-scale-factor=${scale}`, `--window-size=${w},${h}`, '--virtual-time-budget=6000',
  `--screenshot=${resolve(out)}`, pathToFileURL(resolve(html)).href], { encoding: 'utf8' });
import { existsSync } from 'node:fs';
for (let i = 0; i < 20 && !existsSync(out); i++) await new Promise(r => setTimeout(r, 1000));
await new Promise(r => setTimeout(r, 800));
console.log(r.status === 0 ? 'rendered ' + out : r.stderr.slice(0, 400));
