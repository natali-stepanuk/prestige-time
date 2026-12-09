// Спільне для руху: тривалості й криві беремо з токенів; «reduce» вимикає анімацію.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

export function play(element, keyframes, duration, easing) {
  if (reduced.matches || !element.animate) return null;
  const styles = getComputedStyle(document.documentElement);
  const time = styles.getPropertyValue(`--duration-${duration}`).trim();
  return element.animate(keyframes, {
    duration: parseFloat(time) * (time.endsWith('ms') ? 1 : 1000),
    easing: styles.getPropertyValue(`--ease-${easing}`).trim(),
  });
}
