# QA Report — M Metal Design

## Build Verification
- `npm run build`: **28 HTML/XML/TXT routes built in 2.92s** (`dist/`), **84 WebP image variants** generated via Sharp.

## Verified Bug Fixes (Before -> After)
1. **SVG Icon Sizing (`Icons.astro` + `global.css`)**: Added explicit `width` / `height` HTML attributes and global `.mm-icon` rules, eliminating Astro CSS scoping leakage. Max computed SVG icon size dropped from `189–548px` down to `20–26px`.
2. **Mobile Sticky Bar Height (`ContactBar.astro`)**: Reduced from `141px` (caused by oversized SVGs) to `57px` (`Call Now` + `WhatsApp` with authentic WhatsApp glyph and `20px` icons).
3. **Header Height & Tablet Breakpoint (`Header.astro`)**: Topbar & desktop header height reduced from `173px` to `117px`; mobile/tablet header `69px`; compact drawer activates below `1100px`; optical logo width increased (`178–242px`).
4. **Contact Page Overflow (`contact.astro`)**: Removed conflicting `aspect-ratio: 16/7` + `min-height: 280px` on `.map-frame`, eliminating horizontal overflow (`658px` at `320px` and `660px` at `390px` fixed to `320px` and `390px`).
5. **Hero & Product Layout**: Redesigned homepage hero into an editorial split layout using `<picture>` art direction; updated product detail template with above-the-fold title/CTAs on mobile/tablet and full-screen accessible lightbox.

## Browser & Responsive Test Results (Playwright + Chrome)
- **Tested Viewports**: `320px`, `360px`, `375px`, `390px`, `430px`, `768px`, `820px`, `1024px`, `1280px`, `1440px`, `1920px`.
- **Horizontal Overflow**: `0` pages with horizontal overflow across all tested viewports.
- **Broken Images**: `0` broken images across all tested routes.
- **Interactive Tests**:
  - Mobile drawer opens and dismisses on `Escape`: **Passed**
  - Product detail lightbox opens and dismisses on `Escape`: **Passed**
  - Collections client-side filter: **Passed**
  - `/sitemap.xml` HTTP 200 (excludes demo/noindex routes): **Passed**
  - `/robots.txt` HTTP 200 (preview `Disallow: /` when `PUBLIC_SITE_URL` unset): **Passed**
