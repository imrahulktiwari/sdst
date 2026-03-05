export interface Wing {
  name: string;
  slug: string;
  icon: string;
  tagline: string;
  description: string;
  stats: { label: string; value: string }[];
}

export const wings: Wing[] = [
  {
    name: "Vedic Gyan Kendra",
    slug: "vedic-gyan",
    icon: "BookOpen",
    tagline: "Rekindling the Sacred Science of the Vedas",
    description:
      "Training and supporting Vedic scholars to preserve the authentic oral traditions of the Vedas through rigorous Gurukul education.",
    stats: [
      { label: "Vedic Scholars Trained", value: "120+" },
      { label: "Vedic Schools Supported", value: "8" },
      { label: "Senior Acharyas", value: "15+" },
    ],
  },
  {
    name: "Shiksha Seva Nidhi",
    slug: "shiksha-seva",
    icon: "GraduationCap",
    tagline: "Education for Every Child, Regardless of Background",
    description:
      "Providing free educational support, scholarships, and Bal Sanskar Kendras for underprivileged children across India.",
    stats: [
      { label: "Students Supported", value: "3,200+" },
      { label: "Bal Sanskar Kendras", value: "5" },
      { label: "Scholarships Given", value: "450+" },
    ],
  },
  {
    name: "Arogya Seva Kendra",
    slug: "arogya-seva",
    icon: "HeartPulse",
    tagline: "Healthcare as a Right, Not a Privilege",
    description:
      "Organizing free health camps, medical consultations, and medicine distribution in underserved rural and semi-urban communities.",
    stats: [
      { label: "Health Camps Conducted", value: "48" },
      { label: "Beneficiaries Served", value: "15,000+" },
      { label: "Doctors Volunteered", value: "90+" },
    ],
  },
  {
    name: "Anna Seva Trust",
    slug: "anna-seva",
    icon: "UtensilsCrossed",
    tagline: "No One Should Go Hungry",
    description:
      "Distributing freshly prepared meals to those in need — daily feeding programmes, disaster relief, and community kitchens.",
    stats: [
      { label: "Meals Served", value: "12,400+" },
      { label: "Flood Relief Operations", value: "3" },
      { label: "Daily Feeding Locations", value: "6" },
    ],
  },
  {
    name: "Sanskriti Suraksha",
    slug: "sanskriti-suraksha",
    icon: "Landmark",
    tagline: "Guarding India's Living Heritage",
    description:
      "Preserving Indian cultural heritage through temple restoration, manuscript preservation, festival celebrations, and cultural documentation.",
    stats: [
      { label: "Temples Supported", value: "12" },
      { label: "Manuscripts Preserved", value: "300+" },
      { label: "Cultural Events", value: "25+" },
    ],
  },
];
