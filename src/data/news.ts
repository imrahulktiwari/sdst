export interface NewsArticle {
  title: string;
  slug: string;
  date: string;
  category: "Trust News" | "Health" | "Events" | "Seva" | "Education";
  excerpt: string;
  content: string;
  readingTime: string;
}

export const newsArticles: NewsArticle[] = [
  {
    title:
      "Vedic Gyan Kendra Trains 50 New Pandits in Varanasi Residential Programme",
    slug: "vedic-gyan-kendra-trains-50-pandits-varanasi",
    date: "20 Feb 2025",
    category: "Trust News",
    excerpt:
      "In a landmark milestone for Vedic education in India, the Vedic Gyan Kendra — SDST's flagship wing — has successfully trained and certified 50 new Vedic Pandits through its rigorous residential programme in Varanasi.",
    content: `The Vedic Gyan Kendra, SDST's flagship educational initiative, has achieved a significant milestone by training and certifying 50 new Vedic Pandits through its intensive residential programme in Varanasi. This batch represents students from 12 different states across India, reflecting the pan-India appeal of authentic Vedic education.

The programme, spanning 24 months of rigorous study, covered all four Vedas along with the six Vedangas. Students underwent intensive training in Vedic recitation methods including Swara, Pada, Krama, and Ghana Patha under the guidance of senior Acharyas.

Vedmurti Brajesh Guruji, guiding force behind SDST, presided over the graduation ceremony. "Each of these young scholars carries forward an unbroken chain of knowledge that stretches back thousands of years. They are not just students — they are custodians of our civilization's most precious heritage," he said.

The graduates will now serve communities across India, conducting Vedic rituals, teaching at local institutions, and preserving the oral traditions of Sanskrit scholarship. Several have already been placed at Vedic schools supported by SDST in Delhi, Jaipur, and Pushkar.

The next batch of admissions for the Gurukul programme opens in April 2025, with seats available for boys aged 10-18 years. The programme is fully residential and covers all expenses including board, lodging, and educational materials.`,
    readingTime: "4 min read",
  },
  {
    title:
      "SDST Conducts Free Health Camp Serving 800 Beneficiaries in Rural Bihar",
    slug: "free-health-camp-800-beneficiaries-rural-bihar",
    date: "14 Jan 2025",
    category: "Health",
    excerpt:
      "The Arogya Seva Kendra organized a comprehensive free health camp in Muzaffarpur district, providing medical consultations, dental check-ups, eye screenings, and free medicines to over 800 villagers.",
    content: `SDST's Arogya Seva Kendra successfully conducted a large-scale free health camp in Muzaffarpur district, Bihar, serving over 800 beneficiaries from surrounding villages. The camp, organized in partnership with local healthcare providers, offered a comprehensive range of medical services.

Services included general medical consultations, dental check-ups, eye screenings and free spectacles, blood sugar and blood pressure testing, and distribution of essential medicines. A team of 15 doctors, 8 nurses, and 20 volunteers worked tirelessly over two days to ensure every patient received proper attention.

"Healthcare is a fundamental right, not a privilege. When we serve the sick and the suffering, we serve the Divine itself," said Vedmurti Brajesh Guruji, who was present at the inauguration of the camp.

The camp also facilitated referrals for 45 patients who required specialized treatment at nearby hospitals. SDST covered the initial consultation costs for all referred patients.

This marks the 48th health camp conducted by SDST since its inception, with a cumulative reach of over 15,000 beneficiaries across Bihar, Uttar Pradesh, Rajasthan, and Madhya Pradesh.`,
    readingTime: "3 min read",
  },
  {
    title: "Annual Gita Adhyayan Shibir Draws 300 Families to Rishikesh",
    slug: "annual-gita-adhyayan-shibir-rishikesh",
    date: "05 Dec 2024",
    category: "Events",
    excerpt:
      "SDST's flagship annual retreat saw unprecedented participation as 300 families gathered at the sacred banks of the Ganga for a five-day immersive study of the Bhagwad Gita.",
    content: `The annual Gita Adhyayan Shibir, organized by Sanatan Dharma Seva Trust, witnessed record attendance as 300 families from across India converged at Rishikesh for five days of intensive scriptural study, satsang, and spiritual immersion.

The retreat, held at a scenic ashram on the banks of the Ganga, featured daily sessions on the Bhagwad Gita led by Vedmurti Brajesh Guruji and a panel of distinguished scholars. Topics covered included Karma Yoga, Bhakti Yoga, Jnana Yoga, and the practical application of Gita principles in modern life.

Special sessions were organized for children through the Bal Sanskar programme, where young participants learned to recite key shlokas and understand their meanings through interactive storytelling and activities.

"The Gita is not just a philosophical text — it is a manual for life. When families study it together, the wisdom seeps into the very fabric of daily living," said Vedmurti Brajesh Guruji during the closing ceremony.

The next Shibir is planned for Pushkar in 2025, with registrations expected to open in September.`,
    readingTime: "3 min read",
  },
  {
    title:
      "Anna Seva Trust Distributes 5,000 Meals During Flood Relief in Patna",
    slug: "anna-seva-5000-meals-flood-relief-patna",
    date: "22 Nov 2024",
    category: "Seva",
    excerpt:
      "When devastating floods hit Patna and surrounding areas, SDST's Anna Seva Trust mobilized within 24 hours to provide hot meals, clean drinking water, and essential supplies to affected families.",
    content: `In a swift humanitarian response, SDST's Anna Seva Trust distributed over 5,000 freshly prepared meals to flood-affected families in Patna and neighboring districts of Bihar. The relief operation, mobilized within 24 hours of the floods, ran continuously for 10 days.

Besides meals, the team distributed clean drinking water, essential medicines, hygiene kits, and blankets to displaced families taking shelter in relief camps and community halls. A team of 50 volunteers worked in shifts to ensure uninterrupted service.

"When disaster strikes, it is Dharma that moves us to serve. We don't wait for instructions — seva is our instruction," said the coordinator of the relief operation.

The Anna Seva Trust, one of SDST's five operational wings, has been consistently serving meals to underprivileged communities, with over 12,400 meals distributed since the Trust's inception. The flood relief operation was funded entirely through public donations, with over 200 individual donors contributing within the first 48 hours.

SDST has committed to continued support in the flood-affected region, including plans for a follow-up health camp in partnership with the Arogya Seva Kendra.`,
    readingTime: "3 min read",
  },
  {
    title: "SDST Receives 80G Certification — All Donations Now Tax Deductible",
    slug: "sdst-receives-80g-certification",
    date: "10 Oct 2024",
    category: "Trust News",
    excerpt:
      "Sanatan Dharma Seva Trust has been granted 80G certification under the Income Tax Act, making all donations to the Trust eligible for tax deduction under Section 80G.",
    content: `Sanatan Dharma Seva Trust is proud to announce that it has received 80G certification from the Income Tax Department of India. This certification, effective immediately, means that all donations made to SDST are eligible for tax deduction under Section 80G of the Income Tax Act.

This milestone reflects SDST's commitment to transparency, good governance, and legal compliance. The certification was granted after a thorough review of the Trust's activities, financial records, and operational structure.

"This is not just a certification — it is a testament to the trust that our donors, volunteers, and well-wishers have placed in us. Every rupee donated to SDST goes directly toward our mission of seva, education, and cultural preservation," said Vedmurti Brajesh Guruji.

Donors can now claim tax deduction by submitting their donation receipt along with their income tax returns. SDST issues official donation receipts for all contributions received via bank transfer, UPI, or cheque.

For more details on making a tax-deductible donation, visit the Donate page or contact us at info@sanatanadharmaseva.org.`,
    readingTime: "2 min read",
  },
  {
    title:
      "New Bal Sanskar Kendra Inaugurated in Jaipur by Vedmurti Brajesh Guruji",
    slug: "bal-sanskar-kendra-inaugurated-jaipur",
    date: "01 Sep 2024",
    category: "Education",
    excerpt:
      "SDST opened its newest Bal Sanskar Kendra in Jaipur, offering free weekend classes in Sanskrit, Gita recitation, and values education for children aged 5-15 from underprivileged backgrounds.",
    content: `SDST inaugurated its newest Bal Sanskar Kendra in Jaipur, Rajasthan, expanding its footprint in values-based education for children. The Kendra, located in a rented community hall in the old city area, offers free weekend classes in Sanskrit, Bhagwad Gita recitation, moral values, and cultural arts.

The inauguration was presided over by Vedmurti Brajesh Guruji, who lit the ceremonial lamp and addressed the gathering of parents, children, teachers, and community members. "A child who learns one shloka today carries that light for a lifetime. The Bal Sanskar Kendra is not a school — it is a garden where the seeds of Dharma are sown," he said.

The Kendra currently enrolls 60 children aged 5-15, with classes held every Saturday and Sunday morning. The curriculum includes Gita recitation with meaning, Sanskrit alphabet and basic grammar, stories from the Ramayana and Mahabharat, yoga and pranayama, and creative arts with cultural themes.

All classes are free of cost, with study materials provided by SDST. Three trained teachers conduct the classes, supported by parent volunteers.

SDST plans to open two more Bal Sanskar Kendras — one in Pushkar and one in Delhi — before the end of 2025. The Trust welcomes donations and volunteer teachers to support the programme.`,
    readingTime: "3 min read",
  },
];
