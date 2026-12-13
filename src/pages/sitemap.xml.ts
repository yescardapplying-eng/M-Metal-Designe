import type { APIRoute } from 'astro';
import { siteConfig } from '../data/site';
import { blogArticles } from '../data/blogs';

// Only include approved, indexable routes (excludes /custom-metalwork/, demonstration categories/products, and /404/).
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
  if (!siteConfig.domainConfirmed || !siteConfig.domain) {
    // Preview safety: do not emit localhost or unconfirmed production URLs in sitemap.xml
    const emptyXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>`;
    return new Response(emptyXml, {
      headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    });
  }

  const baseOrigin = siteConfig.domain;
  const entries = [
    ...staticRoutes.map((route) => ({
      loc: new URL(route, baseOrigin).toString(),
    })),
    ...blogArticles.map((post) => ({
      loc: new URL(`/blogs/${post.slug}/`, baseOrigin).toString(),
      lastmod: post.publishedDate,
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map((e) =>
    e.lastmod
      ? `  <url><loc>${e.loc}</loc><lastmod>${e.lastmod}</lastmod></url>`
      : `  <url><loc>${e.loc}</loc></url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
