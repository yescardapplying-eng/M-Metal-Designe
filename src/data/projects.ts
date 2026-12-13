import heroDesktopImg from '../assets/images/metal-home-decor-interior-hero.jpg';
import mirrorsImg from '../assets/images/decorative-brass-mirror-frame.jpg';
import partitionsImg from '../assets/images/architectural-metal-partition-screen.jpg';
import shelvingImg from '../assets/images/interior-architectural-metal-shelving.jpg';
import decorImg from '../assets/images/copper-brass-decorative-home-decor.jpg';

export interface GalleryItem {
  slug: string;
  title: string;
  category: string;
  type: 'inspiration' | 'verified-project';
  summary: string;
  materialsNote: string;
  image: ImageMetadata;
  imageAlt: string;
  aspect: '4/3' | '3/4' | '16/9';
}

// Verified client projects array — empty until actual project records are supplied
export const verifiedProjects: GalleryItem[] = [];

// Honest conceptual design inspiration gallery
export const inspirationGallery: GalleryItem[] = [
  {
    slug: 'sunlit-entryway-mirror-composition',
    title: 'Sunlit Entryway Mirror & Console',
    category: 'Design Inspiration',
    type: 'inspiration',
    summary:
      'Warm ivory walls paired with an arched brass-toned mirror frame and minimalist stone console.',
    materialsNote: 'Conceptual study in brushed brass-toned framing',
    image: heroDesktopImg,
    imageAlt: 'Sunlit contemporary living space with arched brass-toned mirror.',
    aspect: '16/9',
  },
  {
    slug: 'open-geometric-living-partition',
    title: 'Open Geometric Living Partition',
    category: 'Design Inspiration',
    type: 'inspiration',
    summary:
      'Slender vertical metal screening that separates living and dining zones without blocking daylight.',
    materialsNote: 'Conceptual architectural screen study',
    image: partitionsImg,
    imageAlt: 'Geometric metal partition screen dividing a modern living and dining area.',
    aspect: '3/4',
  },
  {
    slug: 'architectural-shelving-detail',
    title: 'Architectural Open Shelving',
    category: 'Design Inspiration',
    type: 'inspiration',
    summary:
      'Minimalist blackened steel and brass-toned shelving integrated into a warm residential study.',
    materialsNote: 'Conceptual shelving & lighting study',
    image: shelvingImg,
    imageAlt: 'Blackened steel and brushed brass open shelving unit.',
    aspect: '3/4',
  },
  {
    slug: 'warm-plaster-mirror-detail',
    title: 'Arched Frame Profile Study',
    category: 'Design Inspiration',
    type: 'inspiration',
    summary:
      'Clean metallic edge profile casting soft architectural shadows on textured plaster.',
    materialsNote: 'Conceptual mirror frame detail',
    image: mirrorsImg,
    imageAlt: 'Close-up of an arched brushed-brass metal mirror frame.',
    aspect: '4/3',
  },
  {
    slug: 'copper-brass-tabletop-styling',
    title: 'Copper & Brass Tabletop Study',
    category: 'Design Inspiration',
    type: 'inspiration',
    summary:
      'Hammered copper-toned vessel and brushed brass tray styled on dark stone.',
    materialsNote: 'Conceptual decorative object pairing',
    image: decorImg,
    imageAlt: 'Copper vessel and brass tray on dark stone surface.',
    aspect: '4/3',
  },
];
