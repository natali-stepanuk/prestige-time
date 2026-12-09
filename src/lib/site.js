import images from '../data/images.json';
import models from '../data/models.json';

export { models };

/** Адреса в межах мови: path('en', '/collection') -> '/en/collection'. */
export const path = (lang, to) => (lang === 'uk' ? to : to === '/' ? '/en/' : `/en${to}`);

/** Файли кадру за видом: '' | '-4x5' | '-thumb'. */
function variants(id, kind, format) {
  const pattern = new RegExp(`^${id}${kind}-(\\d+)\\.${format}$`);
  return (images[id] ?? [])
    .filter((image) => pattern.test(image.file))
    .sort((a, b) => a.width - b.width);
}

const srcset = (list) => list.map((image) => `/images/${image.file} ${image.width}w`).join(', ');

export function picture(id, kind = '') {
  const webp = variants(id, kind, 'webp');
  if (!webp.length) throw new Error(`Немає вебверсій для ${id}${kind}`);
  const fallback = webp[Math.min(1, webp.length - 1)];
  return {
    avif: srcset(variants(id, kind, 'avif')),
    webp: srcset(webp),
    src: `/images/${fallback.file}`,
    width: fallback.width,
    height: fallback.height,
  };
}

/** Файл для збільшення; кадри на зап'ясті не мають окремого: беремо рідну ширину. */
export function zoomSources(id) {
  if (images[id].some((image) => image.file === `${id}-zoom.webp`)) {
    return { avif: `/images/${id}-zoom.avif`, webp: `/images/${id}-zoom.webp` };
  }
  return { avif: `/images/${variants(id, '', 'avif').at(-1).file}`, webp: `/images/${variants(id, '', 'webp').at(-1).file}` };
}

export const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '');

/** Форми множини з файлу мови: plural(t, 'uk', 'filter.count') -> { one, few, … }. */
export const plural = (t, lang, key) =>
  Object.fromEntries((lang === 'uk' ? ['one', 'few', 'many', 'other'] : ['one', 'other']).map((form) => [form, t(`${key}.${form}`)]));
