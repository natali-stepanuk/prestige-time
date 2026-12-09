import { defineConfig } from 'astro/config';

// Каталог станів існує лише в режимі розробки: під час збирання маршрут не додається.
const localCatalog = {
  name: 'local-catalog',
  hooks: {
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command !== 'dev') return;
      injectRoute({ pattern: '/catalog', entrypoint: './src/catalog/uk.astro' });
      injectRoute({ pattern: '/catalog/en', entrypoint: './src/catalog/en.astro' });
      injectRoute({ pattern: '/devices', entrypoint: './src/catalog/devices.astro' });    },
  },
};

// Домен: єдине налаштування — змінна середовища SITE_URL (з'явиться на 8.9).
// Без неї canonical, hreflang, og:url, og:image і sitemap.xml не створюються.
// Для перевірки: `npm run build:seo-test` — умовний домен і окрема папка dist-test/.
const seoTest = process.env.SEO_TEST === '1';
const site = seoTest ? 'https://example.test' : process.env.SITE_URL || undefined;

if (!seoTest && site) {
  const { protocol, hostname } = new URL(site);
  if (protocol !== 'https:' || /(^|\.)(test|example|invalid|localhost|example\.(com|net|org))$/.test(hostname)) {
    throw new Error(`SITE_URL має бути справжньою адресою https, а не умовною: ${site}`);
  }
}

const sitemap = {
  name: 'sitemap',
  hooks: {
    'astro:config:setup': ({ injectRoute }) => {
      if (site) injectRoute({ pattern: '/sitemap.xml', entrypoint: './src/seo/sitemap.xml.js' });
    },
  },
};

export default defineConfig({
  output: 'static',
  site,
  outDir: seoTest ? './dist-test' : './dist',
  // index.astro -> index.html, 404.astro -> 404.html
  build: { format: 'preserve' },
  i18n: {
    defaultLocale: 'uk',
    locales: ['uk', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  devToolbar: { enabled: false },
  integrations: [localCatalog, sitemap],
});
