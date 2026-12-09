// Запуск Astro з вимкненою телеметрією: лише для цього проєкту, без глобальних налаштувань.
// Astro запускаємо тільки через npm-скрипти, а не напряму через `npx astro`.
process.env.ASTRO_TELEMETRY_DISABLED = '1';
// --seo-test: збирання з умовним доменом у dist-test/ (astro.config.mjs).
const flag = process.argv.indexOf('--seo-test');
if (flag > -1) {
  process.argv.splice(flag, 1);
  process.env.SEO_TEST = '1';
}
await import('../node_modules/astro/bin/astro.mjs');
