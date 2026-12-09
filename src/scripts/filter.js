for (const filter of document.querySelectorAll('[data-filter]')) {
  filter.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-value]');
    if (!button) return;
    for (const other of filter.querySelectorAll('button[data-value]')) {
      other.setAttribute('aria-pressed', String(other === button));
    }
    filter.dispatchEvent(new CustomEvent('filterchange', { bubbles: true, detail: button.dataset.value }));
  });
}
