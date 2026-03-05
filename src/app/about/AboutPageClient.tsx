"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Heart,
  Scroll,
  HandHeart,
  Download,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { trustDetails } from "@/data/team";
import Link from "next/link";

const values = [
  {
    name: "Dharma",
    sanskrit: "धर्म",
    icon: BookOpen,
    description: "Living in alignment with eternal truth and natural law",
  },
  {
    name: "Seva",
    sanskrit: "सेवा",
    icon: Heart,
    description: "Selfless service as the highest form of worship",
  },
  {
    name: "Swadhyay",
    sanskrit: "स्वाध्याय",
    icon: Scroll,
    description: "The discipline of daily self-study through sacred texts",
  },
  {
    name: "Karuna",
    sanskrit: "करुणा",
    icon: HandHeart,
    description: "Compassion as the foundation of every action",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

export function AboutPageClient() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-navy">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-playfair text-4xl sm:text-5xl text-ivory mb-4"
          >
            About Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="font-lora italic text-gold/80 text-lg"
          >
            Rooted in Dharma. Driven by Seva.
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="w-16 h-1 bg-gold rounded mx-auto mt-6"
          />
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-ivory">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-playfair text-3xl text-navy mb-2">
              Our Vision & Mission
            </h2>
            <div className="w-16 h-1 bg-gold rounded mb-8" />

            <div className="space-y-6 font-lora text-charcoal/80 leading-relaxed text-base">
              <p>
                Understanding even a few injunctions of our ancient Rishis can
                release us from self-imposed bondage and reveal the full extent
                of our true personality. Sanatan Dharma Seva Trust was founded
                on this conviction — that every person carries within them the
                seed of their highest self, and our scriptures hold the key to
                its awakening.
              </p>
              <p>
                The pearls of wisdom in our sacred texts transcend the barriers
                of time and space. Values like self-discipline, self-restraint,
                and inner balance — once the cornerstone of Indian family life —
                are in serious decline today. SDST exists to rekindle these
                values. We encourage Swadhyay: the regular, reflective reading
                of the Ramayana, Bhagwad Gita, Mahabharat, and the Upanishads.
              </p>
              <p>
                Inspired by Swami Vivekananda, our mission is Karmayog — to
                reach as many souls as possible and inspire a turn toward a
                spiritual way of life. Under the guidance of Vedmurti Brajesh
                Guruji, this mission moves across India — through seva,
                discourse, Gurukul education, and dedicated institutions — each
                one a pillar in our common purpose.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-playfair text-3xl text-navy mb-2">
              Our Values
            </h2>
            <div className="w-16 h-1 bg-gold rounded mx-auto" />
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {values.map((v) => (
              <motion.div key={v.name} variants={fadeUp}>
                <Card className="h-full text-center border-mist hover:shadow-lg hover:-translate-y-1 transition-all p-6">
                  <CardContent className="p-0">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center">
                      <v.icon className="w-7 h-7 text-gold" />
                    </div>
                    <h3 className="font-cormorant font-semibold text-xl text-navy mb-1">
                      {v.name}
                    </h3>
                    <p className="font-devanagari text-gold text-lg mb-2">
                      {v.sanskrit}
                    </p>
                    <p className="font-lora text-sm text-charcoal/60">
                      {v.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Founder Message */}
      <section className="py-20 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-[120px] h-[120px] mx-auto mb-6 rounded-full border-4 border-gold bg-gradient-to-br from-navy/10 to-gold/10 flex items-center justify-center">
              <span className="font-playfair text-4xl text-gold/40">VBG</span>
            </div>
            <blockquote className="font-playfair italic text-xl text-navy/80 leading-relaxed mb-6 max-w-3xl mx-auto">
              &ldquo;Join us. Not as donors or volunteers — but as fellow
              travellers on this eternal path of Seva.&rdquo;
            </blockquote>
            <p className="font-cormorant font-semibold text-lg text-navy">
              Vedmurti Brajesh Guruji
            </p>
            <p className="font-inter text-sm text-charcoal/50">
              Founder, Sanatan Dharma Seva Trust
            </p>
            <Link href="/founder" className="inline-block mt-6">
              <Button
                variant="outline"
                className="border-navy text-navy hover:bg-navy hover:text-ivory font-inter"
              >
                Read Full Story <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Legal Registration */}
      <section id="registration" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-playfair text-3xl text-navy mb-2">
              Trust Registration
            </h2>
            <div className="w-16 h-1 bg-gold rounded mb-8" />

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <tbody className="divide-y divide-mist">
                  {[
                    ["Trust Name", trustDetails.name],
                    ["Registration No.", trustDetails.registrationNo],
                    ["Registration Date", trustDetails.registrationDate],
                    ["PAN", trustDetails.pan],
                    ["80G Certificate No.", trustDetails.certificateNo80G],
                    ["Registered Address", trustDetails.registeredAddress],
                  ].map(([label, value]) => (
                    <tr
                      key={label}
                      className="hover:bg-gold/5 transition-colors"
                    >
                      <td className="py-4 pr-8 font-inter text-sm font-semibold text-navy whitespace-nowrap">
                        {label}
                      </td>
                      <td className="py-4 font-lora text-sm text-charcoal/70">
                        {value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                variant="outline"
                className="border-mist text-navy hover:bg-navy hover:text-ivory font-inter text-sm"
              >
                <Download className="w-4 h-4 mr-2" />
                Download 80G Certificate
              </Button>
              <Button
                variant="outline"
                className="border-mist text-navy hover:bg-navy hover:text-ivory font-inter text-sm"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Registration Certificate
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
