// M2: перелив логотипа (07-motion.md, 3.2). Один раз за сеанс, лише великі версії, не під час завіси hero.
import { play } from './motion.js';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const touch = matchMedia('(hover: none)');
const KEY = 'pt-shimmer';
const NS = 'http://www.w3.org/2000/svg';
let done = false;
try {
  done = sessionStorage.getItem(KEY) === '1';
} catch {
  // Пам'ять недоступна: не більше одного разу на сторінку.
}

const make = (name, attributes) => {
  const node = document.createElementNS(NS, name);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  return node;
};

// Смуга світла, обрізана по літерах; після проходу прибирається, файл логотипа не змінюється.
function sweep(logo) {
  const svg = logo.querySelector('svg');
  const { width, height } = svg.viewBox.baseVal;
  const band = width * 0.17;
  const extra = make('g', { 'data-shimmer': '' });
  const gradient = make('linearGradient', { id: 'shimmer-light' });
  for (const [offset, opacity] of [[0, 0], [0.5, 0.6], [1, 0]]) {
    const stop = make('stop', { offset, 'stop-opacity': opacity });
    stop.style.stopColor = 'var(--ink)';
    gradient.append(stop);
  }
  const clip = make('clipPath', { id: 'shimmer-letters' });
  for (const letters of svg.querySelectorAll(':scope > path:not([fill="none"])')) clip.append(letters.cloneNode());
  const area = make('g', { 'clip-path': 'url(#shimmer-letters)' });
  const light = make('rect', { x: -2 * band, y: 0, width: band, height, fill: 'url(#shimmer-light)' });
  area.append(light);
  extra.append(gradient, clip, area);
  svg.append(extra);

  const animation = play(
    light,
    [{ transform: 'translateX(0) skewX(-20deg)' }, { transform: `translateX(${width + 4 * band}px) skewX(-20deg)` }],
    'shimmer',
    'in-out',
  );
  if (animation) animation.onfinish = () => extra.remove();
  else extra.remove();
}

const logos = [...document.querySelectorAll('.logo')];

if (!done && !reduced.matches && logos.length) {
  let ready = false;
  const run = (logo) => {
    if (done || !ready || reduced.matches || !logo.getClientRects().length) return;
    done = true;
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      // Нічого: прапорець done уже стоїть.
    }
    sweep(logo);
  };

  // На сторінці з hero спершу повністю зникає завіса.
  const curtain = document.getAnimations().find((animation) => animation.animationName?.includes('curtain'));
  Promise.resolve(curtain?.finished).catch(() => {}).then(() => {
    if (!touch.matches) {
      ready = true;
      return;
    }
    // Дотик: наведення немає, тому один раз приблизно через 0,6 с.
    setTimeout(() => {
      ready = true;
      const first = logos.find((logo) => logo.getClientRects().length);
      if (first) run(first);
    }, 600);
  });

  for (const logo of logos) {
    logo.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse') run(logo);
    });
  }
}
