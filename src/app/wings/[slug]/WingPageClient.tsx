"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  HelpCircle,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Wing } from "@/data/wings";
import Link from "next/link";

interface Props {
  wing: Wing;
}

export function WingPageClient({ wing }: Props) {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-24 bg-navy">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 flex justify-center"
          >
            <Badge className="bg-gold/20 text-gold border-gold/30 px-4 py-1">
              SDST Wings
            </Badge>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-playfair text-4xl sm:text-6xl text-ivory mb-6"
          >
            {wing.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="font-lora italic text-gold text-xl"
          >
            {wing.tagline}
          </motion.p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-24 bg-ivory">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-playfair text-3xl text-navy mb-6">
                Our Mission
              </h2>
              <p className="font-lora text-charcoal/80 text-lg leading-relaxed mb-8">
                {wing.description}
              </p>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <CheckCircle2 className="w-6 h-6 text-gold flex-shrink-0" />
                  <p className="font-inter text-sm text-charcoal/70">
                    Verified impact and transparent operations.
                  </p>
                </div>
                {wing.stats.map((stat, i) => (
                  <div key={i} className="flex gap-3">
                    <CheckCircle2 className="w-6 h-6 text-gold flex-shrink-0" />
                    <p className="font-inter text-sm text-charcoal/70">
                      {stat.label}: <strong>{stat.value}</strong>
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                <Link href="/donate">
                  <Button className="bg-gold text-navy hover:bg-gold-dark font-semibold px-8 py-6">
                    Support this Wing
                  </Button>
                </Link>
              </div>
            </motion.div>
            <div className="aspect-square bg-white rounded-3xl border border-mist flex items-center justify-center p-12 shadow-xl">
              <div className="text-center">
                <div className="w-24 h-24 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-12 h-12 text-gold" />
                </div>
                <h3 className="font-playfair text-xl text-navy mb-4">
                  A Legacy of Service
                </h3>
                <p className="font-lora text-sm text-charcoal/50">
                  Join us in our efforts to make a tangible difference through{" "}
                  {wing.name.toLowerCase()}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-navy rounded-3xl p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full -mr-32 -mt-32" />
            <h2 className="font-playfair text-3xl text-ivory mb-6 relative z-10">
              Have questions about our {wing.name}?
            </h2>
            <p className="font-lora text-ivory/60 text-lg mb-8 relative z-10">
              We are happy to provide more details about our programmes and how
              you can get involved.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <Link href="/contact">
                <Button
                  variant="outline"
                  className="border-gold text-gold hover:bg-gold hover:text-navy px-8 py-6"
                >
                  Contact Coordinator
                </Button>
              </Link>
              <Link href="/volunteer">
                <Button className="bg-ivory text-navy hover:bg-ivory/90 px-8 py-6">
                  Volunteer Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
