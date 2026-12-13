import entrywayImg from '../assets/images/inspiration/project-luxury-entryway-mirror-console.webp';
import partitionImg from '../assets/images/inspiration/project-living-room-metal-partition.webp';
import shelvingImg from '../assets/images/inspiration/project-architectural-metal-shelving.webp';
import mirrorStylingImg from '../assets/images/inspiration/project-designer-mirror-interior-styling.webp';
import tabletopImg from '../assets/images/inspiration/project-copper-brass-tabletop-styling.webp';

export interface GalleryItem {
  slug: string;
  title: string;
  category: string;
  type: 'inspiration' | 'verified-project';
  summary: string;
  materialsNote: string;
  image: ImageMetadata;
  imageAlt: string;
  aspect: '4/3' | '4/5' | '16/9';
}

// Verified client projects array — empty until actual project records are supplied
export const verifiedProjects: GalleryItem[] = [];

// Honest conceptual design inspiration gallery using all 5 supplied inspiration images
export const inspirationGallery: GalleryItem[] = [
  {
    slug: 'sunlit-entryway-mirror-composition',
    title: 'Sunlit Entryway Mirror & Console',
    category: 'Design Inspiration',
    type: 'inspiration',
    summary:
      'Warm ivory walls paired with an arched metal mirror frame and minimalist entryway console.',
    materialsNote: 'Conceptual entryway metal design study',
    image: entrywayImg,
    imageAlt: 'Luxury entryway interior featuring a decorative metal-framed mirror above a sculptural console.',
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
    image: partitionImg,
    imageAlt: 'Geometric metal partition separating contemporary living and dining spaces.',
    aspect: '4/5',
  },
  {
    slug: 'architectural-shelving-detail',
    title: 'Architectural Open Shelving',
    category: 'Design Inspiration',
    type: 'inspiration',
    summary:
      'Minimalist metal shelving integrated into a warm residential living or study wall.',
    materialsNote: 'Conceptual shelving & framing study',
    image: shelvingImg,
    imageAlt: 'Contemporary architectural metal shelving unit with warm integrated lighting.',
    aspect: '4/5',
  },
  {
    slug: 'designer-mirror-interior-styling',
    title: 'Designer Mirror Interior Styling',
    category: 'Design Inspiration',
    type: 'inspiration',
    summary:
      'Sculptural metal-framed mirror composition paired with warm plaster walls and soft lighting.',
    materialsNote: 'Conceptual mirror & wall styling study',
    image: mirrorStylingImg,
    imageAlt: 'Designer metal-framed mirror styled in a warm neutral residential interior.',
    aspect: '4/5',
  },
  {
    slug: 'copper-brass-tabletop-styling',
    title: 'Copper & Brass Tabletop Study',
    category: 'Design Inspiration',
    type: 'inspiration',
    summary:
      'Hammered copper-toned vessel and warm metallic accents styled on a natural stone surface.',
    materialsNote: 'Conceptual decorative object pairing',
    image: tabletopImg,
    imageAlt: 'Decorative copper and brass-tone tabletop accents styled on a stone surface.',
    aspect: '4/3',
  },
];
