"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import {
  BookOpen,
  GraduationCap,
  HeartPulse,
  UtensilsCrossed,
  Landmark,
  ChevronDown,
  Star,
  ArrowRight,
  Copy,
  Check,
  MapPin,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HeroCanvas } from "@/components/ui/HeroCanvas";
import { CountUp } from "@/components/ui/CountUp";
import { ShlokaBlock } from "@/components/ui/ShlokaBlock";
import {
  impactStats,
  donationEquivalencies,
  donationAmounts,
  wingDonationOptions,
} from "@/data/stats";
import { wings } from "@/data/wings";
import { testimonials } from "@/data/testimonials";
import { stories } from "@/data/stories";
import { newsArticles } from "@/data/news";
import { events } from "@/data/events";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const wingIcons: Record<string, React.ElementType> = {
  BookOpen,
  GraduationCap,
  HeartPulse,
  UtensilsCrossed,
  Landmark,
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const trustStripItems = [
  "🏛️ Registered Trust",
  "📜 80G Certified",
  "🇮🇳 Est. 2024",
  "✅ PAN Verified",
  "🌍 Serving Across India",
  "📖 Vedic Education",
  "🕉️ Dharma Seva",
];

const impactTicker = [
  "🌟 Ramesh from Nagpur donated ₹1100",
  "47 meals served today through Anna Seva",
  "Priya from Mumbai joined as a volunteer",
  "Health camp scheduled in Patna next week",
  "120+ Vedic scholars trained and counting",
];

export default function HomePage() {
  const [currentEquivalency, setCurrentEquivalency] = useState(0);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [tickerIndex, setTickerIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentEquivalency(
        (prev) => (prev + 1) % donationEquivalencies.length,
      );
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % impactTicker.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText("sanatanadharmaseva@upi");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const taglineWords = "Serving Humanity With Eternal Values".split(" ");

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center justify-center bg-navy overflow-hidden">
        <HeroCanvas />
        {/* Floating lotus petals */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[0, 1, 2].map((i) => (
            <svg
              key={i}
              viewBox="0 0 100 100"
              className="absolute opacity-[0.04] animate-[petal-drift_18s_ease-in-out_infinite]"
              style={{
                width: "120px",
                left: `${20 + i * 30}%`,
                top: `${15 + i * 20}%`,
                animationDelay: `${i * 5}s`,
              }}
              fill="#D4A017"
            >
              <ellipse cx="50" cy="50" rx="20" ry="45" />
            </svg>
          ))}
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-[30px]">
          {/* Divine Om Symbol */}
          <div className="relative flex items-center justify-center h-48 w-48 mx-auto mb-6">
            <motion.div
              initial={{ scale: 0, opacity: 0, rotate: -180 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{
                duration: 1.5,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.5,
              }}
              className="relative z-10 text-gold drop-shadow-[0_0_25px_rgba(212,160,23,0.6)]"
            >
              <svg viewBox="0 0 100 100" className="w-20 h-20 fill-current">
                <text
                  x="50"
                  y="65"
                  textAnchor="middle"
                  className="font-devanagari text-6xl font-bold"
                >
                  ॐ
                </text>
              </svg>
            </motion.div>

            {/* Pulsing Energy Rings */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1.8, opacity: 0 }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: 0.5 + i * 1,
                  ease: "easeOut",
                }}
                className="absolute w-20 h-20 border border-gold/30 rounded-full"
              />
            ))}

            {/* Rotating Hero Mandala Background */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute w-40 h-40 border-[0.5px] border-gold/10 rounded-full flex items-center justify-center"
            >
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-gold/30 rounded-full shadow-[0_0_8px_rgba(212,160,23,0.4)]"
                  style={{
                    transform: `rotate(${i * 45}deg) translateY(-80px)`,
                  }}
                />
              ))}
            </motion.div>
          </div>

          {/* Tagline — word by word */}
          <h1 className="font-playfair text-3xl sm:text-5xl md:text-6xl text-ivory mb-6 leading-tight">
            {taglineWords.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.08, duration: 0.5 }}
                className="inline-block mr-2 sm:mr-3"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Sub-line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="font-lora italic text-gold/80 text-lg sm:text-xl mb-10"
          >
            Rooted in Dharma. Driven by Seva.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/donate">
              <Button
                size="lg"
                className="bg-gold hover:bg-gold-dark text-navy font-inter font-semibold px-8 py-6 text-base shadow-lg hover:shadow-xl transition-all"
              >
                Donate Now
              </Button>
            </Link>
            <Link href="/about">
              <Button
                size="lg"
                variant="outline"
                className="border-ivory/40 text-ivory hover:bg-ivory/10 font-inter px-8 py-6 text-primary"
              >
                Explore Our Work
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Scroll chevron */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="w-8 h-8 text-gold/60" />
        </motion.div>
      </section>

      {/* ===== TRUST STRIP ===== */}
      <section className="bg-ivory border-y border-mist py-4 overflow-hidden">
        <div className="flex animate-[marquee_28s_linear_infinite] marquee-track whitespace-nowrap">
          {[...trustStripItems, ...trustStripItems].map((item, i) => (
            <span
              key={i}
              className="font-inter text-sm text-charcoal/70 mx-8 flex-shrink-0"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* ===== IMPACT STATS ===== */}
      <section className="py-20 bg-ivory">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {impactStats.map((stat) => {
              const IconComp = wingIcons[stat.icon];
              return (
                <motion.div key={stat.label} variants={fadeUp}>
                  <Card className="premium-card text-center p-6 group">
                    <CardContent className="p-0">
                      <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                        {IconComp && <IconComp className="w-6 h-6 text-gold" />}
                      </div>
                      <div className="font-playfair text-3xl sm:text-4xl lg:text-5xl text-gold mb-2">
                        <CountUp end={stat.value} suffix={stat.suffix} />
                      </div>
                      <p className="font-inter text-[10px] sm:text-xs text-navy font-medium uppercase tracking-widest">
                        {stat.label}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ===== MISSION SUMMARY ===== */}
      <section className="py-20 bg-ivory">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <h2 className="font-playfair text-3xl sm:text-4xl text-navy mb-2">
                Our Mission
              </h2>
              <div className="w-16 h-1 bg-gold rounded mb-8" />
              <p className="font-lora text-charcoal/80 leading-relaxed text-base mb-6">
                Understanding even a few injunctions of our ancient Rishis can
                release us from self-imposed bondage and reveal the full extent
                of our true personality. SDST exists to make this wisdom easy,
                appealing, and relevant to every seeker in the modern age.
              </p>
              <p className="font-lora text-charcoal/80 leading-relaxed text-base mb-8">
                Inspired by Swami Vivekananda, our mission is Karmayog — to
                influence as many souls as possible toward a spiritual way of
                life.
              </p>
              <Link href="/about">
                <Button
                  variant="outline"
                  className="border-navy text-navy hover:bg-navy hover:text-ivory font-inter group"
                >
                  Learn About Us
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2"
            >
              <div className="border-l-4 border-gold pl-6 py-2">
                <p className="font-playfair italic text-xl text-navy/80 leading-relaxed">
                  &ldquo;The pearls of wisdom in our scriptures transcend all
                  barriers of time and space.&rdquo;
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== OUR WINGS ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-playfair text-3xl sm:text-4xl text-navy mb-2">
              Our Wings
            </h2>
            <div className="w-16 h-1 bg-gold rounded mx-auto mb-4" />
            <p className="font-lora text-charcoal/60 max-w-xl mx-auto">
              Five pillars of service, each dedicated to a dimension of human
              upliftment.
            </p>
          </motion.div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {wings.map((wing, i) => {
              const IconComp = wingIcons[wing.icon];
              const isFeatured = wing.slug === "vedic-gyan";
              return (
                <motion.div
                  key={wing.slug}
                  variants={fadeUp}
                  className={i >= 3 ? "sm:col-span-1" : ""}
                >
                  <Link href={`/wings/${wing.slug}`}>
                    <Card
                      className={`h-full p-6 transition-all cursor-pointer group premium-card ${
                        isFeatured ? "border-gold bg-gold/5" : ""
                      }`}
                    >
                      <CardContent className="p-0">
                        <div className="flex items-start justify-between mb-4">
                          <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                            {IconComp && (
                              <IconComp className="w-6 h-6 text-gold" />
                            )}
                          </div>
                          {isFeatured && (
                            <Badge className="bg-gold/20 text-gold border-gold/30 font-inter text-xs">
                              Featured Wing
                            </Badge>
                          )}
                        </div>
                        <h3 className="font-cormorant font-semibold text-xl text-navy mb-2">
                          {wing.name}
                        </h3>
                        <p className="font-lora text-sm text-charcoal/60 mb-4 leading-relaxed">
                          {wing.tagline}
                        </p>
                        <span className="inline-flex items-center gap-1 font-inter text-sm text-gold group-hover:text-gold-dark transition-colors">
                          Explore
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ===== LATEST NEWS ===== */}
      <section className="py-20 bg-ivory">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-playfair text-3xl sm:text-4xl text-navy mb-2">
              Latest News & Updates
            </h2>
            <div className="w-16 h-1 bg-gold rounded mx-auto" />
          </motion.div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {newsArticles.slice(0, 3).map((article) => (
              <motion.div key={article.slug} variants={fadeUp}>
                <Link href={`/news/${article.slug}`}>
                  <Card className="h-full premium-card group overflow-hidden">
                    <div className="h-48 bg-gradient-to-br from-navy/5 to-gold/5 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                      <BookOpen className="w-12 h-12 text-gold/30" />
                    </div>
                    <CardContent className="p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="font-inter text-xs bg-gold/10 text-gold px-2 py-1 rounded">
                          {article.date}
                        </span>
                        <Badge
                          variant="secondary"
                          className="font-inter text-xs"
                        >
                          {article.category}
                        </Badge>
                      </div>
                      <h3 className="font-cormorant font-semibold text-lg text-navy mb-2 group-hover:text-gold transition-colors leading-snug">
                        {article.title}
                      </h3>
                      <p className="font-lora text-sm text-charcoal/60 line-clamp-2 mb-3">
                        {article.excerpt}
                      </p>
                      <span className="inline-flex items-center gap-1 font-inter text-sm text-gold">
                        Read More <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
          <div className="text-center mt-10">
            <Link href="/news">
              <Button
                variant="outline"
                className="border-navy text-navy hover:bg-navy hover:text-ivory font-inter"
              >
                View All News <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== UPCOMING EVENTS ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-playfair text-3xl sm:text-4xl text-navy mb-2">
              Upcoming Events & Programmes
            </h2>
            <div className="w-16 h-1 bg-gold rounded mx-auto" />
          </motion.div>

          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="mx-auto flex w-fit mb-8">
              <TabsTrigger value="upcoming" className="font-inter">
                Upcoming
              </TabsTrigger>
              <TabsTrigger value="past" className="font-inter">
                Past
              </TabsTrigger>
            </TabsList>
            <TabsContent value="upcoming">
              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="grid md:grid-cols-3 gap-6"
              >
                {events
                  .filter((e) => e.status !== "Past")
                  .slice(0, 3)
                  .map((event) => (
                    <motion.div key={event.slug} variants={fadeUp}>
                      <Link href={`/events/${event.slug}`}>
                        <Card className="h-full border-mist hover:shadow-lg transition-all group">
                          <CardContent className="p-5">
                            <div className="flex items-center gap-2 mb-3">
                              <span className="font-playfair text-sm bg-gold text-navy px-3 py-1 rounded font-semibold">
                                {event.date}
                              </span>
                              <Badge
                                className={`font-inter text-xs ${
                                  event.status === "Registrations Open"
                                    ? "bg-gold/20 text-gold border-gold/30"
                                    : "bg-emerald-50 text-emerald-600 border-emerald-200"
                                }`}
                              >
                                {event.status}
                              </Badge>
                            </div>
                            <h3 className="font-cormorant font-semibold text-lg text-navy mb-2 group-hover:text-gold transition-colors">
                              {event.title}
                            </h3>
                            <div className="flex items-center gap-1.5 text-charcoal/50 mb-3">
                              <MapPin className="w-3.5 h-3.5" />
                              <span className="font-inter text-xs">
                                {event.city}
                              </span>
                            </div>
                            <p className="font-lora text-sm text-charcoal/60 line-clamp-2 mb-4">
                              {event.description}
                            </p>
                            <span className="inline-flex items-center gap-1 font-inter text-sm text-gold">
                              Register <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </CardContent>
                        </Card>
                      </Link>
                    </motion.div>
                  ))}
              </motion.div>
            </TabsContent>
            <TabsContent value="past">
              <div className="text-center py-12">
                <p className="font-lora text-charcoal/50">
                  Past events will be shown here after they conclude.
                </p>
              </div>
            </TabsContent>
          </Tabs>

          <div className="text-center mt-10">
            <Link href="/events">
              <Button
                variant="outline"
                className="border-navy text-navy hover:bg-navy hover:text-ivory font-inter"
              >
                View All Events <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== VEDIC GYAN SPOTLIGHT ===== */}
      <section className="py-20 bg-navy relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Badge className="bg-gold/20 text-gold border-gold/30 font-inter mb-4">
                Featured Wing
              </Badge>
              <h2 className="font-playfair text-3xl sm:text-4xl text-ivory mb-6">
                Vedic Gyan Kendra
              </h2>
              <p className="font-lora text-ivory/70 leading-relaxed mb-6">
                Training and supporting the next generation of Vedic scholars
                through authentic Gurukul education. Preserving the sacred
                science of the Vedas for future generations.
              </p>
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="text-center">
                  <div className="font-playfair text-2xl text-gold">120+</div>
                  <div className="font-inter text-xs text-ivory/50">
                    Scholars
                  </div>
                </div>
                <div className="text-center">
                  <div className="font-playfair text-2xl text-gold">8</div>
                  <div className="font-inter text-xs text-ivory/50">
                    Schools
                  </div>
                </div>
                <div className="text-center">
                  <div className="font-playfair text-2xl text-gold">4</div>
                  <div className="font-inter text-xs text-ivory/50">
                    Vedas Taught
                  </div>
                </div>
              </div>
              <Link href="/donate">
                <Button className="bg-gold hover:bg-gold-dark text-navy font-inter font-semibold">
                  Support a Vedic Scholar{" "}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <ShlokaBlock
                devanagari="वेदोऽखिलो धर्ममूलम्"
                transliteration="Vedo'khilo dharma-mūlam"
                translation="The Veda is the root of all Dharma."
                source="Manusmriti 2.6"
                variant="dark"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== QR DONATION ===== */}
      <section className="py-20 bg-navy">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-playfair text-3xl text-ivory mb-6">
                Make a Difference Today
              </h2>

              {/* Rotating impact text */}
              <div className="h-12 mb-6 relative">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentEquivalency}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="font-lora italic text-gold/80 text-base absolute"
                  >
                    {donationEquivalencies[currentEquivalency]}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Wing selector */}
              <div className="mb-6">
                <label className="font-inter text-xs text-ivory/50 mb-2 block uppercase tracking-wider">
                  Donate to
                </label>
                <Select defaultValue="general">
                  <SelectTrigger className="bg-ivory/10 border-ivory/20 text-ivory font-inter">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {wingDonationOptions.map((opt) => (
                      <SelectItem
                        key={opt.value}
                        value={opt.value}
                        className="font-inter"
                      >
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Amount chips */}
              <div className="flex flex-wrap gap-3 mb-6">
                {donationAmounts.map((amt) => (
                  <Button
                    key={amt.value}
                    variant={
                      selectedAmount === amt.value ? "default" : "outline"
                    }
                    onClick={() => setSelectedAmount(amt.value)}
                    className={`font-inter transition-all ${
                      selectedAmount === amt.value
                        ? "bg-gold text-navy hover:bg-gold-dark"
                        : "border-ivory/20 text-ivory/70 hover:border-gold hover:text-gold"
                    }`}
                  >
                    {amt.label}
                  </Button>
                ))}
              </div>

              <p className="font-inter text-xs text-ivory/40 mb-2">
                📜 All donations are eligible for tax deduction under Section
                80G
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              {/* QR Placeholder */}
              <div className="w-[280px] h-[280px] mx-auto mb-6 border-2 border-gold rounded-2xl overflow-hidden bg-white shadow-xl animate-[qr-pulse_2.5s_ease-in-out_infinite]">
                <img
                  src="/images/qr-payment.jpg"
                  alt="SDST QR Code for Payment"
                  className="w-full h-full object-contain p-2"
                />
              </div>

              {/* UPI ID */}
              <div className="flex items-center justify-center gap-3 mb-4">
                <code className="font-inter text-sm text-ivory/70 bg-ivory/10 px-4 py-2 rounded-lg">
                  sanatanadharmaseva@upi
                </code>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCopy}
                  className="text-ivory/50 hover:text-gold"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              </div>

              {/* Payment steps */}
              <div className="grid grid-cols-4 gap-2 text-center">
                {["Select Amount", "Scan QR", "Pay", "Send Screenshot"].map(
                  (step, i) => (
                    <div key={step}>
                      <div className="w-8 h-8 mx-auto mb-1 rounded-full bg-gold flex items-center justify-center font-inter text-xs text-navy font-bold">
                        {i + 1}
                      </div>
                      <p className="font-inter text-[10px] text-ivory/50">
                        {step}
                      </p>
                    </div>
                  ),
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== IMPACT TICKER ===== */}
      <section className="bg-ivory border-y border-mist py-3 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={tickerIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="font-inter text-sm text-charcoal/60"
            >
              {impactTicker[tickerIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 bg-ivory">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-playfair text-3xl sm:text-4xl text-navy mb-2">
              Voices of Impact
            </h2>
            <div className="w-16 h-1 bg-gold rounded mx-auto" />
          </motion.div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {testimonials.map((t, i) => (
              <motion.div key={i} variants={fadeUp}>
                <Card className="h-full border-mist p-6">
                  <CardContent className="p-0">
                    <div className="flex gap-0.5 mb-4">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                      ))}
                    </div>
                    <p className="font-lora italic text-charcoal/70 leading-relaxed mb-4">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <p className="font-inter text-sm font-semibold text-navy">
                      {t.name}
                    </p>
                    <p className="font-inter text-xs text-charcoal/50">
                      {t.city}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== FOUNDER QUOTE ===== */}
      <section className="py-20 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {/* Avatar */}
            <div className="w-[180px] h-[180px] mx-auto mb-8 rounded-full border-4 border-gold bg-gradient-to-br from-navy/10 to-gold/10 flex items-center justify-center">
              <span className="font-playfair text-6xl text-gold/30">VBG</span>
            </div>
            <blockquote className="font-playfair italic text-xl sm:text-2xl text-navy/80 leading-relaxed mb-6 max-w-3xl mx-auto">
              &ldquo;The ancient wisdom of our Rishis is not a museum piece to
              be admired from a distance — it is a torch to be carried forward.
              Every child who learns a Vedic verse, every family fed through
              Anna Seva, every Pandit trained in our Gurukul — these are not
              charity acts. They are acts of Dharma. They are what it means to
              be human.&rdquo;
            </blockquote>
            <p className="font-cormorant font-semibold text-lg text-navy">
              Vedmurti Brajesh Guruji
            </p>
            <p className="font-inter text-sm text-charcoal/50">
              Founder, Sanatan Dharma Seva Trust
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== STORIES PREVIEW ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-playfair text-3xl sm:text-4xl text-navy mb-2">
              Stories of Change
            </h2>
            <div className="w-16 h-1 bg-gold rounded mx-auto" />
          </motion.div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {stories.map((story) => (
              <motion.div key={story.slug} variants={fadeUp}>
                <Link href={`/stories/${story.slug}`}>
                  <Card className="h-full border-mist hover:shadow-lg transition-all group overflow-hidden">
                    <div className="h-40 bg-gradient-to-br from-gold/5 to-navy/5 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center">
                        <span className="font-playfair text-2xl text-gold/50">
                          {story.name[0]}
                        </span>
                      </div>
                    </div>
                    <CardContent className="p-5">
                      <p className="font-inter text-xs text-charcoal/50 mb-1 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {story.location}
                      </p>
                      <h3 className="font-cormorant font-semibold text-lg text-navy mb-2 group-hover:text-gold transition-colors">
                        {story.name}
                      </h3>
                      <p className="font-lora italic text-sm text-charcoal/60 line-clamp-2 mb-3">
                        &ldquo;{story.quote}&rdquo;
                      </p>
                      <span className="inline-flex items-center gap-1 font-inter text-sm text-gold">
                        Read Story <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
