export interface Publication {
  title: string;
  slug: string;
  type: "book" | "magazine" | "audio" | "video";
  description: string;
  author?: string;
  date: string;
  duration?: string;
}

export const publications: Publication[] = [
  {
    title: "The Living Vedas: A Modern Guide to Ancient Wisdom",
    slug: "the-living-vedas",
    type: "book",
    description:
      "A comprehensive introduction to the four Vedas and their relevance in contemporary life, by Vedmurti Brajesh Guruji.",
    author: "Vedmurti Brajesh Guruji",
    date: "2024",
  },
  {
    title: "Gita Saar: Essence of the Bhagwad Gita",
    slug: "gita-saar",
    type: "book",
    description:
      "Chapter-by-chapter distillation of the Bhagwad Gita's core teachings with practical applications for modern seekers.",
    author: "Vedmurti Brajesh Guruji",
    date: "2024",
  },
  {
    title: "Dharma Darshan Magazine — Issue 4",
    slug: "dharma-darshan-issue-4",
    type: "magazine",
    description:
      "Quarterly publication covering Vedic education news, trust updates, scholarly articles, and community stories.",
    date: "Jan 2025",
  },
  {
    title: "Dharma Darshan Magazine — Issue 3",
    slug: "dharma-darshan-issue-3",
    type: "magazine",
    description:
      "Special edition on the Annual Gita Adhyayan Shibir, featuring interviews with scholars and participant testimonials.",
    date: "Oct 2024",
  },
  {
    title: "Vedic Chanting: Rigveda Samhita Selections",
    slug: "vedic-chanting-rigveda",
    type: "audio",
    description:
      "Authentic recordings of Rigveda Samhita recitations by senior Acharyas of the Vedic Gyan Kendra.",
    duration: "45 min",
    date: "2024",
  },
  {
    title: "Gita Recitation by Bal Sanskar Students",
    slug: "gita-recitation-students",
    type: "audio",
    description:
      "Heartwarming recitation of selected Bhagwad Gita chapters by children of the Bal Sanskar Kendra, Jaipur.",
    duration: "30 min",
    date: "2024",
  },
  {
    title: "SDST Annual Shibir 2024 — Full Highlights",
    slug: "annual-shibir-2024-highlights",
    type: "video",
    description:
      "Complete video coverage of the Gita Adhyayan Shibir in Rishikesh, including discourses, satsang, and Ganga Aarti.",
    duration: "1 hr 20 min",
    date: "Dec 2024",
  },
  {
    title: "The Story of Vedic Gyan Kendra",
    slug: "story-of-vedic-gyan-kendra",
    type: "video",
    description:
      "A documentary-style video exploring the mission, impact, and daily life at the Vedic Gyan Kendra Gurukul in Varanasi.",
    duration: "18 min",
    date: "2024",
  },
];
