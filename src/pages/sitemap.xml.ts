import type { APIRoute } from 'astro';
import { siteConfig } from '../data/site';
import { blogArticles } from '../data/blogs';

// Only include published, indexable canonical URLs.
// Excludes: /custom-metalwork/ (noindex), demonstration categories/products (noindex), /404/.
const staticRoutes = [
  '/',
  '/about/',
  '/collections/',
  '/architectural-metalwork/',
  '/materials-finishes/',
  '/projects/',
  '/blogs/',
  '/contact/',
  '/faq/',
  '/privacy-policy/',
  '/terms-conditions/',
];

export const GET: APIRoute = () => {
  const urls = [
    ...staticRoutes.map((route) => new URL(route, siteConfig.domain).toString()),
    ...blogArticles.map((post) =>
      new URL(`/blogs/${post.slug}/`, siteConfig.domain).toString()
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
