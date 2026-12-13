# Design System — M Metal Design

## Approved Colour Palette
- **Warm Ivory:** `#F5F1E8` (primary light background)
- **Brass Gold:** `#B49A6C` (dividers, accents, selected CTAs)
- **Copper Brown:** `#846048` (overlines, secondary labels)
- **Charcoal Black:** `#1C1C1C` (primary text, dark editorial sections, footer)
- **Pure White:** `#FFFFFF` (cards, elevated surfaces)
- **Supporting Neutrals:** Soft Sand `#E8DED0`, Warm Border `#D9CEBC`, Primary Body `#35312E`, Secondary `#625C55`, Muted `#FAF8F3`
- **Functional WhatsApp:** `#087B54` (accessible dark WhatsApp green)

## Typography
- **Display / Headings:** Cormorant Garamond (400, 500, 600)
- **Body / UI:** Manrope (400, 500, 600)
- **Fluid Scale:** Implemented via `clamp()` in `src/styles/tokens.css`.

## Layout & Spacing
- Max container width: `1380px`
- Fluid horizontal gutters: `18px` to `72px`
- Fluid section spacing: `48px` to `112px`

## Animations
- Restrained `IntersectionObserver` scroll reveals (`[data-reveal]`)
- Subtle card image hover zoom (`1.04`)
- Full `prefers-reduced-motion` support
