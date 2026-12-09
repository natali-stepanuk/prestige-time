// Опис моделі липкий лише тоді, коли весь уміщується під шапкою (07-responsive.md, 5.2).
const info = document.querySelector('[data-sticky-info]');
if (info) {
  const fit = () => {
    const header = document.querySelector('[data-header]')?.offsetHeight ?? 0;
    // Запас 32 px — відступи над і під блоком.
    info.classList.toggle('is-sticky', info.offsetHeight + header + 32 <= window.innerHeight);
  };
  new ResizeObserver(fit).observe(info);
  window.addEventListener('resize', fit);
}
