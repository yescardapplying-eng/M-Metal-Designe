export const siteConfig = {
  brandName: 'M Metal Design',
  brandNameConfirmed: false, // Working name pending final official confirmation
  tagline: 'Metal. Reimagined. Spaces. Transformed.',
  supportingMessages: [
    'Crafted in Metal. Designed for Elegance.',
    'Where Metal Meets Imagination.',
    'The Art of Metal. The Beauty of Design.',
    'Thoughtfully Designed. Beautifully Crafted.',
    'Bringing Character to Interior Spaces.',
    'Metal Craftsmanship for Inspired Interiors.',
  ],
  phoneDisplay: '+91 7048336343',
  phoneHref: 'tel:+917048336343',
  whatsappNumber: '917048336343',
  whatsappVerified: false, // Launch-verification requirement
  instagramHandle: '@m_metaldesigne',
  instagramUrl: 'https://www.instagram.com/m_metaldesigne/',
  location: {
    city: 'Ahmedabad',
    state: 'Gujarat',
    country: 'India',
    display: 'Ahmedabad, Gujarat, India',
    exactAddressConfirmed: false,
    address: '', // Pending confirmed street address
    mapEmbedUrl:
      'https://www.google.com/maps?q=Ahmedabad,Gujarat,India&output=embed',
    directionsUrl: '', // Pending verified Google Maps listing
  },
  domain: (process.env.PUBLIC_SITE_URL || '').trim().replace(/\/+$/, ''),
  domainConfirmed: Boolean((process.env.PUBLIC_SITE_URL || '').trim()),
  analyticsId: '', // Optional GA4 Measurement ID when supplied
  businessHours: '', // Display only after confirmation
  email: '', // Do not invent an email address
  serviceAvailability: {
    customMetalworkConfirmed: false,
    deliveryConfirmed: false,
    installationConfirmed: false,
  },
  branding: {
    logoMain: '/brand/m-metal-design-logo.png',
    iconSquare: '/brand/m-metal-design-icon.png',
    favicon16: '/brand/favicon-16x16.png',
    favicon32: '/brand/favicon-32x32.png',
    favicon48: '/brand/favicon-48x48.png',
    appleTouchIcon: '/brand/apple-touch-icon.png',
    icon192: '/brand/icon-192x192.png',
    icon512: '/brand/icon-512x512.png',
  },
  developerCredit: {
    name: 'NoorWeb.in',
    url: 'https://noorweb.in/',
  },
};

export function buildWhatsAppUrl(message: string, pagePath?: string): string {
  const fullMessage =
    siteConfig.domainConfirmed && pagePath
      ? `${message}\n\nReference: ${siteConfig.domain}${pagePath}`
      : message;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(fullMessage)}`;
}

export const whatsappMessages = {
  home: 'Hello M Metal Design, I would like to know more about your decorative metal products and interior metalwork.',
  collection: (name: string) =>
    `Hello M Metal Design, I am interested in your ${name}. Please share more information about the available products.`,
  product: (name: string) =>
    `Hello M Metal Design, I am interested in your ${name}. Please share the available options, specifications and pricing.`,
  architectural:
    'Hello M Metal Design, I would like to discuss an interior architectural metalwork requirement.',
  custom:
    'Hello M Metal Design, I would like to discuss a metal design reference and custom manufacturing possibilities.',
  material: (name: string) =>
    `Hello M Metal Design, I would like to know more about your ${name} products and available options.`,
  project: (name: string) =>
    `Hello M Metal Design, I am interested in discussing a design similar to ${name}.`,
  contact:
    'Hello M Metal Design, I would like to connect with you regarding my metal product requirements.',
};
