import steelImg from '../assets/images/materials/material-brushed-steel-texture.webp';
import brassImg from '../assets/images/materials/material-brushed-brass-texture.webp';
import copperImg from '../assets/images/materials/material-brushed-copper-texture.webp';
import aluminiumImg from '../assets/images/materials/material-brushed-aluminium-texture.webp';

export interface MaterialItem {
  slug: string;
  name: string;
  summary: string;
  appearance: string;
  applications: string;
  care: string;
  image: ImageMetadata;
  imageAlt: string;
}

export const materials: MaterialItem[] = [
  {
    slug: 'steel',
    name: 'Steel',
    summary:
      'Explore the clean, contemporary appearance of steel in suitable decorative and interior applications.',
    appearance:
      'Ranges from crisp brushed silver tones to dark architectural finishes, offering clean lines and visual structure.',
    applications:
      'Well suited for structural frames, minimalist shelving, geometric partitions, and contemporary furniture bases.',
    care: 'Wipe regularly with a soft, dry or slightly damp microfibre cloth. Avoid abrasive pads that can alter surface grain.',
    image: steelImg,
    imageAlt: 'Silver-grey brushed steel surface with fine horizontal metal grain.',
  },
  {
    slug: 'brass',
    name: 'Brass',
    summary:
      'Discover the warm visual character of brass and its association with elegant interior details.',
    appearance:
      'Warm gold brushed surface with subtle champagne sheen that brings understated richness to neutral and dark interiors.',
    applications:
      'Frequently chosen for designer mirror frames, decorative trays, accent inlays, and statement interior details.',
    care: 'Dust gently with a soft cloth. Care depends on whether the surface is lacquered, plated, or unfinished.',
    image: brassImg,
    imageAlt: 'Warm gold brushed brass surface with fine satin texture.',
  },
  {
    slug: 'copper',
    name: 'Copper',
    summary:
      'Explore the distinctive tones and evolving character of copper in decorative design.',
    appearance:
      'Rich, warm reddish-brown metallic lustre that introduces organic depth and artisanal character.',
    applications:
      'Ideal for decorative vessels, sculptural home accents, warm wall details, and focal interior pieces.',
    care: 'Keep dry and clean with a soft cloth. Avoid harsh chemical cleaners that may strip protective coatings.',
    image: copperImg,
    imageAlt: 'Copper-toned brushed metal surface with fine horizontal texture.',
  },
  {
    slug: 'aluminium',
    name: 'Aluminium',
    summary:
      'Discover the versatile visual possibilities of aluminium in suitable interior products.',
    appearance:
      'Clean, lightweight metallic aesthetic available in refined matte and brushed architectural tones.',
    applications:
      'Suitable for sleek interior trims, lightweight decorative panels, and modern framing profiles.',
    care: 'Clean with mild soap and water using a soft cloth, then dry thoroughly to prevent water spots.',
    image: aluminiumImg,
    imageAlt: 'Light silver brushed aluminium-style surface with a fine satin grain.',
  },
];
