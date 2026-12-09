// Перевіряє: набори ключів uk/en однакові, тексти не порожні, форми множини повні,
// у розмітці компонентів немає вшитого тексту жодною мовою.
// Необов'язковий аргумент: інша папка замість src (для перевірки самої перевірки).
// src/catalog/ (локальний каталог станів) не перевіряється: він не публікується.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = process.argv[2] ?? 'src';
const read = (lang) => JSON.parse(readFileSync(join(root, 'i18n', `${lang}.json`), 'utf8'));
const PLURALS = { uk: ['one', 'few', 'many', 'other'], en: ['one', 'other'] };
const errors = [];

const flatten = (lang, node, prefix = '') =>
  Object.entries(node).flatMap(([key, value]) => {
    const path = `${prefix}${key}`;
    if (value && typeof value === 'object') {
      if ('other' in value) {
        for (const form of PLURALS[lang]) {
          if (!value[form]?.trim()) errors.push(`${lang}.json: ${path} без форми множини "${form}"`);
        }
        return [[path, 'plural']];
      }
      return flatten(lang, value, `${path}.`);
    }
    return [[path, value]];
  });

const uk = new Map(flatten('uk', read('uk')));
const en = new Map(flatten('en', read('en')));
for (const key of uk.keys()) if (!en.has(key)) errors.push(`en.json: немає ключа ${key}`);
for (const key of en.keys()) if (!uk.has(key)) errors.push(`uk.json: немає ключа ${key}`);
for (const [lang, map] of [['uk', uk], ['en', en]]) {
  for (const [key, value] of map) {
    if (typeof value !== 'string' || !value.trim()) errors.push(`${lang}.json: порожній текст ${key}`);
  }
}

const blank = (m) => m.replace(/[^\n]/g, ' ');
const stripComments = (code) => code.replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, blank).replace(/(^|\s)\/\/.*$/gm, '$1');

// Розмітка .astro без frontmatter, стилів, скриптів і виразів {…}.
function markupOf(code) {
  let markup = code.replace(/^---[\s\S]*?\n---/, blank);
  markup = markup.replace(/<(style|script)\b[\s\S]*?<\/\1>/g, blank);
  let out = '';
  let depth = 0;
  for (const char of markup) {
    if (char === '{') depth += 1;
    out += depth && char !== '\n' ? ' ' : char;
    if (char === '}') depth -= 1;
  }
  return out;
}

const lineOf = (text, index) => text.slice(0, index).split('\n').length;
const TEXT_ATTRS = /\s(aria-label|aria-description|aria-roledescription|aria-valuetext|alt|title|placeholder|label)="([^"]*\p{L}[^"]*)"/gu;

for (const dir of ['components', 'layouts', 'pages', 'scripts']) {
  let files;
  try {
    files = readdirSync(join(root, dir), { recursive: true });
  } catch {
    continue;
  }
  for (const file of files) {
    if (!/\.(astro|js|mjs)$/.test(file)) continue;
    const name = `${dir}/${file}`;
    const code = stripComments(readFileSync(join(root, dir, file), 'utf8'));
    code.split('\n').forEach((line, i) => {
      if (/[А-Яа-яІіЇїЄєҐґ]/.test(line)) errors.push(`${name}:${i + 1}: вшитий український текст`);
    });
    if (!file.endsWith('.astro')) continue;
    const markup = markupOf(code);
    for (const m of markup.matchAll(TEXT_ATTRS)) {
      errors.push(`${name}:${lineOf(markup, m.index)}: вшитий текст в атрибуті ${m[1]}="${m[2]}"`);
    }
    // Текстові вузли: те, що лишилося після видалення тегів.
    const text = markup.replace(/<!doctype[^>]*>/i, blank).replace(/<\/?[A-Za-z][^<>]*(?:"[^"]*"[^<>]*)*>|<\/?>/g, blank);
    text.split('\n').forEach((line, i) => {
      const words = line.replace(/&\w+;/g, ' ').match(/\p{L}{2,}/gu);
      if (words) errors.push(`${name}:${i + 1}: вшитий текст "${words.join(' ')}"`);
    });
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`Переклади: ${uk.size} ключів, uk і en збігаються; вшитого тексту в розмітці немає.`);
