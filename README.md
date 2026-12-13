# M Metal Design — Static Website

Premium architectural editorial static website for **M Metal Design** (Ahmedabad, Gujarat, India), built with Astro in static output mode.

## Technology Stack
- **Framework:** Astro 5 (`output: 'static'`)
- **Language:** TypeScript & Semantic HTML5
- **Styling:** Modern CSS with custom properties (`src/styles/tokens.css`, `src/styles/global.css`)
- **Typography:** Self-hosted `@fontsource/cormorant-garamond` & `@fontsource/manrope`
- **Image Optimization:** Build-time Sharp optimization (`astro:assets`)

## Commands
- `npm run dev` — Start local development server
- `npm run build` — Build static HTML output to `dist/`
- `npm run preview` — Preview the production `dist/` build locally
- `npm run check` — Run TypeScript and Astro checks

## Content & Configuration
- Business configuration: `src/data/site.ts`
- Collections & sample products: `src/data/collections.ts`
- Materials: `src/data/materials.ts`
- Gallery inspiration: `src/data/projects.ts`
- Blog articles: `src/data/blogs.ts`
- FAQs: `src/data/faqs.ts`
- Brand assets: `public/brand/`

## Static Deployment
1. Set `PUBLIC_SITE_URL` to the confirmed production domain and run `npm run build`.
2. Upload the generated `dist/` directory to any static host (Cloudflare Pages, Netlify, Vercel static, or Nginx/Apache).
3. Configure HTTPS and map `/404/index.html` (or `/404.html`) as the HTTP 404 error page.
4. Update `public/robots.txt` sitemap URL if the domain changes, then submit `sitemap.xml` in Google Search Console.

Designed & Developed by [NoorWeb.in](https://noorweb.in/).
