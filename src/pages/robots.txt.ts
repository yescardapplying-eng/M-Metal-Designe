import type { APIRoute } from 'astro';
import { siteConfig } from '../data/site';

export const GET: APIRoute = () => {
  if (!siteConfig.domainConfirmed || !siteConfig.domain) {
    // Staging/preview mode: prevent accidental indexing until production domain is set via PUBLIC_SITE_URL
    return new Response(
      `User-agent: *\nDisallow: /\n\n# Set PUBLIC_SITE_URL at build time to enable production indexing and sitemap URL.\n`,
      { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
    );
  }

  return new Response(
    `User-agent: *\nAllow: /\n\nSitemap: ${siteConfig.domain}/sitemap.xml\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
  );
};
