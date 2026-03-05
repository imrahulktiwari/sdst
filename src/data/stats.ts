export interface Stat {
  label: string;
  value: number;
  suffix: string;
  icon: string;
}

export const impactStats: Stat[] = [
  { label: "Meals Served", value: 12400, suffix: "+", icon: "UtensilsCrossed" },
  {
    label: "Students Supported",
    value: 3200,
    suffix: "+",
    icon: "GraduationCap",
  },
  { label: "Health Camps", value: 48, suffix: "", icon: "HeartPulse" },
  {
    label: "Vedic Scholars Trained",
    value: 120,
    suffix: "+",
    icon: "BookOpen",
  },
];

export const donationEquivalencies = [
  "₹501 provides school supplies for one child for a month",
  "₹1100 feeds a family for 3 days through Anna Seva",
  "₹2100 sponsors one week of Vedic education for a student",
  "₹5100 funds a full health camp for a village",
];

export const donationAmounts = [
  { value: 501, label: "₹501" },
  { value: 1100, label: "₹1,100" },
  { value: 2100, label: "₹2,100" },
  { value: 5100, label: "₹5,100" },
];

export const wingDonationOptions = [
  { value: "general", label: "General Fund" },
  { value: "vedic-gyan", label: "Vedic Gyan Kendra" },
  { value: "shiksha-seva", label: "Shiksha Seva Nidhi" },
  { value: "arogya-seva", label: "Arogya Seva Kendra" },
  { value: "anna-seva", label: "Anna Seva Trust" },
  { value: "sanskriti-suraksha", label: "Sanskriti Suraksha" },
];
