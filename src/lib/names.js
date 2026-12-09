// Англійські назви в українському тексті отримують lang="en" (06-i18n-rules.md, 3.1).
// Спільне для збирання й браузера: рядки, у які назва потрапляє підстановкою.
const NAMES = /(Prestige Time|The Six Hours|Alba|Meridian|Aurea|Vesper|Nocturne|Equinox)/;

export const splitNames = (text) =>
  text.split(NAMES).filter(Boolean).map((part) => ({ text: part, en: NAMES.test(part) }));

/** Замінює вміст елемента тим самим текстом із позначеними назвами. */
export const setMarkedText = (element, text) =>
  element.replaceChildren(
    ...splitNames(text).map((part) =>
      part.en ? Object.assign(document.createElement('span'), { lang: 'en', textContent: part.text }) : part.text,
    ),
  );
