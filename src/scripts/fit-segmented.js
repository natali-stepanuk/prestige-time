// Якщо сегменти не вміщуються в один ряд (вузький екран, довгий або збільшений текст),
// перемикач стає стовпцем (04-tokens.md, 8.5).
function fit(group) {
  if (!group.parentElement?.clientWidth) return;
  group.classList.remove('is-stacked');
  const tooWide = group.scrollWidth > group.clientWidth + 1 || group.offsetWidth > group.parentElement.clientWidth + 1;
  group.classList.toggle('is-stacked', tooWide);
}

// Стежимо за контейнером і за самими сегментами: їх розширюють збільшені інтервали тексту.
const observer = new ResizeObserver((entries) => {
  const groups = new Set();
  for (const { target } of entries) {
    if (target.classList.contains('segment')) groups.add(target.parentElement);
    else target.querySelectorAll(':scope > [data-fit]').forEach((group) => groups.add(group));
  }
  groups.forEach(fit);
});

for (const group of document.querySelectorAll('[data-fit]')) {
  observer.observe(group.parentElement);
  for (const segment of group.children) observer.observe(segment);
}
const fitAll = () => document.querySelectorAll('[data-fit]').forEach(fit);
document.fonts?.ready.then(fitAll);
// На 360 px змінюються стилі сегментів, навіть коли ширина контейнера та сама.
matchMedia('(max-width: 360px)').addEventListener('change', fitAll);
