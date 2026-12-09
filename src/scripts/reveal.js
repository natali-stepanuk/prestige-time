// M3: поява секцій один раз (07-motion.md, 3.3). Без скрипта й у видимій зоні нічого не ховається.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const waiting = new Set();

if (!reduced.matches && 'IntersectionObserver' in window) {
  const show = (block, animate) => {
    if (!waiting.delete(block)) return;
    observer.unobserve(block);
    if (animate) {
      block.classList.add('reveal-in');
      block.addEventListener('transitionend', (event) => {
        if (event.target.parentElement === block) block.classList.remove('reveal-in');
      });
    }
    block.classList.remove('reveal-wait');
  };
  const observer = new IntersectionObserver((entries) => {
    // Блок, який уже проминули (швидка прокрутка), показуємо без анімації.
    for (const entry of entries) {
      if (entry.isIntersecting) show(entry.target, true);
      else if (entry.boundingClientRect.bottom < 0) show(entry.target, false);
    }
  });

  // Перехід за якорем показує блок одразу.
  const showTarget = (hash) => {
    const target = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!target) return;
    for (const block of [...waiting]) if (block.contains(target) || target.contains(block)) show(block, false);
  };

  for (const block of document.querySelectorAll('[data-reveal]')) {
    if (block.getBoundingClientRect().top <= innerHeight) continue;
    block.classList.add('reveal-wait');
    waiting.add(block);
    observer.observe(block);
  }
  showTarget(location.hash);
  addEventListener('hashchange', () => showTarget(location.hash));
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href*="#"]');
    if (link) showTarget(new URL(link.href).hash);
  }, true);
  // Фокус клавіатури в блоці показує його без анімації.
  document.addEventListener('focusin', (event) => {
    for (const block of [...waiting]) if (block.contains(event.target)) show(block, false);
  });
}
