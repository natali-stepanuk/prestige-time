// Етап 9: вирізки зі скриншотів сайту для дощок (case/shots → case/assets/crops)
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
mkdirSync('case/assets/crops', { recursive: true });
const C = [
  // [вихід, джерело, top, height]
  ['d-home-hero', 'home-d', 0, 1800], ['d-home-why', 'home-d', 1900, 1450], ['d-home-emo', 'home-d', 3519, 1700],
  ['d-home-showcase', 'home-d', 5300, 1950], ['d-home-consult', 'home-d', 7400, 900], ['d-home-contact', 'home-d', 8400, 950],
  ['d-coll-top', 'coll-d', 0, 1000], ['d-coll-grid', 'coll-d', 780, 2600],
  ['d-aurea-top', 'aurea-d', 0, 2000], ['d-aurea-specs', 'aurea-d', 2030, 1250], ['d-aurea-other', 'aurea-d', 4000, 1750],
  ['d-nocturne-top', 'nocturne-d', 0, 2000],
  ['t-home-hero', 'home-t', 0, 2048], ['t-aurea-top', 'aurea-t', 0, 2048], ['t-coll-top', 'coll-t', 0, 2048],
  ['m-home-hero', 'home-m', 0, 2532], ['m-home-why', 'home-m', 2400, 2532], ['m-home-show', 'home-m', 10300, 2532],
  ['m-coll-top', 'coll-m', 0, 2532], ['m-coll-cards', 'coll-m', 2532, 2532],
  ['m-aurea-top', 'aurea-m', 0, 2532], ['m-aurea-specs', 'aurea-m', 2532, 2532],
];
for (const [o, s, top, h] of C) {
  const m = await sharp(`case/shots/${s}.png`).metadata();
  const hh = Math.min(h, m.height - top);
  await sharp(`case/shots/${s}.png`).extract({ left: 0, top, width: m.width, height: hh }).jpeg({ quality: 92 }).toFile(`case/assets/crops/${o}.jpg`);
}
// «До»: стартовий дизайн; сторонній знак на циферблаті розмито
const b = sharp('references/start page.png');
const blurred = await sharp('references/start page.png').extract({ left: 1010, top: 540, width: 160, height: 190 }).blur(22).toBuffer();
await b.composite([{ input: blurred, left: 1010, top: 540 }]).jpeg({ quality: 92 }).toFile('case/assets/crops/before-hero.jpg');
await sharp('references/COLLECTION.png').jpeg({ quality: 92 }).toFile('case/assets/crops/before-collection.jpg');
console.log('crops ok');
