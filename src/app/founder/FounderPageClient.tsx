"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  Quote,
  Youtube,
  Star,
  Award,
  GraduationCap,
  Heart,
  Anchor,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { useRef } from "react";

const timeline = [
  {
    year: "1972",
    title: "Early Life",
    desc: "Born into a traditional family in Varanasi, began Vedic studies at age 5.",
  },
  {
    year: "1994",
    title: "Acharya Degree",
    desc: "Completed masters in Sanskrit and Vedas from Sampurnanand Sanskrit Vishwavidyalaya.",
  },
  {
    year: "1995-2015",
    title: "Vedic Sadhana",
    desc: "Spent two decades teaching and refining Vedic recitation techniques across India.",
  },
  {
    year: "2018",
    title: "The Vision",
    desc: "Envisioned a trust that would bridge ancient wisdom with modern seva.",
  },
  {
    year: "2024",
    title: "SDST Founding",
    desc: "Established Sanatan Dharma Seva Trust to institutionalize the mission.",
  },
];

const awards = [
  { title: "Veda Ratna Award", issuer: "Kashi Vidwat Parishad", year: "2012" },
  { title: "Sanskrit Seva Samman", issuer: "Govt. of Rajasthan", year: "2018" },
  {
    title: "Cultural Ambassador",
    issuer: "Eternal Wisdom Foundation",
    year: "2021",
  },
];

export function FounderPageClient() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-24 bg-navy">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative aspect-square max-w-md mx-auto lg:mx-0 overflow-hidden rounded-2xl border-4 border-gold shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-navy/60 to-transparent z-10" />
              <div className="absolute inset-0 flex items-center justify-center bg-gold/5 group">
                <GraduationCap className="w-32 h-32 text-gold opacity-10" />
              </div>
              <div className="absolute bottom-8 left-8 z-20">
                <h1 className="font-playfair text-3xl sm:text-4xl text-ivory leading-tight">
                  Vedmurti Brajesh Guruji
                </h1>
                <p className="font-lora italic text-gold text-lg">
                  Founder, SDST
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Quote className="w-12 h-12 text-gold/30 mb-6" />
              <h2 className="font-playfair text-3xl text-ivory mb-6 leading-relaxed">
                &ldquo;Vedic wisdom is not a fragment of history; it is the
                blueprint of our consciousness. Our mission is to restore this
                blueprint in every soul.&rdquo;
              </h2>
              <div className="flex gap-4">
                <Button className="bg-gold hover:bg-gold-dark text-navy font-semibold px-6 py-5">
                  Listen to Satsang
                </Button>
                <Button
                  variant="ghost"
                  className="text-ivory hover:text-gold hover:bg-ivory/5"
                >
                  Full Biography
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Biography */}
      <section className="py-24 bg-ivory">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose-sdst"
          >
            <h2 className="font-playfair text-3xl text-navy mb-8 text-center">
              A Life Dedicated to Dharma
            </h2>
            <div className="w-16 h-1 bg-gold rounded mx-auto mb-10" />
            <p className="text-xl italic text-charcoal/70 mb-10 text-center mx-auto max-w-2xl leading-relaxed">
              &ldquo;The ancient wisdom of our Rishis is not a museum piece to
              be admired from a distance — it is a torch to be carried
              forward.&rdquo;
            </p>
            <div className="space-y-6 text-lg">
              <p>
                Vedmurti Brajesh Guruji's journey began on the ghats of
                Varanasi, where the chant of the Vedas echoes through the
                centuries. Born into a lineage of scholars, his initiation into
                Vedic recitation was early and rigorous. However, it was not
                just the memory of the verses but their living relevance that
                defined his path.
              </p>
              <p>
                After decades of deep sadhana and teaching thousands of
                students, Guruji recognized the growing gap between India's
                spiritual wealth and its modern social reality. He envisioned a
                system where the preservation of culture (Sanskriti) would be
                inseparable from the service of humanity (Seva).
              </p>
              <p>
                Under his guidance, Sanatan Dharma Seva Trust has grown from a
                vision into a nation-wide mission. Whether presiding over a Bal
                Sanskar Kendra session in Jaipur or directing flood relief
                operations in Bihar, Guruji's presence is a reminder that Dharma
                is most authentic when it is practiced.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-white overflow-hidden" ref={containerRef}>
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-playfair text-3xl text-navy mb-16 text-center">
            Life Milestones
          </h2>

          <div className="relative">
            {/* Center line */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-mist" />

            <div className="space-y-16">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className={`flex items-center gap-8 ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
                >
                  <div
                    className={`w-1/2 ${i % 2 === 0 ? "text-right" : "text-left"}`}
                  >
                    <span className="font-playfair text-4xl font-bold text-gold/30">
                      {item.year}
                    </span>
                    <h3 className="font-cormorant font-bold text-2xl text-navy mt-2">
                      {item.title}
                    </h3>
                    <p className="font-lora text-charcoal/60 mt-2 max-w-sm mx-auto mr-0">
                      {item.desc}
                    </p>
                  </div>
                  <div className="relative z-10 w-4 h-4 rounded-full bg-gold border-4 border-white shadow-md" />
                  <div className="w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-24 bg-ivory">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-playfair text-3xl text-navy mb-16 text-center">
            Awards & Recognition
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {awards.map((award, i) => (
              <Card
                key={i}
                className="border-mist bg-white hover:border-gold/30 hover:shadow-xl transition-all"
              >
                <CardContent className="p-8 text-center">
                  <Award className="w-10 h-10 text-gold mx-auto mb-4" />
                  <div className="font-playfair text-gold text-lg mb-2">
                    {award.year}
                  </div>
                  <h3 className="font-cormorant font-bold text-xl text-navy mb-2">
                    {award.title}
                  </h3>
                  <p className="font-lora text-sm text-charcoal/40">
                    {award.issuer}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Video / YouTube Section */}
      <section className="py-24 bg-navy">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-playfair text-3xl text-ivory mb-6">
                Discourses & Satsang
              </h2>
              <p className="font-lora text-ivory/60 text-lg leading-relaxed mb-8">
                Explore a collection of talks by Vedmurti Brajesh Guruji on the
                Vedas, Gita, and the path of Seva. New content is uploaded
                weekly to our YouTube channel.
              </p>
              <Link
                href="https://youtube.com/@sanatanadharmaseva"
                target="_blank"
              >
                <Button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-6">
                  <Youtube className="w-5 h-5 mr-2" />
                  Visit YouTube Channel
                </Button>
              </Link>
            </motion.div>
            <div className="aspect-video w-full bg-ivory/10 rounded-2xl border-2 border-dashed border-ivory/20 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-red-600/20 flex items-center justify-center mx-auto mb-4">
                  <Youtube className="w-8 h-8 text-red-600" />
                </div>
                <p className="font-inter text-sm text-ivory/40">
                  Latest Satsang Video Placeholder
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
