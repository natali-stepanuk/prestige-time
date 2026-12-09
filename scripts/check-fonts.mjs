// Перевіряє, що локальні WOFF2 містять усі символи української й англійської абеток
// та всі символи з uk.json і en.json. Читає таблицю cmap без сторонніх бібліотек.
import { readFileSync } from 'node:fs';
import { brotliDecompressSync } from 'node:zlib';

// Порядок відомих тегів зі специфікації WOFF2.
const TAGS = ['cmap', 'head', 'hhea', 'hmtx', 'maxp', 'name', 'OS/2', 'post', 'cvt ', 'fpgm', 'glyf', 'loca', 'prep', 'CFF ', 'VORG', 'EBDT', 'EBLC', 'gasp', 'hdmx', 'kern', 'LTSH', 'PCLT', 'VDMX', 'vhea', 'vmtx', 'BASE', 'GDEF', 'GPOS', 'GSUB', 'EBSC', 'JSTF', 'MATH', 'CBDT', 'CBLC', 'COLR', 'CPAL', 'SVG ', 'sbix', 'acnt', 'avar', 'bdat', 'bloc', 'bsln', 'cvar', 'fdsc', 'feat', 'fmtx', 'fvar', 'gvar', 'hsty', 'just', 'lcar', 'mort', 'morx', 'opbd', 'prop', 'trak', 'Zapf', 'Silf', 'Glat', 'Gloc', 'Feat', 'Sill'];

function codepoints(path) {
  const file = readFileSync(path);
  const numTables = file.readUInt16BE(12);
  const compressedSize = file.readUInt32BE(20);
  let pos = 48;
  const base128 = () => {
    let value = 0;
    for (;;) {
      const byte = file[pos++];
      value = value * 128 + (byte & 0x7f);
      if (!(byte & 0x80)) return value;
    }
  };
  const tables = [];
  for (let i = 0; i < numTables; i += 1) {
    const flags = file[pos++];
    let tag = TAGS[flags & 0x3f];
    if ((flags & 0x3f) === 63) {
      tag = file.toString('latin1', pos, pos + 4);
      pos += 4;
    }
    const version = flags >> 6;
    const original = base128();
    const transformed = tag === 'glyf' || tag === 'loca' ? version !== 3 : version !== 0;
    tables.push({ tag, length: transformed ? base128() : original });
  }
  const data = brotliDecompressSync(file.subarray(pos, pos + compressedSize));
  let offset = 0;
  let cmap;
  for (const table of tables) {
    if (table.tag === 'cmap') cmap = data.subarray(offset, offset + table.length);
    offset += table.length;
  }
  const found = new Set();
  for (let i = 0; i < cmap.readUInt16BE(2); i += 1) {
    const sub = cmap.subarray(cmap.readUInt32BE(4 + i * 8 + 4));
    const format = sub.readUInt16BE(0);
    if (format === 4) {
      const segments = sub.readUInt16BE(6) / 2;
      for (let s = 0; s < segments; s += 1) {
        const end = sub.readUInt16BE(14 + s * 2);
        const start = sub.readUInt16BE(16 + segments * 2 + s * 2);
        for (let c = start; c <= end && c !== 0xffff; c += 1) found.add(c);
      }
    } else if (format === 12) {
      for (let g = 0; g < sub.readUInt32BE(12); g += 1) {
        const start = sub.readUInt32BE(16 + g * 12);
        const end = sub.readUInt32BE(20 + g * 12);
        for (let c = start; c <= end; c += 1) found.add(c);
      }
    }
  }
  return found;
}

const font = (name) => codepoints(`public/fonts/${name}.woff2`);
const union = (...sets) => new Set(sets.flatMap((set) => [...set]));
const families = {
  'Noto Serif Display': union(font('noto-serif-display-latin'), font('noto-serif-display-cyrillic')),
  Onest: union(font('onest-latin'), font('onest-cyrillic')),
};

const alphabet = 'АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯабвгґдеєжзиіїйклмнопрстуфхцчшщьюяABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
const strings = (node) => (typeof node === 'string' ? node : Object.values(node).map(strings).join(''));
const used = ['uk', 'en'].map((lang) => strings(JSON.parse(readFileSync(`src/i18n/${lang}.json`, 'utf8')))).join('');
const needed = new Set([...alphabet, ...used].filter((c) => c.codePointAt(0) > 31));
// Символ нерозривного пробілу та пунктуація теж мають бути в наборах.

let failed = false;
for (const [family, set] of Object.entries(families)) {
  const missing = [...needed].filter((c) => !set.has(c.codePointAt(0)));
  const text = missing.map((c) => `${c} (U+${c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')})`).join(', ');
  console.log(`${family}: перевірено ${needed.size} символів, ${missing.length ? `немає: ${text}` : 'усі є'}`);
  // Літери абеток обов'язкові; відсутні декоративні знаки лише показуємо.
  if (missing.some((c) => /\p{Letter}|\p{Number}/u.test(c))) failed = true;
}
const italic = font('noto-serif-display-italic-latin');
const slogan = [...'Time worth keeping.'].filter((c) => !italic.has(c.codePointAt(0)));
console.log(`Noto Serif Display Italic (слоган): ${slogan.length ? `немає ${slogan.join('')}` : 'усі символи є'}`);
if (failed || slogan.length) process.exit(1);
