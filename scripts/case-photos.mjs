// Етап 9: майстер-фото для дощок кейсу (assets/masters → case/assets/photo, JPG 2400 px по довгій стороні)
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
const names = ['hero-01','emo-01','alba-main','aurea-main','meridian-main','vesper-main','nocturne-main','equinox-main','alba-d1','aurea-d1','meridian-d1','nocturne-d1','vesper-d1','equinox-d1','aurea-d2','aurea-d3','aurea-hand','meridian-hand'];
mkdirSync('case/assets/photo', { recursive: true });
for (const n of names) {
  try { await sharp(`assets/masters/${n}.png`).resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 90, mozjpeg: true }).toFile(`case/assets/photo/${n}.jpg`); console.log('ok', n); }
  catch (e) { console.log('skip', n, e.message.slice(0,60)); }
}
