export interface TeamMember {
  name: string;
  role: string;
  description: string;
}

export const team: TeamMember[] = [
  {
    name: "Vedmurti Brajesh Guruji",
    role: "Founder & Guiding Force",
    description:
      "A lifelong scholar of Vedic tradition, Vedmurti Brajesh Guruji founded SDST with the vision of making India's ancient wisdom accessible and relevant to every seeker.",
  },
  {
    name: "Acharya Ramesh Shastri",
    role: "Head of Vedic Gyan Kendra",
    description:
      "With over 30 years of experience in Vedic education, Acharya Ramesh Shastri leads the curriculum development and teaching faculty at the Gurukul.",
  },
  {
    name: "Dr. Priya Sharma",
    role: "Director, Arogya Seva Kendra",
    description:
      "A physician with a passion for community healthcare, Dr. Priya coordinates all health camps and medical outreach programmes.",
  },
  {
    name: "Shri Rajendra Mishra",
    role: "General Secretary",
    description:
      "An experienced administrator and social worker, Shri Rajendra Mishra oversees the day-to-day operations and governance of the Trust.",
  },
  {
    name: "Smt. Kavita Devi",
    role: "Head, Anna Seva Trust",
    description:
      "Leading the food distribution and disaster relief operations across multiple states with dedication and efficiency.",
  },
];

export const trustDetails = {
  name: "Sanatan Dharma Seva Trust",
  registrationNo: "SDST/REG/2024/001",
  registrationDate: "15 March 2024",
  pan: "AABTS1234A",
  certificateNo80G: "80G/2024/SDST/4567",
  registeredAddress: "C-15, Sector 8, Pushkar Road, Jaipur, Rajasthan 302001",
  phone: "+91 91999 11135",
  email: "info@sanatanadharmaseva.org",
  whatsapp: "https://wa.me/919199911135",
  locations: ["Delhi", "Jaipur", "Pushkar"],
};
