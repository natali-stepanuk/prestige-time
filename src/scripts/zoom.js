import { play } from './motion.js';

// Збільшення фото: миша, дотик (pinch, подвійний тап, перетягування), клавіатура, кнопки.
// Межа: не більше 1 пікселя файлу на 1 піксель екрана.
for (const dialog of document.querySelectorAll('[data-zoom-dialog]')) {
  const stage = dialog.querySelector('[data-stage]');
  const image = dialog.querySelector('[data-zoom-image]');
  const status = dialog.querySelector('[data-zoom-status]');
  const zoomIn = dialog.querySelector('[data-zoom-in]');
  const zoomOut = dialog.querySelector('[data-zoom-out]');
  let opener = null;
  let base = { width: 0, height: 0 };
  let max = 1;
  let scale = 1;
  let x = 0;
  let y = 0;
  let session = 0;

  const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));
  const limitX = () => Math.max(0, (base.width * scale - stage.clientWidth) / 2);
  const limitY = () => Math.max(0, (base.height * scale - stage.clientHeight) / 2);

  function draw() {
    scale = Math.max(1, Math.min(max, scale));
    x = clamp(x, limitX());
    y = clamp(y, limitY());
    image.style.width = `${base.width}px`;
    image.style.height = `${base.height}px`;
    image.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale})`;
    stage.classList.toggle('is-zoomed', scale > 1);
    zoomIn.setAttribute('aria-disabled', String(scale >= max - 0.001));
    zoomOut.setAttribute('aria-disabled', String(scale <= 1.001));
  }

  function measure() {
    const { naturalWidth: width, naturalHeight: height } = image;
    if (!width) return;
    const fit = Math.min(stage.clientWidth / width, stage.clientHeight / height);
    base = { width: width * fit, height: height * fit };
    max = Math.max(1, width / (base.width * devicePixelRatio));
    draw();
  }

  /** Масштабує так, щоб точка (відносно центру сцени) лишалася на місці. */
  function zoomTo(next, point = { x: 0, y: 0 }, smooth = true) {
    image.classList.toggle('is-smooth', smooth);
    const target = Math.max(1, Math.min(max, next));
    x = point.x - (point.x - x) * (target / scale);
    y = point.y - (point.y - y) * (target / scale);
    scale = target;
    draw();
  }

  const pointOf = (event) => {
    const box = stage.getBoundingClientRect();
    return { x: event.clientX - box.left - box.width / 2, y: event.clientY - box.top - box.height / 2 };
  };

  async function open(button) {
    opener = button;
    const id = ++session;
    const sources = JSON.parse(button.dataset.zoom);
    scale = 1;
    x = 0;
    y = 0;
    max = 1;
    image.classList.remove('is-smooth');
    image.alt = sources.alt;
    image.removeAttribute('src');
    stage.querySelector('[data-zoom-ghost]')?.remove();
    dialog.showModal();
    stage.focus();
    status.textContent = status.dataset.loading;

    image.src = sources.low;
    try {
      await image.decode();
    } catch {
      if (id === session) status.textContent = status.dataset.unavailable;
      return;
    }
    if (id !== session) return;
    measure();

    // Велике фото вантажиться лише після відкриття; AVIF, інакше WebP.
    for (const url of [sources.avif, sources.webp]) {
      const probe = new Image();
      probe.src = url;
      try {
        await probe.decode();
      } catch {
        continue;
      }
      if (id !== session) return;
      // Копія звичайного фото лишається зверху й гасне (fast): без зсуву й зміни масштабу.
      const ghost = image.cloneNode();
      ghost.removeAttribute('data-zoom-image');
      ghost.setAttribute('data-zoom-ghost', '');
      ghost.setAttribute('aria-hidden', 'true');
      ghost.alt = '';
      ghost.classList.remove('is-smooth');
      image.src = url;
      await image.decode().catch(() => {});
      if (id !== session) return;
      measure();
      stage.append(ghost);
      const fade = play(ghost, [{ opacity: 1 }, { opacity: 0 }], 'fast', 'in-out');
      if (fade) fade.onfinish = () => ghost.remove();
      else ghost.remove();
      status.textContent = '';
      return;
    }
    if (id === session) status.textContent = status.dataset.error;
  }

  for (const button of document.querySelectorAll(`[data-zoom-open="${dialog.id}"]`)) {
    button.addEventListener('click', () => open(button));
  }

  dialog.querySelector('[data-zoom-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    session += 1;
    opener?.focus({ preventScroll: true });
  });
  zoomIn.addEventListener('click', () => zoomTo(scale * 1.25));
  zoomOut.addEventListener('click', () => zoomTo(scale / 1.25));
  new ResizeObserver(() => { if (dialog.open) measure(); }).observe(stage);

  dialog.addEventListener('keydown', (event) => {
    const moves = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
    if (event.key === '+' || event.key === '=') zoomTo(scale * 1.25);
    else if (event.key === '-' || event.key === '−') zoomTo(scale / 1.25);
    else if (moves[event.key]) {
      x += moves[event.key][0] * 48;
      y += moves[event.key][1] * 48;
      draw();
    } else return;
    event.preventDefault();
  });

  const pointers = new Map();
  let moved = 0;
  let pinch = null;
  let lastTap = 0;
  let tapTimer = 0;

  stage.addEventListener('pointerdown', (event) => {
    stage.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size === 1) moved = 0;
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = { distance: Math.hypot(a.x - b.x, a.y - b.y), scale };
      clearTimeout(tapTimer);
    }
  });

  stage.addEventListener('pointermove', (event) => {
    // Рух за курсором і пальцем прямий, без «доганяння».
    if (event.pointerType === 'mouse' ? scale > 1 : pointers.has(event.pointerId)) image.classList.remove('is-smooth');
    // Миша: кадр рухається за курсором без натискання.
    if (event.pointerType === 'mouse') {
      if (scale <= 1) return;
      const point = pointOf(event);
      x = -(point.x / (stage.clientWidth / 2)) * limitX();
      y = -(point.y / (stage.clientHeight / 2)) * limitY();
      draw();
      return;
    }
    const previous = pointers.get(event.pointerId);
    if (!previous) return;
    const now = { x: event.clientX, y: event.clientY };
    pointers.set(event.pointerId, now);
    moved += Math.hypot(now.x - previous.x, now.y - previous.y);
    if (pointers.size === 2 && pinch) {
      const [a, b] = [...pointers.values()];
      zoomTo(pinch.scale * (Math.hypot(a.x - b.x, a.y - b.y) / pinch.distance), undefined, false);
    } else if (pointers.size === 1) {
      x += now.x - previous.x;
      y += now.y - previous.y;
      draw();
    }
  });

  stage.addEventListener('pointerup', (event) => {
    const wasPinch = Boolean(pinch);
    pointers.delete(event.pointerId);
    if (pointers.size < 2 && !pointers.size) pinch = null;
    const point = pointOf(event);
    if (event.pointerType === 'mouse') {
      zoomTo(scale > 1 ? 1 : max, point);
      return;
    }
    if (wasPinch || moved > 10) return;
    clearTimeout(tapTimer);
    if (event.timeStamp - lastTap < 300) {
      lastTap = 0;
      zoomTo(scale > 1 ? 1 : max, point);
      return;
    }
    lastTap = event.timeStamp;
    // Одиночний тап центрує точку; чекаємо, чи не буде другого.
    tapTimer = setTimeout(() => {
      x -= point.x;
      y -= point.y;
      draw();
    }, 300);
  });

  stage.addEventListener('pointercancel', (event) => {
    pointers.delete(event.pointerId);
    pinch = null;
  });
}
