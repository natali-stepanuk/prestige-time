// Друге фото (на зап'ясті) лише там, де є наведення, і лише коли знадобилось.
const canHover = matchMedia('(hover: hover) and (pointer: fine)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

for (const media of document.querySelectorAll('.card-media')) {
  media.closest('.card')?.addEventListener('pointerenter', () => {
    if (!canHover.matches || reduced.matches || media.querySelector('.card-second')) return;
    const wrap = document.createElement('span');
    wrap.className = 'card-second';
    const picture = document.createElement('picture');
    picture.className = 'picture';
    for (const format of ['avif', 'webp']) {
      const source = document.createElement('source');
      source.type = `image/${format}`;
      source.sizes = media.dataset.hoverSizes;
      source.srcset = format === 'avif' ? media.dataset.hoverAvif : media.dataset.hoverWebp;
      picture.append(source);
    }
    const image = document.createElement('img');
    image.alt = '';
    image.style.cssText = 'display:block;width:100%;height:100%;object-fit:cover';
    image.addEventListener('load', () => wrap.classList.add('is-ready'));
    picture.append(image);
    wrap.append(picture);
    media.append(wrap);
    image.src = media.dataset.hoverSrc;
  });
}
