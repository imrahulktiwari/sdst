"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  GraduationCap,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Library,
  Flame,
  Languages,
  History,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShlokaBlock } from "@/components/ui/ShlokaBlock";
import { CountUp } from "@/components/ui/CountUp";
import Link from "next/link";

const curriculum = [
  {
    icon: Languages,
    name: "All Four Vedas",
    desc: "Rigveda, Samaveda, Yajurveda, Atharvaveda",
  },
  {
    icon: BookOpen,
    name: "Vedic Recitation",
    desc: "Swara, Pada, Krama, Ghana Patha",
  },
  {
    icon: History,
    name: "Vedanga",
    desc: "Shiksha, Kalpa, Vyakarana, Nirukta, Chandas, Jyotisha",
  },
  {
    icon: Library,
    name: "Upanishads",
    desc: "Scriptural study of Vedanta & Brahmasutras",
  },
  {
    icon: Flame,
    name: "Vedic Ritual",
    desc: "Yajna Vidhi & Shrauta-Smarta traditions",
  },
  {
    icon: BookOpen,
    name: "Sanskrit Grammar",
    desc: "Study of Panini's Ashtadhyayi",
  },
  {
    icon: ShieldCheck,
    name: "Manuscript Preservation",
    desc: "Traditional & Digital archiving",
  },
  {
    icon: GraduationCap,
    name: "Itihas & Puranas",
    desc: "Gita, Ramayana, Mahabharat study",
  },
];

