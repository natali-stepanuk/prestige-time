// Демонстраційна форма консультації. Жодних мережевих запитів і збереження даних.
import { setMarkedText } from '../lib/names.js';

const dialog = document.querySelector('dialog[data-modal]');

if (dialog) {
  const strings = JSON.parse(dialog.querySelector('[data-strings]').textContent);
  const rules = new Intl.PluralRules(strings.lang);
  const form = dialog.querySelector('form');
  const $ = (selector) => dialog.querySelector(selector);
  const field = (name) => form.querySelector(`[name="${name}"]`);
  const method = () => field('method').value;
  const summary = $('[data-summary]');
  const submit = $('[data-submit]');
  const toggle = $('[data-more-toggle]');
  const more = $('[data-more]');
  const status = $('[data-status]');
  const closers = () => dialog.querySelectorAll('.consult-close');
  // Помилку надсилання можна викликати лише локально: ?test=send-error (02-states.md, 1.1).
  let failOnce = import.meta.env.DEV && new URLSearchParams(location.search).get('test') === 'send-error';
  let opener = null;
  let sending = false;
  let timer = 0;
  let view = 'form';
  let summaryShown = false;

  const visible = (element) => element?.isConnected && element.getClientRects().length > 0;

  function setView(name) {
    view = name;
    for (const section of dialog.querySelectorAll('[data-view]')) section.hidden = section.dataset.view !== name;
    $('[data-title="form"]').hidden = name !== 'form';
    dialog.setAttribute('aria-labelledby', $(`[data-title="${name}"]`).id);
  }

  function setMore(open) {
    toggle.setAttribute('aria-expanded', String(open));
    more.hidden = !open;
  }

  function setError(name, message) {
    const control = field(name);
    const box = control.closest('[data-field]');
    control.toggleAttribute('aria-invalid', false);
    if (message) control.setAttribute('aria-invalid', 'true');
    box.querySelector('[data-error-text]').textContent = message;
    box.querySelector('[data-error-icon]').hidden = !message;
  }

  const phone = (value) => /^\+?[\d\s()-]+$/.test(value) && value.replace(/\D/g, '').length >= 9 && value.replace(/\D/g, '').length <= 15;

  function check(name) {
    const value = field(name).value.trim();
    if (name === 'name') return value.length >= 2 ? '' : strings.errors.name;
    if (name === 'model') return value ? '' : strings.errors.model;
    if (name === 'comment') return value.length <= 300 ? '' : strings.errors.comment;
    if (!value) return strings.errors.contactEmpty;
    const kind = method();
    const valid =
      kind === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
      : kind === 'telegram' ? /^@[A-Za-z0-9_]{5,32}$/.test(value) || phone(value)
      : phone(value);
    return valid ? '' : strings.contact[kind].error;
  }

  const names = ['name', 'contact', 'model', 'comment'];

  function updateSummary() {
    const count = names.filter((name) => field(name).hasAttribute('aria-invalid')).length;
    if (!summaryShown || !count) {
      summary.textContent = '';
      return;
    }
    summary.textContent = strings.errors.summary[rules.select(count)].replace('{n}', String(count));
  }

  function validateAll() {
    let first = null;
    for (const name of names) {
      const message = check(name);
      setError(name, message);
      if (message && !first) first = field(name);
    }
    summaryShown = Boolean(first);
    updateSummary();
    if (first) {
      // Блок розгортається, якщо помилка є всередині, навіть коли вона не перша.
      if (more.querySelector('[aria-invalid="true"]')) setMore(true);
      first.focus();
    }
    return !first;
  }

  function updateContact() {
    const kind = method();
    const input = field('contact');
    const box = input.closest('[data-field]');
    box.querySelector('[data-label]').textContent = strings.contact[kind].label;
    input.placeholder = strings.contact[kind].placeholder;
    input.type = kind === 'email' ? 'email' : kind === 'telegram' ? 'text' : 'tel';
    input.autocomplete = kind === 'email' ? 'email' : kind === 'telegram' ? 'off' : 'tel';
    setError('contact', '');
    updateSummary();
  }

  function updateCounter() {
    $('[data-counter]').textContent = strings.counter.replace('{n}', String(field('comment').value.length));
  }

  function reset() {
    form.reset();
    for (const name of names) setError(name, '');
    summaryShown = false;
    updateSummary();
    updateContact();
    updateCounter();
    setMore(false);
    status.textContent = '';
  }

  function setSending(value) {
    sending = value;
    form.querySelector('.fields').disabled = value;
    for (const button of closers()) button.disabled = value;
    submit.setAttribute('aria-busy', String(value));
    submit.setAttribute('aria-disabled', String(value));
    submit.replaceChildren();
    if (value) {
      const spinner = document.createElement('span');
      spinner.className = 'spinner';
      spinner.setAttribute('aria-hidden', 'true');
      submit.append(spinner, strings.sending);
      status.textContent = strings.sending;
    } else {
      submit.append(strings.submit);
    }
  }

  function send() {
    const label = field('model').selectedOptions[0].textContent.trim();
    const way = field('method').selectedOptions[0].textContent.trim();
    setSending(true);
    submit.focus();
    timer = setTimeout(() => {
      setSending(false);
      if (failOnce) {
        failOnce = false;
        setView('failure');
        status.textContent = strings.failure;
      } else {
        setMarkedText($('[data-choice]'), strings.choice.replace('{model}', label).replace('{method}', way));
        setView('success');
        status.textContent = strings.announce;
      }
      $(`[data-title="${view}"]`).focus();
    }, 1200);
  }

  function open(trigger) {
    const menu = document.querySelector('dialog[data-menu]');
    if (trigger.hasAttribute('data-from-menu') && menu?.open) {
      menu.close();
      opener = document.querySelector('[data-menu-open]');
    } else {
      opener = trigger;
    }
    if (view === 'success') reset();
    setView('form');
    field('model').value = trigger.dataset.model || 'undecided';
    setError('model', '');
    dialog.showModal();
    $('[data-title="form"]').focus();
  }

  function close() {
    if (!sending) dialog.close();
  }

  dialog.addEventListener('close', () => {
    clearTimeout(timer);
    const fallback = [document.querySelector('[data-header-consult]'), document.querySelector('[data-menu-open]')];
    const target = visible(opener) ? opener : fallback.find(visible);
    target?.focus();
  });

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-consult]');
    if (trigger && !dialog.contains(trigger)) open(trigger);
  });

  for (const button of dialog.querySelectorAll('[data-close]')) button.addEventListener('click', close);

  // Клік на затемнення закриває; перетягування з середини вікна — ні.
  let pressedOutside = false;
  const outside = (event) => {
    const box = dialog.getBoundingClientRect();
    return event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
  };
  dialog.addEventListener('pointerdown', (event) => { pressedOutside = event.target === dialog && outside(event); });
  dialog.addEventListener('click', (event) => {
    if (pressedOutside && event.target === dialog && outside(event)) close();
  });

  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    close();
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== 'Tab') return;
    // Tab ходить по колу всередині вікна.
    const items = [...dialog.querySelectorAll('a[href], button, input, select, textarea')].filter(
      (item) => !item.matches(':disabled') && visible(item),
    );
    const first = items[0];
    const last = items.at(-1);
    if (event.shiftKey && (document.activeElement === first || document.activeElement.hasAttribute('data-title'))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  toggle.addEventListener('click', () => setMore(more.hidden));
  field('method').addEventListener('change', updateContact);
  field('comment').addEventListener('input', updateCounter);

  for (const name of names) {
    const control = field(name);
    control.addEventListener('blur', (event) => {
      // Не показуємо помилку, якщо людина саме закриває вікно.
      if (sending || !dialog.open || event.relatedTarget?.hasAttribute('data-close')) return;
      setError(name, check(name));
      updateSummary();
    });
    control.addEventListener('input', () => {
      if (!control.hasAttribute('aria-invalid')) return;
      setError(name, check(name));
      updateSummary();
    });
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!sending && validateAll()) send();
  });

  $('[data-retry]').addEventListener('click', () => {
    setView('form');
    send();
  });
}
