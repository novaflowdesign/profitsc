import type { APIRoute } from 'astro';
import { isProduction } from '../lib/site';

export const GET: APIRoute = ({ site }) => {
  const body = isProduction
    ? `User-agent: *\nAllow: /\nDisallow: /formularz.php\nDisallow: /altcha.php\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`
    : // Podgląd: noindex w meta; robots.txt nie blokuje, żeby roboty mogły ten noindex zobaczyć.
      'User-agent: *\nAllow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
