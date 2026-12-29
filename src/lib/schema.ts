// Dane strukturalne JSON-LD dla podstron. LocalBusiness jest w Base.astro (id `#firma`).
import { href } from './url';

export interface Crumb { label: string; path: string }

const abs = (site: URL | undefined, path: string) => new URL(href(path), site).href;

export function breadcrumbSchema(site: URL | undefined, crumbs: Crumb[]) {
  const all = [{ label: 'Strona główna', path: '/' }, ...crumbs];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, item: abs(site, c.path) })),
  };
}

export function serviceSchema(site: URL | undefined, o: { name: string; description: string; path: string; serviceType: string; area: 'lokalnie' | 'polska' }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: o.name,
    description: o.description,
    serviceType: o.serviceType,
    url: abs(site, o.path),
    provider: { '@id': `${abs(site, '/')}#firma` },
    areaServed: o.area === 'polska'
      ? [{ '@type': 'Country', name: 'Polska' }]
      : [{ '@type': 'City', name: 'Chrzanów' }, { '@type': 'AdministrativeArea', name: 'małopolskie' }, { '@type': 'AdministrativeArea', name: 'śląskie' }],
  };
}
