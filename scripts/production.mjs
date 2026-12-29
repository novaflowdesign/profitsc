// Po `astro build` dla produkcji: kontrola, pliki serwera, .htaccess z CSP, paczka ZIP.
// Nieudana kontrola = kod wyjścia 1 i brak paczki (działająca wersja na serwerze zostaje).
// PROFIT_DRAFT=1: tylko do testów lokalnych. Pokazuje problemy, ale nie tworzy ZIP.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const server = path.join(root, 'server');
const draft = process.env.PROFIT_DRAFT === '1';
const problems = [];

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  return e.isDirectory() ? walk(p) : [p];
});
const rel = (p) => path.relative(dist, p);
const files = walk(dist);
const html = files.filter((f) => f.endsWith('.html'));

// 1. Znaczniki braków w gotowej stronie
for (const f of files.filter((f) => /\.(html|xml|txt|json)$/.test(f))) {
  const n = (fs.readFileSync(f, 'utf8').match(/\[DO UZUPEŁNIENIA/g) || []).length;
  if (n) problems.push(`${rel(f)}: ${n}× [DO UZUPEŁNIENIA]`);
}

// 2. Realizacje bez zgody klienta
const realDir = path.join(root, 'src/content/realizacje');
for (const d of fs.readdirSync(realDir)) {
  const md = path.join(realDir, d, 'index.md');
  if (fs.existsSync(md) && !/^zgodaKlienta:\s*true\s*$/m.test(fs.readFileSync(md, 'utf8'))) problems.push(`realizacja ${d}: brak zgodaKlienta: true`);
}

// 3. Pozostałości podglądu
for (const f of html) {
  const s = fs.readFileSync(f, 'utf8');
  const allowedNoindex = /(^|\/)(404\.html|dziekujemy\/index\.html)$/.test(rel(f));
  if (s.includes('noindex') && !allowedNoindex) problems.push(`${rel(f)}: noindex na stronie produkcyjnej`);
  if (s.includes('/profitsc/') || s.includes('github.io')) problems.push(`${rel(f)}: adres z podglądu`);
}
if (!fs.existsSync(path.join(dist, 'sitemap.xml'))) problems.push('brak sitemap.xml');

if (problems.length) {
  console.error(`\n✗ Kontrola produkcyjna: ${problems.length} problem(ów)\n  ${problems.join('\n  ')}`);
  if (!draft) {
    console.error('\nPaczka NIE została utworzona.\n');
    process.exit(1);
  }
  console.error('\nPROFIT_DRAFT=1: kontynuuję bez paczki ZIP (tylko do testów).\n');
}

// 4. Pliki serwera (bez przykładowej konfiguracji: hasła tworzy się ręcznie poza public_html)
const copy = (from, to) => { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(from, to); };
for (const f of ['formularz.php', 'altcha.php']) copy(path.join(server, f), path.join(dist, f));
for (const f of walk(path.join(server, '_lib'))) copy(f, path.join(dist, '_lib', path.relative(path.join(server, '_lib'), f)));

// 5. CSP: skróty SHA-256 wszystkich skryptów osadzonych w HTML (bez 'unsafe-inline' dla skryptów)
const hashes = new Set();
for (const f of html) {
  const s = fs.readFileSync(f, 'utf8');
  for (const m of s.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/type="application\/ld\+json"/.test(m[1])) continue;
    hashes.add(`'sha256-${crypto.createHash('sha256').update(m[2], 'utf8').digest('base64')}'`);
  }
}
const google = {
  script: 'https://www.googletagmanager.com https://*.googletagmanager.com https://googleads.g.doubleclick.net https://www.googleadservices.com https://www.google.com',
  img: 'https://*.google-analytics.com https://*.googletagmanager.com https://googleads.g.doubleclick.net https://*.g.doubleclick.net https://www.google.com https://www.google.pl',
  connect: 'https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.g.doubleclick.net https://www.google.com https://www.google.pl https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net',
  frame: 'https://td.doubleclick.net https://www.googletagmanager.com',
};
const csp = [
  "default-src 'self'",
  `script-src 'self' ${[...hashes].join(' ')} ${google.script}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: ${google.img}`,
  "font-src 'self'",
  `connect-src 'self' ${google.connect}`,
  `frame-src ${google.frame}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ');
const htaccess = fs.readFileSync(path.join(server, 'htaccess.template'), 'utf8').replace('{{CSP}}', csp);
fs.writeFileSync(path.join(dist, '.htaccess'), htaccess);
console.log(`✓ .htaccess (CSP: ${hashes.size} skrótów skryptów), formularz.php, altcha.php, _lib/`);

// 6. Paczka ZIP: zawartość public_html
if (!draft) {
  const out = path.join(root, 'release');
  fs.mkdirSync(out, { recursive: true });
  const stamp = new Date().toISOString().slice(0, 16).replace(/[-:]/g, '').replace('T', '-');
  const zip = path.join(out, `profit-sc-public_html-${stamp}.zip`);
  execFileSync('zip', ['-r', '-X', '-q', zip, '.'], { cwd: dist });
  console.log(`✓ Paczka: ${path.relative(root, zip)} (${(fs.statSync(zip).size / 1048576).toFixed(1)} MB)`);
}
