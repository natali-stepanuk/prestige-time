import { play } from './motion.js';

// Галерея: мініатюри, свайп вбудованим прокручуванням, хотспоти.
for (const gallery of document.querySelectorAll('[data-gallery]')) {
  const viewport = gallery.querySelector('[data-viewport]');
  const slides = [...gallery.querySelectorAll('[data-slide]')];
  const thumbs = [...gallery.querySelectorAll('[data-thumb]')];

  const mark = (index) => {
    slides.forEach((slide, i) => { slide.inert = i !== index; });
    thumbs.forEach((thumb, i) => {
      if (i === index) thumb.setAttribute('aria-current', 'true');
      else thumb.removeAttribute('aria-current');
    });
    for (const spot of gallery.querySelectorAll('[data-hotspot]')) spot.setAttribute('aria-expanded', 'false');
  };

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.6) mark(slides.indexOf(entry.target));
    }
  }, { root: viewport, threshold: 0.6 });
  slides.forEach((slide) => observer.observe(slide));

  for (const thumb of thumbs) {
    thumb.addEventListener('click', () => {
      const index = Number(thumb.dataset.thumb);
      const changed = slides[index].inert;
      mark(index);
      viewport.scrollTo({ left: slides[index].offsetLeft - slides[0].offsetLeft, behavior: 'instant' });
      // M8: заміна фото прозорістю (свайп веде браузер).
      if (changed) play(slides[index], [{ opacity: 0 }, { opacity: 1 }], 'base', 'standard');
    });
  }

  for (const spot of gallery.querySelectorAll('[data-hotspot]')) {
    spot.addEventListener('click', () => {
      const open = spot.getAttribute('aria-expanded') !== 'true';
      for (const other of gallery.querySelectorAll('[data-hotspot]')) other.setAttribute('aria-expanded', 'false');
      spot.setAttribute('aria-expanded', String(open));
      spot.classList.toggle('is-dismissed', !open);
    });
    spot.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      spot.setAttribute('aria-expanded', 'false');
      spot.classList.add('is-dismissed');
    });
    for (const type of ['blur', 'pointerleave']) spot.addEventListener(type, () => spot.classList.remove('is-dismissed'));
  }
}
