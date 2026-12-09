// Звіряє значення в tokens.css із таблицями docs/04-tokens.md.
// Якщо папки docs немає (наприклад, на сервері збирання), перевірку пропускаємо.
import { existsSync, readFileSync } from 'node:fs';

if (!existsSync('docs/04-tokens.md')) {
  console.log('Токени: docs/04-tokens.md немає, перевірку пропущено.');
  process.exit(0);
}
const doc = readFileSync('docs/04-tokens.md', 'utf8');
const css = readFileSync('src/styles/tokens.css', 'utf8').split('@media')[0];
const declared = new Map([...css.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
const section = (from, to) => doc.slice(doc.indexOf(from), doc.indexOf(to));
const errors = [];
let count = 0;
const expect = (name, value) => {
  count += 1;
  const actual = declared.get(name);
  if (actual?.toLowerCase() !== value.toLowerCase()) errors.push(`--${name}: у CSS "${actual}", у документі "${value}"`);
};

for (const m of section('### 2.1.', '### 2.2.').matchAll(/^\| `(color-[\w-]+)` \| `(#\w{6})`/gm)) expect(m[1], m[2]);
for (const m of section('### 2.2.', '## 3.').matchAll(/^\| `([\w-]+)` \| `(\w+-\d+)` /gm)) expect(m[1], `var(--color-${m[2]})`);
for (const m of section('### 6.1.', '### 6.2.').matchAll(/^\| `(space-\d+)` \| (\d+) /gm)) expect(m[1], `${m[2]}px`);
for (const m of section('### 7.1.', '### 7.2.').matchAll(/^\| `(radius-\w+)` \| (\d+) px/gm)) expect(m[1], `${m[2]}px`);
for (const m of section('### 7.4.', '### 7.5.').matchAll(/^\| `(duration-\w+)` \| (\d+) мс/gm)) expect(m[1], `${m[2]}ms`);
for (const m of section('### 7.5.', '### 7.6.').matchAll(/^\| `(ease-[\w-]+)` \| (cubic-bezier\([^)]*\))/gm)) expect(m[1], m[2]);
for (const m of section('### 6.4.', '### 6.5.').matchAll(/^\| `(content-max|measure|catalog-width|catalog-min|model-photo-min|model-photo-max|model-photo-offset)` \| ([\w%]+) /gm)) expect(m[1], m[2]);

// 16 базових + 18 семантичних кольорів, 11 відступів, 4 радіуси, 5 тривалостей, 3 криві, 2 розміри тексту, 2 ширини колекції, 3 розміри фото моделі.
if (count !== 64) errors.push(`Очікувалося 64 токенів у таблицях документа, знайдено ${count}`);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`Токени: ${count} значень збігаються з docs/04-tokens.md.`);
