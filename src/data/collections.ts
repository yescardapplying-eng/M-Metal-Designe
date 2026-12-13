import mirrorsImg from '../assets/images/collections/collection-designer-mirrors-frames.webp';
import decorImg from '../assets/images/collections/collection-decorative-metal-items.webp';
import wallDecorImg from '../assets/images/collections/collection-metal-wall-decor.webp';
import furnitureImg from '../assets/images/collections/collection-metal-furniture.webp';
import partitionsImg from '../assets/images/collections/collection-metal-partitions.webp';
import interiorMetalImg from '../assets/images/collections/collection-interior-metal-products.webp';

import mirrorMainImg from '../assets/images/products/product-arched-brass-tone-wall-mirror-main.webp';
import mirrorDetailImg from '../assets/images/products/product-arched-brass-tone-wall-mirror-detail.webp';
import mirrorLifestyleImg from '../assets/images/products/product-arched-brass-tone-wall-mirror-lifestyle.webp';

import tabletopMainImg from '../assets/images/products/product-sculptural-tabletop-accent-set-main.webp';
import tabletopDetailImg from '../assets/images/products/product-sculptural-tabletop-accent-set-detail.webp';
import tabletopLifestyleImg from '../assets/images/products/product-sculptural-tabletop-accent-set-lifestyle.webp';

import partitionMainImg from '../assets/images/products/product-vertical-geometric-metal-partition-main.webp';
import partitionDetailImg from '../assets/images/products/product-vertical-geometric-metal-partition-detail.webp';
import partitionLifestyleImg from '../assets/images/products/product-vertical-geometric-metal-partition-lifestyle.webp';

export interface ProductGalleryImage {
  image: ImageMetadata;
  alt: string;
  label: string;
}

export interface ProductItem {
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  shortDescription: string;
  description: string;
  material?: string;
  intendedApplication?: string;
  careInstructions?: string;
  image: ImageMetadata;
  imageAlt: string;
  gallery: ProductGalleryImage[];
  isDemonstration: boolean;
}

export interface CollectionCategory {
  slug: string;
  name: string;
  shortDescription: string;
  intro: string;
  selectionGuidance: string;
  applications: string[];
  image: ImageMetadata;
  imageAlt: string;
  status: 'demonstration' | 'published';
}

