import type { APIRoute } from 'astro';

// Only the file names are used, so the pages are never imported.
const pages = import.meta.glob('./**/*.astro');

export const GET: APIRoute = ({ site }) => {
  const urls = Object.keys(pages)
    .filter((file) => file !== './404.astro')
    .map((file) => {
      if (file.includes('[')) throw new Error(`The sitemap cannot list the dynamic route ${file}`);
      const path = file.slice(1, -'.astro'.length).replace(/\/index$/, '');
      return new URL(`${path}/`, site).href;
    })
    .sort();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
