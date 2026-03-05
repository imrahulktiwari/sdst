export interface Story {
  title: string;
  slug: string;
  name: string;
  location: string;
  quote: string;
  content: string;
}

export const stories: Story[] = [
  {
    title: "From a Forgotten Village to a Vedic Scholar",
    slug: "from-forgotten-village-to-vedic-scholar",
    name: "Arjun Kumar",
    location: "Varanasi, UP",
    quote:
      "I never imagined a boy from my village could stand before a hall of scholars and recite the Vedas. SDST made it possible.",
    content:
      "Arjun Kumar came to the Vedic Gyan Kendra at age 12 from a remote village in eastern UP where his family worked as daily-wage labourers. Today, at 19, he is a certified Vedic Pandit, fluent in Sanskrit, and teaches younger students at the Gurukul. His journey is a testament to the transformative power of education rooted in tradition.",
  },
  {
    title: "A Mother's Gratitude — Anna Seva in Action",
    slug: "mothers-gratitude-anna-seva",
    name: "Sunita Devi",
    location: "Patna, Bihar",
    quote:
      "When the floods came, we lost everything. But every evening, SDST's volunteers arrived with warm food and hope.",
    content:
      "During the 2024 Patna floods, Sunita Devi and her three children were stranded in a relief camp for over a week. While other agencies took days to mobilize, SDST's Anna Seva volunteers were on the ground within 24 hours, distributing freshly cooked meals twice a day. For Sunita, those meals were more than food — they were a lifeline of compassion.",
  },
  {
    title: "Healing Hands — A Health Camp Story",
    slug: "healing-hands-health-camp-story",
    name: "Ram Prasad",
    location: "Muzaffarpur, Bihar",
    quote:
      "The doctors at the SDST health camp discovered my diabetes early. They may have saved my life.",
    content:
      "Ram Prasad, a 58-year-old farmer, had never visited a doctor in his life. When SDST's Arogya Seva Kendra organized a free health camp in his village, he attended reluctantly. A routine blood sugar test revealed dangerously high levels. The camp doctors immediately provided medication and a referral to a nearby hospital. Today, Ram Prasad manages his condition with regular check-ups, grateful for the camp that may have saved his life.",
  },
];
