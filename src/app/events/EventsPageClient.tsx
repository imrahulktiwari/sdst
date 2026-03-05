"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Calendar,
  Clock,
  ArrowRight,
  LayoutGrid,
  List,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { events } from "@/data/events";

const categories = [
  "All",
  "Gurukul",
  "Shibir",
  "Health Camp",
  "Cultural",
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

export function EventsPageClient() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredEvents =
    activeCategory === "All"
      ? events
      : events.filter((e) => e.category === activeCategory);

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
            Events & Programmes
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
            <span className="text-gold">Events</span>
          </motion.p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-ivory">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            {/* Filter Tabs */}
            <div className="overflow-x-auto">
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

            {/* View Toggle */}
            <div className="flex items-center gap-2 bg-white/50 p-1 rounded-lg border border-mist w-fit">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className={
                  viewMode === "grid" ? "bg-gold text-navy" : "text-charcoal/50"
                }
              >
                <LayoutGrid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className={
                  viewMode === "list" ? "bg-gold text-navy" : "text-charcoal/50"
                }
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Grid/List View */}
          {viewMode === "grid" ? (
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              key={activeCategory + "-grid"}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredEvents.map((event) => (
                <motion.div key={event.slug} variants={fadeUp}>
                  <Link href={`/events/${event.slug}`}>
                    <Card className="h-full premium-card group overflow-hidden">
                      <CardContent className="p-0">
                        <div className="h-40 bg-gradient-to-br from-navy/5 to-gold/5 flex items-center justify-center border-b border-mist">
                          <Calendar className="w-12 h-12 text-gold/30" />
                        </div>
                        <div className="p-6">
                          <div className="flex items-center gap-2 mb-3">
                            <span className="font-playfair text-sm bg-gold text-navy px-3 py-1 rounded font-semibold">
                              {event.date}
                            </span>
                            <Badge
                              className={`font-inter text-xs ${
                                event.status === "Registrations Open"
                                  ? "bg-gold/20 text-gold border-gold/30"
                                  : event.status === "Upcoming"
                                    ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                                    : "bg-mist/50 text-charcoal/40 border-mist"
                              }`}
                            >
                              {event.status}
                            </Badge>
                          </div>
                          <h3 className="font-cormorant font-semibold text-xl text-navy mb-2 group-hover:text-gold transition-colors leading-tight">
                            {event.title}
                          </h3>
                          <div className="flex items-center gap-1.5 text-charcoal/50 mb-3">
                            <MapPin className="w-3.5 h-3.5" />
                            <span className="font-inter text-xs">
                              {event.city}
                            </span>
                          </div>
                          <p className="font-lora text-sm text-charcoal/60 line-clamp-2 mb-6">
                            {event.description}
                          </p>
                          <span className="inline-flex items-center gap-1 font-inter text-sm text-gold font-medium">
                            {event.status === "Past"
                              ? "View Photos"
                              : "Register Now"}
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              key={activeCategory + "-list"}
              className="space-y-4"
            >
              {filteredEvents.map((event) => (
                <motion.div key={event.slug} variants={fadeUp}>
                  <Link href={`/events/${event.slug}`}>
                    <Card className="premium-card group">
                      <CardContent className="p-6 flex flex-col md:flex-row items-start md:items-center gap-6">
                        <div className="w-20 text-center">
                          <div className="font-playfair text-2xl font-bold text-gold">
                            {event.date.split(" ")[0]}
                          </div>
                          <div className="font-inter text-xs uppercase tracking-widest text-charcoal/40">
                            {event.date.split(" ")[1]}
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge
                              variant="outline"
                              className="text-[10px] uppercase font-inter"
                            >
                              {event.category}
                            </Badge>
                            {event.status === "Registrations Open" && (
                              <span className="text-[10px] text-emerald-600 font-inter font-bold uppercase tracking-tighter animate-pulse">
                                ● Open
                              </span>
                            )}
                          </div>
                          <h3 className="font-cormorant font-semibold text-xl text-navy group-hover:text-gold transition-colors">
                            {event.title}
                          </h3>
                          <div className="flex flex-wrap gap-4 mt-2">
                            <div className="flex items-center gap-1.5 text-charcoal/50">
                              <MapPin className="w-3.5 h-3.5" />
                              <span className="font-inter text-xs">
                                {event.city}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5 text-charcoal/50">
                              <Clock className="w-3.5 h-3.5" />
                              <span className="font-inter text-xs">
                                {event.time}
                              </span>
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="hidden md:block w-5 h-5 text-gold group-hover:translate-x-2 transition-transform" />
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}

          {filteredEvents.length === 0 && (
            <div className="text-center py-20 bg-white/50 rounded-2xl border border-dashed border-mist">
              <Calendar className="w-12 h-12 text-mist mx-auto mb-4" />
              <p className="font-lora text-charcoal/50 text-lg">
                No events found in this category.
              </p>
              <Button
                variant="link"
                onClick={() => setActiveCategory("All")}
                className="text-gold font-inter mt-2"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
