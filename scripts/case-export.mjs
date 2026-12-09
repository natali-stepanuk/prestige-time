// Етап 9: експорт дощок (версія 2). Майстер: ширина 3840 px (2× від 1920), PNG. Behance: ширина 1400 px, JPG.
// Потім єдине вертикальне прев'ю. node scripts/case-export.mjs [номери через кому | preview]
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
const sharp = createRequire(import.meta.url)('sharp');
const B = [
  ['01', 'cover', 'cover-b', 1200], ['02', 'about', 'b02-about', 1300], ['03', 'note', 'b03-note', 640], ['04', 'problem', 'b04-problem', 1500],
  ['05', 'research', 'b05-research', 1260], ['06', 'structure', 'b06-structure', 1400], ['07', 'brand', 'b07-brand', 1800],
  ['08', 'colour-type', 'b08-colour-type', 1380], ['09', 'components', 'b09-components', 1500], ['10', 'six-hours', 'n-sixhours', 1300],
  ['11', 'home', 'b10-home', 2050], ['12', 'home-full', 'n-homefull', 1380], ['13', 'collection', 'b11-collection', 1720],
  ['14', 'models', 'b12-models', 1900], ['15', 'six-pages', 'n-sixpages', 1560], ['16', 'responsive', 'b13-responsive', 1580],
  ['17', 'interaction', 'b14-interaction', 2050], ['18', 'lighthouse', 'b15-lighthouse', 1420], ['19', 'before-after', 'b16-beforeafter', 1740],
  ['20', 'good-to-know', 'b17-honest', 1200], ['21', 'result', 'b18-result', 1400],
];
const arg = process.argv[2];
mkdirSync('case/export/master', { recursive: true }); mkdirSync('case/export/behance', { recursive: true });
if (arg !== 'preview') {
  const only = arg?.split(',');
  for (const [n, name, src, h] of B) {
    if (only && !only.includes(n)) continue;
    const master = `case/export/master/${n}-${name}.png`;
    spawnSync('node', ['scripts/case-render.mjs', `case/boards/${src}.html`, master, '1920', String(h), '2'], { stdio: 'inherit' });
    if (!existsSync(master)) { console.log('MISSING', master); continue; }
    const m = await sharp(master).metadata();
    await sharp(master).resize({ width: 1400 }).jpeg({ quality: 88, mozjpeg: true }).toFile(`case/export/behance/${n}-${name}.jpg`);
    console.log(n, `${m.width}x${m.height}`);
  }
}
// Єдине вертикальне прев'ю в порядку публікації (1400 px, без проміжків)
const files = readdirSync('case/export/behance').filter((f) => f.endsWith('.jpg')).sort();
const parts = []; let y = 0;
for (const f of files) { const b = await sharp(`case/export/behance/${f}`).toBuffer({ resolveWithObject: true }); parts.push({ input: b.data, left: 0, top: y }); y += b.info.height; }
await sharp({ create: { width: 1400, height: y, channels: 3, background: '#000000' } }).composite(parts).jpeg({ quality: 85, mozjpeg: true }).toFile('case/export/preview-vertical-1400.jpg');
await sharp('case/export/preview-vertical-1400.jpg').resize({ width: 700 }).jpeg({ quality: 85 }).toFile('case/export/preview-vertical-700.jpg');
console.log('preview', files.length, 'boards, height', y);
