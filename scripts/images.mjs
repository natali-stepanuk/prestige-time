// Вебверсії 35 затверджених кадрів: assets/corrected/*.png -> public/images/.
// Джерела лише читаються. Запис можливий тільки всередині public/images/.
// Правила: docs/05-image-specs.md (розділи 1–2) і docs/07-performance-budget.md (3.1).
// Запуск: npm run images
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const SOURCE = 'assets/corrected';
const OUT = 'public/images';
// Стартова якість із діапазону 05-image-specs.md. Не знижуємо без погодження.
const AVIF = { quality: 55, effort: 5 };
const WEBP = { quality: 80, effort: 5 };

const MODELS = ['alba', 'meridian', 'aurea', 'vesper', 'nocturne', 'equinox'];
// Ширина -> ліміт AVIF, КБ (07-performance-budget.md, 3.1). WebP: +30 %.
const MOBILE_FULL = { 480: 60, 720: 100, 960: 150, 1440: 220 };
const WIDE_FULL = { 960: 120, 1440: 200, 1920: 300, 2560: 400, 3200: 500 };
const MODEL = { 480: 40, 720: 70, 960: 110, 1200: 150 };
const WHY = { 600: 50, 900: 90, 1200: 130, 1536: 190 };
const THUMB = { 160: 8, 240: 12, 320: 20 };
const ZOOM_KB = 700;
const NATIVE_KB = 150;
const OG_KB = 200;
// Мобільна обрізка 4:5: ліва межа в пікселях оригіналу шириною 1671 (05-image-specs.md, 2.2).
const CROPS_4X5 = { 'hero-01': 918, 'emo-01': 830 };

const manifest = {};
const report = [];

async function emit(id, name, pipeline, format, limit) {
  const options = format === 'avif' ? AVIF : format === 'webp' ? WEBP : { quality: 82, mozjpeg: true };
  const { data, info } = await pipeline.clone().toFormat(format, options).toBuffer({ resolveWithObject: true });
  const file = `${name}.${format === 'jpeg' ? 'jpg' : format}`;
  await writeFile(join(OUT, file), data);
  const kb = data.length / 1024;
  const max = format === 'webp' ? limit * 1.3 : limit;
  report.push({ file, width: info.width, height: info.height, kb: Math.round(kb * 10) / 10, max: Math.round(max), ok: kb <= max });
  (manifest[id] ??= []).push({ file, width: info.width, height: info.height });
}

const both = async (id, name, pipeline, limit) => {
  await emit(id, name, pipeline, 'avif', limit);
  await emit(id, name, pipeline, 'webp', limit);
};

async function widths(id, base, input, limits, suffix = '') {
  const { width: available } = await sharp(await input.toBuffer()).metadata();
  for (const [w, limit] of Object.entries(limits)) {
    if (Number(w) > available) throw new Error(`${id}: джерело ${available} px вужче за ${w} px`);
    await both(id, `${base}${suffix}-${w}`, input.clone().resize({ width: Number(w) }), limit);
  }
}

// Квадратна мініатюра; з 4:5 вирізаємо з позицією 40 % по висоті.
async function thumbnails(id, input, meta) {
  const side = Math.min(meta.width, meta.height);
  const square = input.clone().extract({
    left: Math.round((meta.width - side) / 2),
    top: Math.round((meta.height - side) * 0.4),
    width: side,
    height: side,
  });
  const buffer = await square.png({ compressionLevel: 0 }).toBuffer();
  for (const [w, limit] of Object.entries(THUMB)) {
    await both(id, `${id}-thumb-${w}`, sharp(buffer).resize(Number(w), Number(w)), limit);
  }
}

// OG-01: кадр hero (05-image-specs.md, 2.2) із затвердженим логотипом (стек) ліворуч.
// Логотип не менший за 200 px, з вільним простором довкола (03-brand-guidelines.md, 3–4).
const OG_LOGO = { file: 'brand/logo/prestige-time-stacked.svg', width: 440, left: 96 };

async function og() {
  const { input, meta } = await open('hero-01');
  const base = await input
    .clone()
    .extract({ left: 0, top: 0, width: meta.width, height: Math.round(877 * (meta.width / 1671)) })
    .resize(1200, 630, { fit: 'cover' })
    .png({ compressionLevel: 0 })
    .toBuffer();
  const logo = await sharp(await readFile(OG_LOGO.file), { density: 300 })
    .resize({ width: OG_LOGO.width })
    .png()
    .toBuffer({ resolveWithObject: true });
  const withLogo = await sharp(base)
    .composite([{ input: logo.data, left: OG_LOGO.left, top: Math.round((630 - logo.info.height) / 2) }])
    .png({ compressionLevel: 0 })
    .toBuffer();
  await emit('og-01', 'og-01', sharp(withLogo), 'jpeg', OG_KB);
}

async function open(id) {
  const path = join(SOURCE, `${id}.png`);
  if (!existsSync(path)) throw new Error(`Немає джерела ${path}`);
  const buffer = await readFile(path);
  return { input: sharp(buffer), meta: await sharp(buffer).metadata() };
}

await mkdir(OUT, { recursive: true });

// `npm run images -- --og`: лише OG-01, решту зображень не перестискаємо.
if (process.argv.includes('--og')) {
  await og();
  console.table(report);
  process.exit(0);
}
await og();

for (const id of Object.keys(CROPS_4X5)) {
  const { input, meta } = await open(id);
  await widths(id, id, input, WIDE_FULL);
  const scale = meta.width / 1671;
  const cropWidth = Math.round(753 * scale);
  const left = Math.min(Math.round(CROPS_4X5[id] * scale), meta.width - cropWidth);
  const crop = sharp(await input.clone().extract({ left, top: 0, width: cropWidth, height: meta.height }).png({ compressionLevel: 0 }).toBuffer());
  await widths(id, id, crop, MOBILE_FULL, '-4x5');

}

for (const model of MODELS) {
  for (const kind of ['main', 'hand', 'd1', 'd2', 'd3']) {
    const id = `${model}-${kind}`;
    const { input, meta } = await open(id);
    if (kind === 'hand') {
      // Без апскейлу: найбільший варіант — рідна ширина.
      await widths(id, id, input, { 480: MODEL[480], 720: MODEL[720], 960: MODEL[960], [meta.width]: NATIVE_KB });
    } else {
      await widths(id, id, input, MODEL);
      const zoom = kind === 'main' ? { width: 2240, height: 2800 } : { width: 2500, height: 2500 };
      if (meta.width < zoom.width || meta.height < zoom.height) throw new Error(`${id}: замало пікселів для zoom`);
      await both(id, `${id}-zoom`, input.clone().resize({ ...zoom, fit: 'cover' }), ZOOM_KB);
    }
    await thumbnails(id, input, meta);
  }
}

for (const id of ['why-01', 'why-02', 'why-03']) {
  const { input } = await open(id);
  await widths(id, id, input, WHY);
}

await writeFile('src/data/images.json', `${JSON.stringify(manifest, null, 1)}\n`);

const over = report.filter((r) => !r.ok);
const total = report.reduce((sum, r) => sum + r.kb, 0) / 1024;
console.log(`Кадрів: ${Object.keys(manifest).length - 1} + OG; файлів: ${report.length}; разом ${total.toFixed(1)} МБ.`);
console.log(`Понад ліміт: ${over.length}`);
for (const r of over) console.log(`  ${r.file}: ${r.kb} КБ (ліміт ${r.max})`);
if (process.argv.includes('--table')) console.table(report);
