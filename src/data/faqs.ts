export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export const homepageFaqs: FaqItem[] = [
  {
    question: 'What does M Metal Design manufacture?',
    answer:
      'M Metal Design focuses on decorative metal products, metal home décor and interior architectural metalwork. Contact us directly to discuss specific product requirements.',
    category: 'General',
  },
  {
    question: 'Which metals do you work with?',
    answer:
      'Our business profile includes steel, brass, copper and aluminium. Material availability for individual products can be discussed directly.',
    category: 'Materials',
  },
  {
    question: 'Can I share my own metal design reference?',
    answer:
      'You can share photographs, sketches and design references through WhatsApp to discuss feasibility and available manufacturing options.',
    category: 'Design',
  },
  {
    question: 'How can I request product pricing?',
    answer:
      'Contact us through WhatsApp or phone with the product name, preferred size and other requirements to discuss pricing.',
    category: 'Pricing',
  },
  {
    question: 'Where is M Metal Design located?',
    answer:
      'M Metal Design is based in Ahmedabad, Gujarat, India. Contact us for the confirmed business address and visiting arrangements.',
    category: 'Contact',
  },
  {
    question: 'Can I enquire about multiple products?',
    answer:
      'Yes. Share the names or references of the products you are interested in through WhatsApp.',
    category: 'Orders',
  },
  {
    question: 'Do you provide delivery or installation?',
    answer:
      'Please contact us to discuss availability, location and the requirements of your specific order.',
    category: 'Delivery',
  },
  {
    question: 'How can I contact M Metal Design?',
    answer:
      'Use the WhatsApp or Call buttons available throughout the website to connect directly.',
    category: 'Contact',
  },
];
