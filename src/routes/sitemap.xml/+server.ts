import { SITE_URL, navigation } from '#lib/storefront.ts';

export const prerender = true;

const priorities: Record<string, string> = {
  '/': '1.0',
  '/products': '0.9',
  '/our-story': '0.8',
  '/how-it-works': '0.8',
  '/contact': '0.7'
};

export function GET() {
  const urls = navigation
    .map(({ href }) => {
      const loc = href === '/' ? `${SITE_URL}/` : `${SITE_URL}${href}`;
      const priority = priorities[href] ?? '0.7';
      return `  <url>\n    <loc>${loc}</loc>\n    <priority>${priority}</priority>\n  </url>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8'
    }
  });
}