export const collections: CollectionCategory[] = [
  {
    slug: 'designer-mirrors-frames',
    name: 'Designer Mirrors & Frames',
    shortDescription:
      'Architectural arched, geometric, and minimalist metal-framed mirrors for entryways, living rooms, and dressing spaces.',
    intro:
      'Metal-framed mirrors bring structure, light reflection, and refined proportion to residential and commercial interiors. From slender arched silhouettes to clean rectangular profiles, metal frames pair naturally with plaster, stone, and wood.',
    selectionGuidance:
      'Consider wall proportions, natural light direction, and surrounding hardware tones when selecting a mirror frame. Larger entryways and console walls often benefit from arched or tall vertical profiles.',
    applications: [
      'Entryway & foyer consoles',
      'Living and dining feature walls',
      'Bedrooms and dressing areas',
      'Powder rooms and vanity spaces',
    ],
    image: mirrorsImg,
    imageAlt: 'Decorative brass-tone framed mirrors displayed in a contemporary neutral interior.',
    status: 'demonstration',
  },
  {
    slug: 'decorative-metal-items',
    name: 'Decorative Metal Items',
    shortDescription:
      'Sculptural vessels, tabletop accents, trays, and refined metal home décor pieces.',
    intro:
      'Thoughtfully proportioned metal décor objects add tactile warmth and visual grounding to consoles, coffee tables, and open shelving. Subtle surface textures in brass, copper, and steel tones complement both minimalist and layered interiors.',
    selectionGuidance:
      'Group decorative metal pieces in odd numbers or pair a single statement vessel with natural stone or ceramic textures for balanced contrast.',
    applications: [
      'Coffee tables and centrepieces',
      'Console and sideboard styling',
      'Open shelving vignettes',
      'Hospitality reception desks',
    ],
    image: decorImg,
    imageAlt: 'Decorative metal vessels, trays, and sculptural home accents arranged on a stone surface.',
    status: 'demonstration',
  },
  {
    slug: 'metal-wall-decor',
    name: 'Metal Wall Décor',
    shortDescription:
      'Geometric wall compositions, relief panels, and architectural wall accents crafted for depth and shadow.',
    intro:
      'Metal wall décor introduces dimensional interest to feature walls without overwhelming a room. Clean geometric compositions interact with daylight and architectural lighting to create subtle, shifting shadows.',
    selectionGuidance:
      'Allow generous negative space around wall-mounted metalwork so the silhouette and shadow lines remain clear and uncluttered.',
    applications: [
      'Living room feature walls',
      'Dining area focal backdrops',
      'Staircase landings',
      'Boutique office lobbies',
    ],
    image: wallDecorImg,
    imageAlt: 'Three-dimensional decorative metal wall art composition in warm metallic tones on an interior wall.',
    status: 'demonstration',
  },
  {
    slug: 'metal-furniture',
    name: 'Metal Furniture',
    shortDescription:
      'Minimalist metal console tables, side tables, and accent frames designed for contemporary spaces.',
    intro:
      'Slender metal profiles allow furniture pieces to feel visually light while maintaining clean architectural presence. Paired with stone, glass, or timber tops, metal frames suit modern living and dining spaces.',
    selectionGuidance:
      'Check clearance and walkway width before selecting console or side table dimensions, especially in compact entryways.',
    applications: [
      'Entryway console tables',
      'Living room side and accent tables',
      'Bedroom bedside frames',
      'Lounge and studio seating areas',
    ],
    image: furnitureImg,
    imageAlt: 'Contemporary metal console and accent furniture with brushed brass-tone framing and stone top.',
    status: 'demonstration',
  },
  {
    slug: 'metal-partitions',
    name: 'Metal Partitions',
    shortDescription:
      'Open geometric metal screens and architectural room dividers that define space without blocking light.',
    intro:
      'Decorative metal partitions offer an elegant way to zone open-plan living and dining areas while preserving visual continuity and natural daylight.',
    selectionGuidance:
      'Select open vertical or geometric patterns when maintaining sightlines and airflow is a priority between adjoining zones.',
    applications: [
      'Living and dining room separation',
      'Foyer privacy screens',
      'Studio and office zoning',
      'Hospitality dining alcoves',
    ],
    image: partitionsImg,
    imageAlt: 'Geometric metal partition screen dividing a modern living and dining interior.',
    status: 'demonstration',
  },
  {
    slug: 'interior-metal-products',
    name: 'Interior Metal Products',
    shortDescription:
      'Architectural shelving, decorative trims, and bespoke interior metal details for cohesive spaces.',
    intro:
      'Beyond standalone décor, interior metal products help unify a space through consistent framing, shelving systems, and subtle architectural detailing.',
    selectionGuidance:
      'Coordinate finish tones across shelving, mirror frames, and hardware so metal elements feel intentional throughout the room.',
    applications: [
      'Open architectural shelving',
      'Alcove and niche framing',
      'Display units for residences',
      'Retail and studio interiors',
    ],
    image: interiorMetalImg,
    imageAlt: 'Interior architectural metal shelving, framing, and metallic accents in a modern home.',
    status: 'demonstration',
  },
];

