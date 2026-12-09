import uk from './uk.json';
import en from './en.json';

const dictionaries = { uk, en };

/** Повертає функцію t('home.hero.title'). Відсутній ключ зупиняє збирання. */
export function useTranslations(lang) {
  const dictionary = dictionaries[lang];
  if (!dictionary) throw new Error(`Невідома мова: ${lang}`);
  return (key) => {
    const value = key.split('.').reduce((node, part) => node?.[part], dictionary);
    if (typeof value !== 'string') throw new Error(`Немає тексту "${key}" для мови "${lang}"`);
    return value;
  };
}
