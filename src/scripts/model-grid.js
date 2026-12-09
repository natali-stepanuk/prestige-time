import { play } from './motion.js';

for (const grid of document.querySelectorAll('[data-model-grid]')) {
  const forms = JSON.parse(grid.dataset.count);
  const rules = new Intl.PluralRules(grid.dataset.lang);
  const filter = grid.querySelector('[data-filter]');
  const empty = grid.querySelector('.empty-state');

  const apply = (value) => {
    let visible = 0;
    for (const card of grid.querySelectorAll('[data-model-card]')) {
      const match = value === 'all' || card.dataset.for.split(' ').includes(value);
      card.parentElement.hidden = !match;
      if (match) visible += 1;
    }
    grid.querySelector('[data-count-text]').textContent = forms[rules.select(visible)].replace('{n}', String(visible));
    empty.hidden = visible > 0;
  };

  filter.addEventListener('filterchange', (event) => {
    apply(event.detail);
    // M6: нова видача проявляється, позиції не «літають».
    play(grid.querySelector('.cards'), [{ opacity: 0 }, { opacity: 1 }], 'base', 'standard');
    const url = new URL(location.href);
    if (event.detail === 'all') url.searchParams.delete('for');
    else url.searchParams.set('for', event.detail);
    history.replaceState(null, '', url);
  });
  empty.querySelector('[data-show-all]').addEventListener('click', () => {
    filter.querySelector('button[data-value="all"]').click();
  });

  // Невідоме значення ?for= показує «Усі» (06-i18n-rules.md, 2).
  const wanted = new URLSearchParams(location.search).get('for');
  if (wanted === 'him' || wanted === 'her') {
    for (const button of filter.querySelectorAll('button[data-value]')) {
      button.setAttribute('aria-pressed', String(button.dataset.value === wanted));
    }
    apply(wanted);
  }
}
