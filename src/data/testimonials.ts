export interface Testimonial {
  quote: string;
  name: string;
  city: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "SDST's Vedic Gyan Kendra gave my son a purpose and a path. He is now a trained Pandit serving our community.",
    name: "Mohan Sharma",
    city: "Varanasi",
    rating: 5,
  },
  {
    quote:
      "The Anna Seva programme fed our village during the floods when no one else came.",
    name: "Lalita Devi",
    city: "Darbhanga",
    rating: 5,
  },
  {
    quote:
      "Through the Bal Sanskar Kendra, my daughter recites the Gita every morning. This is the greatest gift.",
    name: "Pradeep Joshi",
    city: "Pune",
    rating: 5,
  },
];
