// Mapa strony: pełna tylko w wersji produkcyjnej (na podglądzie pusta). Pomija /dziekujemy/ i stronę 404 (noindex).
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { services } from '../lib/services';
import { isProduction } from '../lib/site';
import { href } from '../lib/url';

export const GET: APIRoute = async ({ site }) => {
  const realizacje = await getCollection('realizacje');
  const poradniki = await getCollection('poradniki');
  const paths = !isProduction ? [] : [
    '/', '/meble-dla-firm/', '/dom-i-mieszkanie/',
    ...services.map((s) => `/${s.slug}/`),
    '/realizacje/', ...realizacje.map((r) => `/realizacje/${r.id}/`),
    '/poradniki/', ...poradniki.map((p) => `/poradniki/${p.id}/`),
    '/o-firmie/', '/kontakt/', '/polityka-prywatnosci/',
  ];
  const urls = paths.map((p) => `  <url><loc>${new URL(href(p), site).href}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
