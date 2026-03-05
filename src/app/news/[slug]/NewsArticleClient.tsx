"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  BookOpen,
  ArrowRight,
  Clock,
  Share2,
  Copy,
  Check,
  Calendar,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { NewsArticle } from "@/data/news";
import { events } from "@/data/events";
import { useState } from "react";

interface Props {
  article: NewsArticle;
  relatedArticles: NewsArticle[];
}

export function NewsArticleClient({ article, relatedArticles }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const upcomingEvents = events.filter((e) => e.status !== "Past").slice(0, 3);

  return (
    <>
      {/* Hero Image */}
      <section className="pt-20">
        <div className="h-[40vh] bg-gradient-to-br from-navy to-navy-light flex items-center justify-center">
          <BookOpen className="w-20 h-20 text-gold/20" />
        </div>
      </section>

      {/* Article */}
      <section className="py-12 bg-ivory">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <Badge className="bg-gold/10 text-gold border-gold/20 font-inter">
                  {article.category}
                </Badge>
                <span className="font-inter text-sm text-charcoal/50">
                  {article.date}
                </span>
                <span className="flex items-center gap-1 font-inter text-sm text-charcoal/50">
                  <Clock className="w-3.5 h-3.5" />
                  {article.readingTime}
                </span>
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-playfair text-3xl sm:text-4xl text-navy mb-4 leading-tight"
              >
                {article.title}
              </motion.h1>

              <p className="font-inter text-sm text-charcoal/50 mb-8">
                By{" "}
                <span className="text-navy font-medium">
                  Sanatan Dharma Seva Trust
                </span>
              </p>

              {/* Article content */}
              <div className="prose-sdst">
                {article.content.split("\n\n").map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              {/* Share row */}
              <div className="mt-10 pt-6 border-t border-mist flex items-center gap-4">
                <span className="font-inter text-sm text-charcoal/50">
                  Share:
                </span>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(article.title + " - " + (typeof window !== "undefined" ? window.location.href : ""))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center text-white hover:opacity-80 transition-opacity"
                >
                  <Share2 className="w-4 h-4" />
                </a>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCopyLink}
                  className="flex items-center gap-2 text-charcoal/50 hover:text-gold"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  {copied ? "Copied!" : "Copy link"}
                </Button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Upcoming Events Widget */}
              <Card className="border-mist">
                <CardContent className="p-5">
                  <h3 className="font-cormorant font-semibold text-lg text-navy mb-4">
                    Upcoming Events
                  </h3>
                  <div className="space-y-3">
                    {upcomingEvents.map((event) => (
                      <Link
                        key={event.slug}
                        href={`/events/${event.slug}`}
                        className="block p-3 rounded-lg hover:bg-gold/5 transition-colors"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <Calendar className="w-3.5 h-3.5 text-gold" />
                          <span className="font-inter text-xs text-gold">
                            {event.date}
                          </span>
                        </div>
                        <p className="font-inter text-sm text-navy hover:text-gold transition-colors">
                          {event.title}
                        </p>
                      </Link>
                    ))}
                  </div>
                  <Link href="/events" className="block mt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full font-inter text-sm border-mist"
                    >
                      View All Events
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Donate CTA */}
              <Card className="border-gold bg-gold/5">
                <CardContent className="p-5 text-center">
                  <h3 className="font-cormorant font-semibold text-lg text-navy mb-2">
                    Support Our Mission
                  </h3>
                  <p className="font-lora text-sm text-charcoal/60 mb-4">
                    Your donation helps us continue our work in education,
                    healthcare, and seva.
                  </p>
                  <Link href="/donate">
                    <Button className="w-full bg-gold hover:bg-gold-dark text-navy font-inter font-semibold">
                      Donate Now
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Related News */}
          <div className="mt-16">
            <h2 className="font-playfair text-2xl text-navy mb-6">
              Related News
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedArticles.map((related) => (
                <Link key={related.slug} href={`/news/${related.slug}`}>
                  <Card className="h-full border-mist hover:shadow-lg transition-all group">
                    <CardContent className="p-5">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-inter text-xs text-gold">
                          {related.date}
                        </span>
                        <Badge
                          variant="secondary"
                          className="font-inter text-xs"
                        >
                          {related.category}
                        </Badge>
                      </div>
                      <h3 className="font-cormorant font-semibold text-base text-navy group-hover:text-gold transition-colors line-clamp-2">
                        {related.title}
                      </h3>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