// Demonstration sample products — clearly marked isDemonstration: true
// Not included in production sitemap or represented as verified inventory.
export const sampleProducts: ProductItem[] = [
  {
    slug: 'arched-brass-tone-wall-mirror',
    name: 'Arched Brass-Tone Wall Mirror',
    categorySlug: 'designer-mirrors-frames',
    categoryName: 'Designer Mirrors & Frames',
    shortDescription:
      'Conceptual arched metal mirror frame in a warm brushed brass-toned finish.',
    description:
      'A tall arched silhouette with a slim, refined metal profile designed to complement warm plaster walls, stone consoles, and natural daylight.',
    material: 'Available to discuss in Steel, Brass, or Aluminium',
    intendedApplication: 'Entryways, living rooms, and dressing areas',
    careInstructions: 'Wipe frame gently with a soft, dry microfibre cloth.',
    image: mirrorMainImg,
    imageAlt: 'Arched brass-tone metal wall mirror frame photographed straight-on against a neutral backdrop.',
    gallery: [
      {
        image: mirrorMainImg,
        alt: 'Arched brass-tone metal wall mirror frame photographed straight-on.',
        label: 'Main View',
      },
      {
        image: mirrorDetailImg,
        alt: 'Close-up of the brushed brass-tone frame profile and corner detailing on the arched wall mirror.',
        label: 'Frame Detail',
      },
      {
        image: mirrorLifestyleImg,
        alt: 'Arched brass-tone wall mirror styled above a console in a sunlit contemporary living space.',
        label: 'Interior Lifestyle',
      },
    ],
    isDemonstration: true,
  },
  {
    slug: 'sculptural-tabletop-accent-set',
    name: 'Sculptural Tabletop Accent Set',
    categorySlug: 'decorative-metal-items',
    categoryName: 'Decorative Metal Items',
    shortDescription:
      'Conceptual pair of sculptural gold-tone tabletop ornaments on dark stone bases.',
    description:
      'Designed as a refined focal point for marble consoles and coffee tables, combining sweeping metallic curves with grounded stone bases.',
    material: 'Brass & Copper-toned decorative metalwork',
    intendedApplication: 'Coffee tables, consoles, and sideboards',
    careInstructions: 'Keep dry and dust gently with a soft lint-free cloth.',
    image: tabletopMainImg,
    imageAlt: 'Pair of sculptural gold-tone tabletop ornaments on dark marble-style bases.',
    gallery: [
      {
        image: tabletopMainImg,
        alt: 'Pair of sculptural gold-tone tabletop ornaments on dark marble-style bases.',
        label: 'Main View',
      },
      {
        image: tabletopDetailImg,
        alt: 'Close-up of brushed metal texture, sculptural curves, and base detailing on the tabletop ornament.',
        label: 'Surface Detail',
      },
      {
        image: tabletopLifestyleImg,
        alt: 'Gold-tone sculptural ornaments arranged on a coffee table in a neutral living room.',
        label: 'Interior Lifestyle',
      },
    ],
    isDemonstration: true,
  },
  {
    slug: 'vertical-geometric-metal-partition',
    name: 'Vertical Geometric Metal Partition',
    categorySlug: 'metal-partitions',
    categoryName: 'Metal Partitions',
    shortDescription:
      'Conceptual floor-to-ceiling open geometric metal screen for subtle spatial zoning.',
    description:
      'Slender vertical bars and geometric framing divide open-plan living and dining spaces while allowing natural light to pass through.',
    material: 'Discussable in Steel or Aluminium finishes',
    intendedApplication: 'Living-dining separation and foyer screening',
    careInstructions: 'Dust with a soft dry cloth; avoid abrasive cleaners.',
    image: partitionMainImg,
    imageAlt: 'Full-height vertical geometric metal partition screen in warm gold-tone finish.',
    gallery: [
      {
        image: partitionMainImg,
        alt: 'Full-height vertical geometric metal partition screen in warm gold-tone finish.',
        label: 'Main View',
      },
      {
        image: partitionDetailImg,
        alt: 'Close-up of geometric metal bars, precision joints, and brushed surface detailing.',
        label: 'Joinery Detail',
      },
      {
        image: partitionLifestyleImg,
        alt: 'Geometric metal partition separating contemporary living and dining spaces.',
        label: 'Interior Lifestyle',
      },
    ],
    isDemonstration: true,
  },
];

export function getCollectionBySlug(slug: string): CollectionCategory | undefined {
  return collections.find((c) => c.slug === slug);
}

export function getProductsByCategory(categorySlug: string): ProductItem[] {
  return sampleProducts.filter((p) => p.categorySlug === categorySlug);
}
