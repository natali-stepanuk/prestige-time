const fail = (image) => image.closest('.picture')?.classList.add('is-error');

document.addEventListener('error', (event) => {
  if (event.target instanceof HTMLImageElement) fail(event.target);
}, true);

// Фото, що не завантажилися ще до запуску скрипта.
for (const image of document.querySelectorAll('.picture img')) {
  if (image.complete && !image.naturalWidth && image.currentSrc) {
    image.decode().catch(() => fail(image));
  }
}
