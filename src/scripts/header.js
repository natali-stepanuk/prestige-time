// Шапка після прокручування та мобільне меню (02-states.md, 8; 07-responsive.md, 4.2).
const header = document.querySelector('[data-header]');
if (header) {
  const sentinel = document.createElement('div');
  sentinel.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:1px';
  sentinel.setAttribute('aria-hidden', 'true');
  document.body.prepend(sentinel);
  new IntersectionObserver(([entry]) => header.classList.toggle('is-scrolled', !entry.isIntersecting)).observe(sentinel);
}

// Поточний розділ головної (04-tokens.md, 9.3): позначка в шапці та меню.
const sections = [...document.querySelectorAll('main section[id]')];
const sectionLinks = [...document.querySelectorAll('[data-header] nav a, dialog[data-menu] nav a')];
if (sections.length) {
  const inView = new Set();
  const spy = new IntersectionObserver((entries) => {
    for (const entry of entries) inView[entry.isIntersecting ? 'add' : 'delete'](entry.target.id);
    for (const link of sectionLinks) {
      const { pathname, hash } = new URL(link.href);
      if (!hash || pathname !== location.pathname) continue;
      if (inView.has(hash.slice(1))) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach((section) => spy.observe(section));
}

const menu = document.querySelector('dialog[data-menu]');
const burger = document.querySelector('[data-menu-open]');
if (menu && burger) {
  burger.addEventListener('click', () => {
    menu.showModal();
    menu.querySelector('[data-menu-close]').focus();
  });
  const close = () => {
    if (menu.open) menu.close();
  };
  menu.querySelector('[data-menu-close]').addEventListener('click', close);

  // Пункт-якір: меню закривається, фокус переходить на заголовок секції.
  menu.addEventListener('click', (event) => {
    const link = event.target.closest('nav a');
    if (!link) return;
    const url = new URL(link.href);
    close();
    const target = url.pathname === location.pathname && url.hash && document.querySelector(url.hash);
    if (!target) return;
    const heading = target.querySelector('h1, h2, h3') ?? target;
    heading.setAttribute('tabindex', '-1');
    requestAnimationFrame(() => heading.focus());
  });

  matchMedia('(min-width: 1200px)').addEventListener('change', (event) => {
    if (event.matches) close();
  });
}
