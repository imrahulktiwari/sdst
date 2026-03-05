"use client";

import { motion } from "framer-motion";
import {
  TrendingUp,
  Users,
  Heart,
  BookOpen,
  Map,
  CheckCircle2,
  Quote,
  Youtube,
  Star,
  Award,
  GraduationCap,
  Anchor,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { impactStats } from "@/data/stats";
import { stories } from "@/data/stories";
import Link from "next/link";

const growthData = [
  { year: "2020", recipients: 450, schools: 2 },
  { year: "2021", recipients: 1200, schools: 3 },
  { year: "2022", recipients: 2800, schools: 5 },
  { year: "2023", recipients: 5600, schools: 7 },
  { year: "2024", recipients: 8200, schools: 9 },
];

const allocationData = [
  { name: "Vedic Education", value: 40, color: "#D4A017" },
  { name: "Healthcare", value: 25, color: "#1A237E" },
  { name: "Food Relief", value: 20, color: "#C5A059" },
  { name: "Cultural Preservation", value: 15, color: "#B8860B" },
];

export function ImpactPageClient() {
  return (
    <>
      <section className="pt-32 pb-24 bg-navy">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-playfair text-4xl sm:text-5xl text-ivory mb-4"
          >
            Measurable Impact
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="w-16 h-1 bg-gold rounded mx-auto mb-6"
          />
          <p className="font-lora italic text-gold/80 text-lg">
            Transparency in transformation. Results in real-time.
          </p>
        </div>
      </section>

      {/* KPI Grid */}
      <section className="py-20 bg-ivory">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {impactStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="premium-card p-6 text-center"
              >
                <div className="text-2xl sm:text-3xl font-playfair text-navy mb-2">
                  {stat.value}
                  {stat.suffix}
                </div>
                <p className="text-[10px] sm:text-xs uppercase tracking-widest text-charcoal/40 font-inter">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Growth Chart */}
            <Card className="border-mist">
              <CardHeader>
                <CardTitle className="font-playfair text-xl text-navy flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-gold" />
                  Beneficiary Growth
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={growthData}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#E5E5E5"
                      />
                      <XAxis
                        dataKey="year"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: "#737373" }}
                      />
                      <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: "#737373" }}
                      />
                      <Tooltip
                        contentStyle={{
                          borderRadius: "12px",
                          border: "none",
                          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                        }}
                        cursor={{ fill: "rgba(212, 160, 23, 0.05)" }}
                      />
                      <Bar
                        dataKey="recipients"
                        fill="#D4A017"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Allocation Chart */}
            <Card className="border-mist">
              <CardHeader>
                <CardTitle className="font-playfair text-xl text-navy flex items-center gap-2">
                  <Heart className="w-5 h-5 text-gold" />
                  Donation Allocation (%)
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col md:flex-row items-center justify-around p-6">
                <div className="h-[250px] w-full max-w-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={allocationData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={8}
                        dataKey="value"
                      >
                        {allocationData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-3 mt-6 sm:mt-0">
                  {allocationData.map((item) => (
                    <div key={item.name} className="flex items-center gap-3">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="font-inter text-xs text-charcoal/60">
                        {item.name} ({item.value}%)
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Proof of Work */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-3xl text-navy mb-2">
              Proof of Work
            </h2>
            <div className="w-16 h-1 bg-gold rounded mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              {[
                {
                  title: "80G Certified",
                  desc: "Every donation is tax deductible and fully receipted.",
                },
                {
                  title: "Annual Audits",
                  desc: "Financial statements are audited annually by independent firms.",
                },
                {
                  title: "Direct Distribution",
                  desc: "No middle-tier operational costs; 90%+ goes to direct seva.",
                },
                {
                  title: "On-Ground Verification",
                  desc: "Periodic physical inspections of all Gurukuls and health camps.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex gap-4"
                >
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 flex-shrink-0" />
                  <div>
                    <h4 className="font-inter font-bold text-navy mb-1">
                      {item.title}
                    </h4>
                    <p className="font-lora text-sm text-charcoal/60">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="relative p-1 bg-gradient-to-br from-gold/30 to-navy/30 rounded-3xl overflow-hidden shadow-2xl">
              <div className="bg-white rounded-[20px] p-8 md:p-12">
                <h3 className="font-playfair text-2xl text-navy mb-6">
                  Transparency Commitment
                </h3>
                <p className="font-lora text-charcoal/70 mb-8 leading-relaxed">
                  "At Sanatan Dharma Seva Trust, we believe that transparency is
                  the bridge between intention and impact. Our supporters
                  deserve to know exactly how their contributions are being used
                  to serve the Vedic tradition and humanity."
                </p>
                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    className="border-mist text-navy font-inter text-sm"
                  >
                    Download Audit 23-24
                  </Button>
                  <Button className="bg-navy text-ivory font-inter text-sm">
                    Our Ethics Policy
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stories */}
      <section className="py-24 bg-ivory">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="font-playfair text-3xl text-navy mb-16 text-center">
            Voices of Transformation
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {stories.map((story) => (
              <Card
                key={story.slug}
                className="border-mist hover:shadow-xl transition-all h-full bg-white"
              >
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center mb-6">
                    <Users className="w-6 h-6 text-gold" />
                  </div>
                  <blockquote className="font-lora italic text-charcoal/80 mb-6 flex-1">
                    "{story.quote}"
                  </blockquote>
                  <div className="border-t border-mist pt-4">
                    <div className="font-playfair font-bold text-navy">
                      {story.name}
                    </div>
                    <div className="font-inter text-xs text-charcoal/40 uppercase tracking-widest">
                      {story.location}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-16">
            <Link href="/donate">
              <Button className="bg-gold hover:bg-gold-dark text-navy font-playfair font-bold text-lg px-10 py-8 shadow-xl hover:-translate-y-1 transition-all">
                Help Us Create More Stories
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
