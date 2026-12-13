import heroDesktopImg from '../assets/images/metal-home-decor-interior-hero.jpg';
import brassImg from '../assets/images/brushed-brass-material-texture.jpg';
import mirrorsImg from '../assets/images/decorative-brass-mirror-frame.jpg';
import partitionsImg from '../assets/images/architectural-metal-partition-screen.jpg';
import decorImg from '../assets/images/copper-brass-decorative-home-decor.jpg';
import shelvingImg from '../assets/images/interior-architectural-metal-shelving.jpg';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  publishedDate: string;
  readTime: string;
  author: string;
  coverImage: ImageMetadata;
  coverAlt: string;
  sections: BlogSection[];
  relatedLinks: { label: string; href: string }[];
}

export const blogArticles: BlogArticle[] = [
  {
    slug: 'decorative-metal-products-modern-interiors',
    title: 'How Decorative Metal Products Elevate Modern Home Interiors',
    category: 'Metal Home Décor',
    excerpt:
      'Discover how thoughtfully placed metal accents, mirrors, and architectural details introduce warmth, contrast, and structure to contemporary living spaces.',
    publishedDate: '2026-11-18',
    readTime: '4 min read',
    author: 'M Metal Design Editorial',
    coverImage: heroDesktopImg,
    coverAlt: 'Contemporary living room featuring an arched brass-toned metal mirror.',
    sections: [
      {
        heading: 'Balancing Warmth and Architectural Structure',
        paragraphs: [
          'Modern interiors often rely on calm, neutral palettes—limewash walls, natural stone, and timber flooring. Within these quiet backdrops, decorative metal products provide crisp edges and subtle light reflection that keep a room from feeling flat.',
          'Rather than overwhelming a space with heavy ornamentation, a single well-proportioned metal mirror frame or sculptural tabletop piece can anchor an entire wall or console.',
        ],
      },
      {
        heading: 'Creating Natural Focal Points',
        paragraphs: [
          'In entryways and living rooms, metal-framed mirrors and geometric wall accents naturally draw the eye. Positioned near windows or warm architectural lighting, brushed brass and copper tones catch daylight softly without harsh glare.',
        ],
        bullets: [
          'Use tall arched or slim rectangular mirror frames to visually heighten compact foyers.',
          'Pair matte blackened steel shelving with warm wood or travertine for balanced contrast.',
          'Keep surrounding wall space uncluttered so the metalwork silhouette remains clear.',
        ],
      },
      {
        heading: 'Coordinating Materials Across a Room',
        paragraphs: [
          'A cohesive interior rarely mixes too many competing finishes. Selecting one primary metal tone—such as warm brass or understated steel—and echoing it across mirror frames, cabinet hardware, and decorative trays creates a calm, intentional aesthetic.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Explore Metal Collections', href: '/collections/' },
      { label: 'Materials & Finishes Guide', href: '/materials-finishes/' },
    ],
  },
  {
    slug: 'brass-steel-copper-aluminium-interior-design',
    title: 'Brass vs Steel vs Copper vs Aluminium for Interior Design',
    category: 'Material Guides',
    excerpt:
      'A practical comparison of four foundational interior metals—exploring their visual character, common applications, and care considerations.',
    publishedDate: '2026-11-22',
    readTime: '5 min read',
    author: 'M Metal Design Editorial',
    coverImage: brassImg,
    coverAlt: 'Close-up of a satin-brushed brass metal surface.',
    sections: [
      {
        heading: 'Understanding Each Material’s Visual Character',
        paragraphs: [
          'Choosing between steel, brass, copper, and aluminium starts with the mood of the interior. Each metal brings a distinct colour temperature, surface grain, and presence.',
        ],
        bullets: [
          'Steel: Clean, contemporary, and architectural; works well in brushed silver or dark blackened tones for frames and shelving.',
          'Brass: Warm golden-champagne character suited to mirror frames, inlays, and refined decorative accents.',
          'Copper: Rich reddish-brown warmth that adds artisanal depth to vessels and statement décor.',
          'Aluminium: Lightweight and versatile, often used for sleek trims and modern framing profiles.',
        ],
      },
      {
        heading: 'Matching Material to Application',
        paragraphs: [
          'Structural framing, open shelving, and partition screens often favour steel or aluminium for clean linear geometry, while decorative tabletop pieces and mirror surrounds frequently highlight the warmth of brass or copper.',
          'It is also helpful to distinguish between solid base metals and surface finishes, as care routines and visual aging differ depending on how a piece is finished.',
        ],
      },
      {
        heading: 'Practical Maintenance Considerations',
        paragraphs: [
          'Before finalizing a material, consider humidity levels, frequent touch points, and routine cleaning habits. Soft microfibre cloths and non-abrasive care help preserve surface appearance across all four metals.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'View Materials & Finishes', href: '/materials-finishes/' },
      { label: 'Architectural Metalwork', href: '/architectural-metalwork/' },
    ],
  },
  {
    slug: 'choose-designer-metal-mirror',
    title: 'How to Choose a Designer Metal Mirror for Your Home',
    category: 'Buying Guides',
    excerpt:
      'From proportion and silhouette to frame finish and placement, here is what to consider when selecting a metal-framed mirror.',
    publishedDate: '2026-11-28',
    readTime: '4 min read',
    author: 'M Metal Design Editorial',
    coverImage: mirrorsImg,
    coverAlt: 'Arched brass-toned metal mirror frame on a textured sand wall.',
    sections: [
      {
        heading: 'Proportion and Silhouette',
        paragraphs: [
          'A mirror should feel scaled to the furniture or wall beneath it. Above a console table or vanity, aim for a mirror width that sits comfortably within two-thirds to three-quarters of the console’s width.',
          'Arched silhouettes soften angular rooms, while crisp rectangular frames reinforce clean architectural lines.',
        ],
      },
      {
        heading: 'Selecting the Right Frame Finish',
        paragraphs: [
          'Warm brass-toned frames pair effortlessly with cream plaster, oak, and travertine. Darker steel-toned frames bring definition to bright white walls and minimalist spaces.',
        ],
      },
      {
        heading: 'Placement and Lighting',
        paragraphs: [
          'Positioning a mirror perpendicular to a window—or opposite a soft-lit focal wall—maximizes natural daylight without creating uncomfortable glare. Always verify wall-mounting requirements based on the mirror’s overall weight and wall type.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Designer Mirrors & Frames', href: '/collections/designer-mirrors-frames/' },
      { label: 'Contact Us on WhatsApp', href: '/contact/' },
    ],
  },
  {
    slug: 'decorative-metal-partitions-interior-design',
    title: 'Decorative Metal Partitions in Contemporary Interior Design',
    category: 'Architectural Metalwork',
    excerpt:
      'How open-frame metal partitions define living and dining zones while preserving natural light and visual flow.',
    publishedDate: '2026-12-02',
    readTime: '4 min read',
    author: 'M Metal Design Editorial',
    coverImage: partitionsImg,
    coverAlt: 'Open geometric metal partition screen dividing a living and dining area.',
    sections: [
      {
        heading: 'Zoning Without Closing Off Space',
        paragraphs: [
          'Open-plan homes benefit from subtle spatial boundaries—such as separating an entryway from a living room or framing a dining alcove. Unlike solid masonry walls, decorative metal partitions create definition while allowing daylight and air to pass freely.',
        ],
      },
      {
        heading: 'Pattern Density and Sightlines',
        paragraphs: [
          'Vertical linear bars and open geometric grids offer a lighter, more timeless architectural feel than overly dense motifs. When planning a partition, consider how much privacy versus openness you want from key seating angles.',
        ],
      },
      {
        heading: 'Planning Dimensions Early',
        paragraphs: [
          'Measuring floor-to-ceiling heights, skirting details, and adjacent furniture clearances early in the interior planning stage helps ensure a clean, integrated fit.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Metal Partitions Collection', href: '/collections/metal-partitions/' },
      { label: 'Architectural Metalwork', href: '/architectural-metalwork/' },
    ],
  },
  {
    slug: 'brass-copper-home-decor-care',
    title: 'How to Care for Brass and Copper Home Décor',
    category: 'Care & Maintenance',
    excerpt:
      'Simple, safe habits to keep lacquered, plated, and unfinished brass and copper accents looking their best.',
    publishedDate: '2026-12-06',
    readTime: '4 min read',
    author: 'M Metal Design Editorial',
    coverImage: decorImg,
    coverAlt: 'Copper-toned vessel and brushed brass tray on dark stone.',
    sections: [
      {
        heading: 'Know Your Surface Finish First',
        paragraphs: [
          'Before cleaning any brass or copper piece, check whether the surface is lacquered, plated, or unfinished. Lacquered and plated finishes have a thin protective layer that can be damaged by abrasive polishes.',
        ],
      },
      {
        heading: 'Gentle Routine Cleaning',
        paragraphs: [
          'For everyday care, dust with a dry, soft microfibre cloth. If fingerprints or light marks appear, wipe gently with a slightly damp cloth and dry immediately so moisture does not linger.',
        ],
        bullets: [
          'Avoid acidic, ammonia-based, or abrasive household cleaners on coated surfaces.',
          'Keep decorative vessels dry inside unless specifically lined for water.',
          'Follow any manufacturer-specific care guidance provided with your product.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Decorative Metal Items', href: '/collections/decorative-metal-items/' },
      { label: 'Materials & Finishes', href: '/materials-finishes/' },
    ],
  },
  {
    slug: 'custom-metalwork-buying-guide',
    title: 'What to Consider Before Ordering Custom Metalwork',
    category: 'Buying Guides',
    excerpt:
      'A practical checklist—from reference images and dimensions to material selection and delivery discussions—before starting a custom metal project.',
    publishedDate: '2026-12-10',
    readTime: '5 min read',
    author: 'M Metal Design Editorial',
    coverImage: shelvingImg,
    coverAlt: 'Minimalist blackened steel and brass open shelving unit.',
    sections: [
      {
        heading: '1. Gather Clear Reference Images and Sketches',
        paragraphs: [
          'Sharing clear inspiration photographs, elevation sketches, or architectural drawings helps align expectations on proportions, edge profiles, and overall visual style from the very first conversation.',
        ],
      },
      {
        heading: '2. Confirm Dimensions, Material, and Finish',
        paragraphs: [
          'Note exact width, height, and depth requirements, along with where the piece will be placed. Discussing whether you prefer steel, brass, copper, or aluminium—and which surface finish suits your interior—helps clarify feasibility and pricing.',
        ],
      },
      {
        heading: '3. Discuss Quantity, Timelines, and Delivery Early',
        paragraphs: [
          'Whether you are enquiring about a single residential statement piece or multiple units for an interior project, confirm quantities, lead times, and delivery or installation arrangements directly before finalizing.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Custom Metalwork Overview', href: '/custom-metalwork/' },
      { label: 'Connect on WhatsApp', href: '/contact/' },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return blogArticles.find((b) => b.slug === slug);
}
