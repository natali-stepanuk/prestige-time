import { setMarkedText } from '../lib/names.js';
import { play } from './motion.js';

// Вітрина: фільтр, стрілки, мініатюри, ←/→, свайп, оголошення скрінрідера.
for (const root of document.querySelectorAll('[data-showcase]')) {
  const items = JSON.parse(root.querySelector('[data-items]').textContent);
  const $ = (selector) => root.querySelector(selector);
  const thumbs = [...root.querySelectorAll('.s-thumbs li')];
  const photo = $('[data-photo]');
  const prev = $('[data-prev]');
  const next = $('[data-next]');
  const rules = new Intl.PluralRules(root.dataset.lang);
  let set = items;
  let current = items[0];
  let request = 0;

  const number = (n) => String(n).padStart(2, '0');
  const describe = (item) => root.dataset.announce.replace('{name}', item.name).replace('{specs}', item.card);

  async function showPhoto(item) {
    const id = ++request;
    const wrap = photo.querySelector('.picture');
    const [avif, webp] = wrap.querySelectorAll('source');
    const image = wrap.querySelector('img');
    const busy = () => $('.s-controls .spinner');
    if (image.alt === item.alt) {
      busy()?.remove();
      return;
    }
    // Помітне очікування: індикатор біля лічильника.
    const wait = setTimeout(() => {
      if (id !== request || busy()) return;
      const spinner = document.createElement('span');
      spinner.className = 'spinner';
      spinner.setAttribute('aria-hidden', 'true');
      $('.s-counter').after(spinner);
    }, 500);
    // Спершу декодуємо нове фото, щоб не було порожнього кадру.
    const probe = new Image();
    probe.sizes = avif.sizes;
    probe.srcset = item.avif;
    await probe.decode().catch(() => {});
    clearTimeout(wait);
    if (id !== request) return;
    busy()?.remove();
    // Накладання двох годинників давало «подвійні стрілки», тому спершу швидко гасимо старе
    // фото (його копію), потім проявляємо нове (07-motion.md, 4).
    photo.querySelector('[data-ghost]')?.remove();
    wrap.style.opacity = '';
    const ghost = wrap.cloneNode(true);
    ghost.setAttribute('data-ghost', '');
    ghost.setAttribute('aria-hidden', 'true');
    ghost.querySelector('img').alt = '';
    ghost.style.cssText += ';position:absolute;inset:0;pointer-events:none';
    wrap.classList.remove('is-error');
    avif.srcset = item.avif;
    webp.srcset = item.webp;
    image.src = item.src;
    image.alt = item.alt;
    setMarkedText(wrap.querySelector('[data-fallback-text]'), item.alt);
    await image.decode().catch(() => {});
    if (id !== request) return;
    photo.append(ghost);
    const fade = play(ghost, [{ opacity: 1 }, { opacity: 0 }], 'fast', 'in-out');
    if (!fade) {
      ghost.remove();
      return;
    }
    wrap.style.opacity = '0';
    fade.onfinish = () => {
      ghost.remove();
      if (id !== request) return;
      wrap.style.opacity = '';
      play(wrap, [{ opacity: 0 }, { opacity: 1 }], 'slow', 'in-out');
    };
  }

  function render(announcement) {
    const index = set.indexOf(current);
    $('[data-moment]').textContent = current.moment;
    $('[data-name]').textContent = current.name;
    for (const fact of root.querySelectorAll('[data-fact]')) fact.textContent = current[fact.dataset.fact];
    $('[data-consult]').dataset.model = current.slug;
    $('[data-details]').href = current.href;
    $('[data-index]').textContent = number(index + 1);
    $('[data-total]').textContent = number(set.length);
    // aria-disabled, а не disabled: фокус не губиться на межі набору.
    prev.setAttribute('aria-disabled', String(index === 0));
    next.setAttribute('aria-disabled', String(index === set.length - 1));
    for (const li of thumbs) {
      li.hidden = !set.some((item) => item.slug === li.dataset.slug);
      const button = li.querySelector('button');
      if (li.dataset.slug === current.slug) {
        button.setAttribute('aria-current', 'true');
        reveal(li);
      } else {
        button.removeAttribute('aria-current');
      }
    }
    showPhoto(current);
    if (announcement) setMarkedText($('[data-live]'), announcement);
  }

  // Робить мініатюру видимою: прокручуємо лише ряд, не сторінку.
  function reveal(li) {
    const row = li.parentElement;
    const left = li.getBoundingClientRect().left - row.getBoundingClientRect().left;
    if (left < 0 || left + li.offsetWidth > row.clientWidth) {
      row.scrollLeft += left - (row.clientWidth - li.offsetWidth) / 2;
    }
  }
  // Сфокусована з клавіатури теж стає видимою (07-responsive.md, 3.4).
  for (const li of thumbs) li.addEventListener('focusin', () => reveal(li));

  // Текст проявляється зі зсувом 8 px з боку руху.
  function slideText(direction) {
    const from = `translateX(calc(${direction} * var(--space-2)))`;
    for (const element of root.querySelectorAll('[data-moment], [data-name], .s-facts')) {
      play(element, [{ opacity: 0, transform: from }, { opacity: 1, transform: 'none' }], 'slow', 'in-out');
    }
  }

  // Наперед лише сусідні моделі й лише коли вітрина на екрані.
  let onScreen = false;
  function preload() {
    if (!onScreen) return;
    const { sizes } = photo.querySelector('source');
    for (const delta of [-1, 1]) {
      const item = set[set.indexOf(current) + delta];
      if (!item) continue;
      const probe = new Image();
      probe.sizes = sizes;
      probe.srcset = item.avif;
    }
  }
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    preload();
  }).observe(root);

  function choose(item) {
    if (!item || item === current) return;
    const direction = set.indexOf(item) > set.indexOf(current) ? 1 : -1;
    current = item;
    render(describe(item));
    slideText(direction);
    preload();
  }
  const step = (delta) => choose(set[set.indexOf(current) + delta]);

  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  for (const li of thumbs) {
    li.querySelector('button').addEventListener('click', () => choose(items.find((item) => item.slug === li.dataset.slug)));
  }

  root.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? -1 : 1);
  });

  // Свайп лише горизонтальний; вертикальне прокручування лишається браузеру.
  let start = null;
  photo.style.touchAction = 'pan-y pinch-zoom';
  photo.addEventListener('pointerdown', (event) => {
    start = event.pointerType === 'mouse' ? null : { x: event.clientX, y: event.clientY };
  });
  photo.addEventListener('pointerup', (event) => {
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    start = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  });
  photo.addEventListener('pointercancel', () => { start = null; });

  root.addEventListener('filterchange', (event) => {
    const value = event.detail;
    set = value === 'all' ? items : items.filter((item) => item.for.includes(value));
    // Обрана модель лишається, якщо є в наборі; інакше перша (А-11).
    const changed = !set.includes(current);
    if (changed) current = set[0];
    const forms = JSON.parse(root.dataset.count);
    render(forms[rules.select(set.length)].replace('{n}', String(set.length)));
    if (changed) slideText(1);
  });
}