const locations = [
  { city: "Delhi", type: "Administrative & Learning Hub" },
  { city: "Varanasi", type: "Residential Gurukul (Main Campus)" },
  { city: "Jaipur", type: "Training & Archive Centre" },
  { city: "Pushkar", type: "Annual Shibir & Retreat" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export function VedicGyanPageClient() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-24 bg-navy overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 1000 1000">
            <circle
              cx="500"
              cy="500"
              r="400"
              stroke="#D4A017"
              fill="none"
              strokeWidth="2"
              strokeDasharray="10 10"
            />
            <circle
              cx="500"
              cy="500"
              r="300"
              stroke="#D4A017"
              fill="none"
              strokeWidth="1"
            />
          </svg>
        </div>

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <Badge className="bg-gold/20 text-gold border-gold/30 px-4 py-1 mb-6">
                Featured Wing
              </Badge>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-playfair text-4xl sm:text-6xl text-ivory mb-6 leading-tight"
            >
              Vedic Gyan Kendra
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="font-lora italic text-gold text-xl sm:text-2xl mb-8"
            >
              Rekindling the Sacred Science of the Vedas
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="font-devanagari text-2xl text-gold/60 mb-10"
            >
              वेदोऽखिलो धर्ममूलम्
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/donate">
                <Button className="bg-gold hover:bg-gold-dark text-navy font-semibold px-8 py-6">
                  Support a Scholar
                </Button>
              </Link>
              <Link href="/learn">
                <Button
                  variant="outline"
                  className="border-ivory/20 text-ivory hover:bg-ivory/10 px-8 py-6"
                >
                  Apply for Gurukul
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Purpose */}
      <section className="py-24 bg-ivory">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-playfair text-3xl text-navy mb-2 text-center">
              Our Purpose
            </h2>
            <div className="w-16 h-1 bg-gold rounded mx-auto mb-10" />
            <div className="space-y-6 font-lora text-charcoal/80 text-lg leading-relaxed text-center">
              <p>
                The Vedas are not ancient relics — they are a living science of
                consciousness, language, ritual, and natural law. Yet for
                generations, the authentic transmission of Vedic knowledge has
                been eroding. Vedic Gyan Kendra exists to reverse this.
              </p>
              <p>
                We identify, train, and support gifted students from across
                India to become fully qualified Vedic Pandits — custodians of an
                unbroken lineage of knowledge stretching back thousands of
                years.
              </p>
              <p>
                Under the guidance of Vedmurti Brajesh Guruji, we maintain
                rigorous standards of Vedic recitation, ritual practice, and
                scriptural understanding — ensuring that the sacred flame of
                Vedic tradition continues to burn bright for generations to
                come.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What We Teach */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-playfair text-3xl text-navy mb-2">
              What We Teach
            </h2>
            <div className="w-16 h-1 bg-gold rounded mx-auto" />
            <p className="mt-4 font-lora text-charcoal/50">
              Comprehensive Vedic studies within a traditional framework.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {curriculum.map((item, i) => (
              <motion.div key={item.name} variants={fadeUp}>
                <Card className="premium-card h-full group p-6">
                  <CardContent className="p-0">
                    <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold transition-all duration-500">
                      <item.icon className="w-5 h-5 text-gold group-hover:text-navy transition-colors" />
                    </div>
                    <h3 className="font-cormorant font-semibold text-lg text-navy mb-2 sm:text-xl">
                      {item.name}
                    </h3>
                    <p className="font-lora text-sm text-charcoal/60 leading-relaxed">
                      {item.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gurukul Programme */}
      <section className="py-24 bg-ivory">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-playfair text-3xl text-navy mb-6">
                Our Gurukul Programme
              </h2>
              <div className="space-y-6">
                {[
                  "Residential, fully supported (board + lodging + education free of cost)",
                  "Duration: 2-year intensive + 3-year advanced track",
                  "Eligibility: Boys aged 10–18, any background",
                  "Mentorship by senior Acharyas and practicing Pandits",
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <CheckCircle2 className="w-6 h-6 text-gold flex-shrink-0" />
                    <p className="font-lora text-charcoal/80 text-lg">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-12">
                <h3 className="font-cormorant font-semibold text-xl text-navy mb-4">
                  Current Locations:
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {locations.map((loc) => (
                    <div
                      key={loc.city}
                      className="p-4 bg-white rounded-xl border border-mist"
                    >
                      <p className="font-inter text-sm font-semibold text-navy">
                        {loc.city}
                      </p>
                      <p className="font-inter text-[10px] text-charcoal/40 uppercase tracking-widest">
                        {loc.type}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative p-8 border-4 border-gold rounded-3xl bg-ivory shadow-2xl"
            >
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gold rounded-full flex items-center justify-center text-navy font-playfair font-bold text-lg rotate-12 shadow-lg">
                Applying
                <br />
                Now
              </div>
              <h3 className="font-playfair text-2xl text-navy mb-6">
                Candidate Selection
              </h3>
              <p className="font-lora text-charcoal/70 mb-8 leading-relaxed">
                Selection is based on the applicant's dedication, basic
                literacy, and voice capability for recitation. Background and
                economic status are never a barrier; if the seeker is sincere,
                the Kendra provides everything.
              </p>
              <Link href="/learn" className="block">
                <Button className="w-full bg-navy py-6 text-ivory font-inter font-semibold">
                  Register for Admission Test
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {[
              { label: "Scholars Trained", value: 120, suffix: "+" },
              { label: "Schools Supported", value: 8, suffix: "" },
              { label: "Vedas Taught", value: 4, suffix: "" },
              { label: "Senior Acharyas", value: 15, suffix: "+" },
              { label: "Gita Reciters", value: 700, suffix: "+" },
              { label: "States Reached", value: 12, suffix: "+" },
            ].map((stat, i) => (
              <div key={stat.label} className="text-center group">
                <div className="font-playfair text-3xl sm:text-4xl text-gold mb-2 group-hover:scale-110 transition-transform">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="font-inter text-[10px] uppercase tracking-widest text-charcoal/50 leading-tight">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
          <p className="text-center font-lora italic text-charcoal/40 mt-12">
            Manipur → Gujarat · Kashmir → Karnataka
          </p>
        </div>
      </section>

      {/* Shloka Block */}
      <section className="py-24 bg-navy relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <ShlokaBlock
            devanagari="सर्वे भवन्तु सुखिनः। सर्वे सन्तु निरामयाः।"
            transliteration="Sarve bhavantu sukhinaḥ. Sarve santu nirāmayāḥ."
            translation="May all beings be happy. May all beings be free from illness."
            source="Brihadaranyaka Upanishad"
            variant="dark"
          />
        </div>
      </section>

      {/* How You Can Help */}
      <section className="py-24 bg-ivory">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-playfair text-3xl text-navy mb-2">
              How You Can Help
            </h2>
            <div className="w-16 h-1 bg-gold rounded mx-auto" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Sponsor a Scholar",
                desc: "Support a student's full living and education for ₹2100/month.",
                cta: "Sponsor Now",
                link: "/donate",
              },
              {
                title: "Manuscript Preservation",
                desc: "Help us archive and preserve dying Vedic palm-leaf manuscripts.",
                cta: "Donate",
                link: "/donate",
              },
              {
                title: "Volunteer Teacher",
                desc: "Qualified Sanskrit or Vedic teachers are welcome to join our faculty.",
                cta: "Join Us",
                link: "/volunteer",
              },
              {
                title: "Donate Material",
                desc: "Books, study materials, and ritual items are always gratefully received.",
                cta: "Contact",
                link: "/contact",
              },
            ].map((item, i) => (
              <Card key={i} className="premium-card h-full flex flex-col p-6">
                <CardContent className="p-0 flex flex-col flex-1">
                  <h3 className="font-cormorant font-semibold text-xl text-navy mb-3">
                    {item.title}
                  </h3>
                  <p className="font-lora text-sm text-charcoal/60 mb-6 flex-1 leading-relaxed">
                    {item.desc}
                  </p>
                  <Link href={item.link} className="block w-full">
                    <Button
                      variant="outline"
                      className="w-full border-gold text-gold hover:bg-gold hover:text-navy group"
                    >
                      {item.cta}
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
