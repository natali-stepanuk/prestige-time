// Лише коли задано домен (astro.config.mjs). 16 адрес: без 404.
import { models, path } from '../lib/site.js';

export function GET({ site }) {
  const routes = ['/', '/collection', ...models.map(({ slug }) => `/collection/${slug}`)];
  const urls = ['uk', 'en'].flatMap((lang) => routes.map((route) => new URL(path(lang, route), site).href));
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
