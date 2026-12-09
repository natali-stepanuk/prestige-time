// Перемикач мови (06-i18n-rules.md, 4.2 і 4.4). Без скрипта це звичайні посилання.
const KEY = 'pt-lang';

// Та сама адреса іншою мовою: з префіксом /en або без нього.
const localized = (lang, pathname) => {
  const bare = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  if (lang === 'uk') return bare;
  return bare === '/' ? '/en/' : `/en${bare}`;
};

for (const link of document.querySelectorAll('[data-lang-link]')) {
  const lang = link.getAttribute('hreflang');
  const base = link.getAttribute('href');

  // Переносимо лише фільтр колекції та якір; на 404 зберігаємо саму недійсну адресу.
  const update = () => {
    const url = new URL(link.hasAttribute('data-keep-path') ? localized(lang, location.pathname) : base, location.origin);
    const filter = new URLSearchParams(location.search).get('for');
    if (filter === 'him' || filter === 'her') url.searchParams.set('for', filter);
    url.hash = location.hash;
    link.setAttribute('href', url.pathname + url.search + url.hash);
  };

  // Вибір записуємо лише після натискання; недоступна пам'ять нічого не ламає.
  const choose = () => {
    update();
    try {
      localStorage.setItem(KEY, lang);
    } catch {
      /* пам'ять недоступна */
    }
  };

  update();
  // Фільтр і якір могли змінитися після завантаження: оновлюємо перед взаємодією.
  for (const type of ['pointerdown', 'focus', 'contextmenu']) link.addEventListener(type, update);
  link.addEventListener('click', choose);
  link.addEventListener('auxclick', (event) => {
    if (event.button === 1) choose();
  });
}
