export interface SDSTEvent {
  title: string;
  slug: string;
  date: string;
  time: string;
  location: string;
  city: string;
  category: "Gurukul" | "Shibir" | "Health Camp" | "Cultural" | "Education";
  description: string;
  fullDescription: string;
  status: "Upcoming" | "Registrations Open" | "Past";
}

export const events: SDSTEvent[] = [
  {
    title: "Vedic Recitation Intensive Shibir",
    slug: "vedic-recitation-intensive-shibir",
    date: "15 Aug 2025",
    time: "6:00 AM – 8:00 PM",
    location: "Vedic Gyan Kendra Gurukul Campus",
    city: "Varanasi, UP",
    category: "Gurukul",
    description:
      "A 7-day intensive residential programme for advanced Vedic recitation, covering Ghana and Krama Patha under senior Acharyas.",
    fullDescription: `Join us for a transformative 7-day intensive residential programme focused on advanced Vedic recitation techniques. This Shibir is designed for students who have completed basic Vedic recitation training and wish to deepen their practice under the guidance of senior Acharyas.

The programme covers advanced recitation paths including Ghana Patha and Krama Patha, with individual attention given to each participant. Daily schedule includes early morning meditation, recitation practice sessions, scriptural study, and evening satsang.

Accommodation and vegetarian meals are provided free of cost. Participants are expected to maintain the discipline of the Gurukul throughout the programme.

**Eligibility:** Students with at least 1 year of Vedic recitation training.
**Capacity:** Limited to 30 participants.`,
    status: "Upcoming",
  },
  {
    title: "Gita Adhyayan Family Retreat",
    slug: "gita-adhyayan-family-retreat",
    date: "02 Sep 2025",
    time: "Check-in: 2:00 PM",
    location: "Parmarth Niketan Area",
    city: "Rishikesh, Uttarakhand",
    category: "Shibir",
    description:
      "A 5-day family retreat for immersive study of the Bhagwad Gita with daily satsang, meditation, and Ganga aarti. Open to all families.",
    fullDescription: `The annual Gita Adhyayan Family Retreat returns to the sacred banks of the Ganga in Rishikesh. This 5-day residential retreat is designed for families seeking a transformative experience through the study of the Bhagwad Gita.

**Daily Schedule:**
- 5:30 AM: Meditation & Pranayama
- 7:00 AM: Breakfast
- 8:00 AM: Gita Study Session (Chapters discussion)
- 12:00 PM: Lunch
- 3:00 PM: Workshop / Activity Session
- 5:00 PM: Tea & Free Time
- 6:30 PM: Ganga Aarti
- 7:30 PM: Dinner
- 8:30 PM: Satsang with Vedmurti Brajesh Guruji

**Special for Children:** Parallel Bal Sanskar sessions with stories, shloka learning, and cultural activities.

**Accommodation:** Shared rooms with attached facilities. Family rooms available on request.
**Cost:** ₹2,100 per person (covers accommodation, meals, and all sessions). Scholarships available for families in need.`,
    status: "Registrations Open",
  },
  {
    title: "Free Arogya Seva Health Camp",
    slug: "free-arogya-seva-health-camp",
    date: "18 Sep 2025",
    time: "9:00 AM – 5:00 PM",
    location: "Community Health Centre",
    city: "Patna, Bihar",
    category: "Health Camp",
    description:
      "Comprehensive free health check-up camp including general medicine, dental, eye screening, and distribution of free medicines.",
    fullDescription: `SDST's Arogya Seva Kendra invites all community members to attend our free comprehensive health camp. The camp offers general medical consultations, dental check-ups, eye screenings with free spectacles, blood sugar and blood pressure testing, and distribution of essential medicines.

A team of qualified doctors, dentists, ophthalmologists, nurses, and volunteers will be present to serve all visitors. No registration or prior appointment is required.

**Services Available:**
- General Medical Consultation
- Blood Pressure & Blood Sugar Screening
- Dental Check-up & Basic Treatment
- Eye Examination & Free Spectacles
- Basic Pathology Tests
- Free Medicine Distribution
- Health & Nutrition Counseling

**Who should attend:** All community members, especially those without access to regular healthcare. Priority attention given to elderly, pregnant women, and children.

**Important:** Bring any previous medical reports or prescriptions if available.`,
    status: "Upcoming",
  },
  {
    title: "Janmashtami Mahotsav & Satsang",
    slug: "janmashtami-mahotsav-satsang",
    date: "16 Aug 2025",
    time: "4:00 PM – Midnight",
    location: "Brahma Temple Complex Area",
    city: "Pushkar, Rajasthan",
    category: "Cultural",
    description:
      "Grand celebration of Shri Krishna Janmashtami with kirtan, bhajan, dramatic enactment of Krishna Leela, and midnight aarti.",
    fullDescription: `Join thousands of devotees as SDST hosts a grand Janmashtami Mahotsav in the sacred city of Pushkar. The celebration features an evening of devotional music, dramatic performances, and spiritual discourse culminating in the midnight aarti marking the birth of Lord Krishna.

**Programme:**
- 4:00 PM: Opening Ceremony & Lamp Lighting
- 4:30 PM: Krishna Leela Dramatic Performance (by Bal Sanskar students)
- 6:00 PM: Bhajan & Kirtan Session
- 7:30 PM: Discourse on the Significance of Janmashtami by Vedmurti Brajesh Guruji
- 9:00 PM: Ras Leela Performance
- 10:30 PM: Maha Aarti
- 11:30 PM: Countdown & Midnight Celebration
- 12:00 AM: Midnight Aarti, Abhishek, and Prasad Distribution

**Prasad:** Free Chhappan Bhog Prasad distributed to all attendees after midnight aarti.

**Open to all.** Families with children especially welcome.`,
    status: "Upcoming",
  },
  {
    title: "Bal Sanskar Shibir for Children",
    slug: "bal-sanskar-shibir-children",
    date: "05 Oct 2025",
    time: "9:00 AM – 4:00 PM (Daily)",
    location: "SDST Bal Sanskar Kendra",
    city: "Jaipur, Rajasthan",
    category: "Education",
    description:
      "A week-long residential camp for children aged 8-15 focusing on Gita recitation, Sanskrit, yoga, and values-based education.",
    fullDescription: `A specially designed week-long residential camp for children aged 8-15 years, conducted by SDST's experienced Bal Sanskar teachers. The Shibir combines academic learning with spiritual development in a nurturing environment.

**Curriculum:**
- Bhagwad Gita: Selected chapters with meaning and context
- Sanskrit: Alphabet, basic grammar, and conversation
- Yoga & Pranayama: Age-appropriate asanas and breathing exercises
- Values Education: Stories from Ramayana, Mahabharat, and Panchatantra
- Cultural Arts: Vedic chanting, devotional music, and traditional crafts
- Sports & Games: Team activities with a focus on discipline and cooperation

**Daily Schedule:**
- 6:00 AM: Wake-up & Morning Prayers
- 6:30 AM: Yoga & Pranayama
- 7:30 AM: Breakfast
- 8:30 AM: Academic Sessions (Sanskrit, Gita)
- 12:30 PM: Lunch & Rest
- 2:30 PM: Activity Sessions (Arts, Sports)
- 5:00 PM: Evening Prayers
- 7:00 PM: Dinner & Storytelling
- 9:00 PM: Lights Out

**Fee:** Free of cost (includes accommodation, meals, and materials).
**Eligibility:** Children aged 8-15 years. Parents must submit a consent form.`,
    status: "Upcoming",
  },
  {
    title: "Vedic Pandit Certification Ceremony",
    slug: "vedic-pandit-certification-ceremony",
    date: "20 Oct 2025",
    time: "10:00 AM – 2:00 PM",
    location: "India International Centre",
    city: "Delhi",
    category: "Gurukul",
    description:
      "Annual convocation ceremony for graduates of the Vedic Gyan Kendra Gurukul programme. Chief Guest and dignitaries to be announced.",
    fullDescription: `The annual convocation ceremony of the Vedic Gyan Kendra celebrates the achievement of students who have completed the rigorous Gurukul programme. This year, 35 graduates will receive their Vedic Pandit certification in a formal ceremony attended by scholars, dignitaries, and families.

**Programme:**
- 10:00 AM: Vedic Invocation & Lamp Lighting
- 10:30 AM: Welcome Address by Vedmurti Brajesh Guruji
- 11:00 AM: Chief Guest Address (to be announced)
- 11:30 AM: Certification Ceremony — Graduates receive certificates and traditional honours
- 12:30 PM: Vedic Recitation Demonstration by Graduates
- 1:00 PM: Vote of Thanks & Group Photo
- 1:30 PM: Prasad & Lunch

**Open to:** Families of graduates, SDST donors, volunteers, and media. Public attendance welcome — seating limited.

This ceremony represents not just academic achievement, but the continuation of an ancient lineage of Vedic scholarship that SDST is committed to preserving.`,
    status: "Upcoming",
  },
];
