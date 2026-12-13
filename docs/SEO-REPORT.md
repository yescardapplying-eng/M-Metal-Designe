# SEO Report — M Metal Design

## Keyword Mapping
| Page | Primary Topic | Search Intent |
|---|---|---|
| `/` | Metal home décor manufacturer Ahmedabad | Commercial |
| `/about/` | M Metal Design company information | Brand / Navigational |
| `/collections/` | Decorative metal product collections | Commercial |
| `/architectural-metalwork/` | Architectural metalwork Ahmedabad | Commercial |
| `/custom-metalwork/` | Custom metalwork Ahmedabad (`noindex` until confirmed) | Transactional (conditional) |
| `/materials-finishes/` | Steel, brass, copper, aluminium for interiors | Informational / Commercial |
| `/projects/` | Metalwork gallery & conceptual design inspiration | Commercial investigation |
| `/blogs/` | Metal décor & interior design guides (6 expanded articles) | Informational |
| `/contact/` | Contact M Metal Design Ahmedabad | Navigational |
| `/faq/` | Metal product & manufacturing enquiries | Informational |

## Domain, Canonical & Indexability Configuration
- `astro.config.mjs`, `src/data/site.ts`, `src/layouts/BaseLayout.astro`, `src/pages/robots.txt.ts`, and `src/pages/sitemap.xml.ts` read `PUBLIC_SITE_URL`.
- **Preview Safety**: When `PUBLIC_SITE_URL` is unset, `robots.txt` outputs `Disallow: /`, pages include `<meta name="robots" content="noindex, nofollow" />`, and no unconfirmed canonical URL is emitted.
- **Production Launch**: Set `PUBLIC_SITE_URL=https://your-confirmed-domain.com` and run `npm run build` to activate production canonicals, indexability, `Allow: /`, and the `sitemap.xml` URL.
- **Demo Isolation**: `/custom-metalwork/`, proposed category templates, sample product templates, and `/404/` retain `noindex` and are excluded from `sitemap.xml`.

## Structured Data & Social Metadata
- JSON-LD: `Organization`, `WebSite`, `BreadcrumbList`, and `BlogPosting` (only verified business fields included).
- Social preview image: `public/brand/og-default.jpg` (`1200x630`).
