export interface TestimonialItem {
  quote: string;
  author: string;
  designation?: string;
  projectType?: string;
}

// Keep published: false until authentic client testimonials are supplied.
export const testimonialsConfig = {
  published: false,
  items: [] as TestimonialItem[],
};
