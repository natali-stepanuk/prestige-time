// Етап 9: збирання пакетів із готових експортів.
//  1) case/behance-upload/  — усе для завантаження на Behance
//  2) <PORTFOLIO>/Portfolio Cases Prestige Time/ — файли третього кейсу для Keystatic
// node scripts/case-package.mjs
import { cpSync, mkdirSync, readdirSync, copyFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const sharp = createRequire(import.meta.url)('sharp');
const M = 'case/export/master/';
const OUT = 'C:/Users/admin/Documents/навчання GoIT/design-flow-portfolio/Portfolio Cases Prestige Time';
const BE = 'case/behance-upload';
mkdirSync(OUT, { recursive: true }); mkdirSync(BE + '/boards-1400', { recursive: true });

// Behance
for (const f of readdirSync('case/export/behance').filter((x) => x.endsWith('.jpg'))) copyFileSync('case/export/behance/' + f, `${BE}/boards-1400/${f}`);
await sharp('case/export/_thumb.png').jpeg({ quality: 92, mozjpeg: true }).toFile(`${BE}/00-project-cover-1616x1264.jpg`);
await sharp('case/export/_thumb.png').resize({ width: 808 }).jpeg({ quality: 92, mozjpeg: true }).toFile(`${BE}/00-project-cover-808x632.jpg`);
copyFileSync('case/export/preview-vertical-1400.jpg', `${BE}/preview-vertical-1400.jpg`);
copyFileSync('case/texts/behance-en.md', `${BE}/behance-publication.md`);

// Keystatic: склеювання дощок по вертикалі, ширина 1920
async function stack(names) {
  const bufs = [];
  for (const n of names) bufs.push(await sharp(M + n).resize({ width: 1920 }).toBuffer({ resolveWithObject: true }));
  let y = 0; const comp = bufs.map((b) => { const c = { input: b.data, left: 0, top: y }; y += b.info.height; return c; });
  return sharp({ create: { width: 1920, height: y, channels: 3, background: '#0b0a09' } }).composite(comp).png().toBuffer();
}
const w = { quality: 86, effort: 5 };
await sharp(M + '01-cover.png').resize({ width: 1920 }).webp(w).toFile(`${OUT}/cover.webp`);
await sharp(await stack(['08-colour-type.png', '09-components.png'])).webp(w).toFile(`${OUT}/design-system.webp`);
await sharp(await stack(['10-six-hours.png', '11-home.png', '14-models.png'])).webp(w).toFile(`${OUT}/website-design.webp`);
await sharp(M + '16-responsive.png').resize({ width: 1920 }).webp(w).toFile(`${OUT}/responsive-design.webp`);
await sharp('case/export/_og.png').jpeg({ quality: 90, mozjpeg: true }).toFile(`${OUT}/og.jpg`);
copyFileSync('case/texts/content.md', `${OUT}/content.md`);
for (const f of readdirSync(OUT)) { const m = await sharp(`${OUT}/${f}`).metadata().catch(() => null); console.log(f, m ? `${m.width}x${m.height}` : ''); }
