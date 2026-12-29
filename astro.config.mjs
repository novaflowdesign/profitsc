import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// BUILD_TARGET=preview    → GitHub Pages (noindex, bez PHP i analityki)
// BUILD_TARGET=production → Zenbox (domena klienta, base "/")
const target = process.env.BUILD_TARGET === 'production' ? 'production' : 'preview';
const isProd = target === 'production';

const base = isProd ? '/' : '/profitsc/';

export default defineConfig({
  site: isProd ? 'https://profit-sc.eu' : 'https://novaflowdesign.github.io',
  base,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  vite: {
    plugins: [tailwindcss()],
    define: { 'import.meta.env.PUBLIC_TARGET': JSON.stringify(target) },
  },
});
