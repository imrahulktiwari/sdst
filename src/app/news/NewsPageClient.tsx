"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { newsArticles } from "@/data/news";

const categories = [
  "All",
  "Trust News",
  "Health",
  "Events",
  "Seva",
  "Education",
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

export function NewsPageClient() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? newsArticles
      : newsArticles.filter((a) => a.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-12 bg-navy">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-playfair text-4xl sm:text-5xl text-ivory mb-4"
          >
            News & Updates
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-inter text-sm text-ivory/50"
          >
            <Link href="/" className="hover:text-gold transition-colors">
              Home
            </Link>
            <span className="mx-2">→</span>
            <span className="text-gold">News</span>
          </motion.p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-ivory">
        <div className="max-w-6xl mx-auto px-4">
          {/* Filter Tabs */}
          <div className="mb-10 overflow-x-auto">
            <Tabs value={activeCategory} onValueChange={setActiveCategory}>
              <TabsList className="inline-flex w-auto">
                {categories.map((cat) => (
                  <TabsTrigger
                    key={cat}
                    value={cat}
                    className="font-inter text-sm whitespace-nowrap"
                  >
                    {cat}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          {/* Grid */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            key={activeCategory}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((article) => (
              <motion.div key={article.slug} variants={fadeUp}>
                <Link href={`/news/${article.slug}`}>
                  <Card className="h-full border-mist hover:shadow-lg transition-all group overflow-hidden">
                    <div className="h-48 bg-gradient-to-br from-navy/5 to-gold/5 flex items-center justify-center">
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

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="font-lora text-charcoal/50">
                No articles found in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
