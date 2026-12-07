import type { APIRoute } from 'astro';

// Lists every static page. Built from the pages folder, so new pages appear without editing this file.
const files = import.meta.glob('./**/*.astro');

export const GET: APIRoute = ({ site }) => {
  const paths = Object.keys(files)
    .map((f) => f.replace(/^\.\//, '').replace(/\.astro$/, '').replace(/index$/, '').replace(/\/$/, ''))
    .filter((p) => !p.includes('['))
    .map((p) => (p === '' ? '/' : `/${p}/`))
    .sort();
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
};
