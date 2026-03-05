"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  Youtube,
  Send,
  ArrowRight,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { trustDetails } from "@/data/team";
import { toast } from "sonner";
import { useState } from "react";

const offices = [
  {
    city: "Delhi (Head Office)",
    address: "C-15, Greater Kailash-I, New Delhi - 110048",
    phone: "+91 88822 55566",
  },
  {
    city: "Varanasi",
    address: "Assi Ghat Road, Shanti Kunj, Varanasi - 221001",
    phone: "+91 99112 23344",
  },
  {
    city: "Jaipur",
    address: "B-22, Vaishali Nagar, Jaipur - 302021",
    phone: "+91 91999 11135",
  },
];

export function ContactPageClient() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Message sent!", {
        description: "Thank you for reaching out. We will respond shortly.",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <>
      <section className="pt-32 pb-24 bg-navy">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-playfair text-4xl sm:text-5xl text-ivory mb-4"
          >
            Get in Touch
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="w-16 h-1 bg-gold rounded mx-auto mb-6"
          />
          <p className="font-lora italic text-gold/80 text-lg">
            We are here to answer your questions and welcome your support.
          </p>
        </div>
      </section>

      <section className="py-20 bg-ivory">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="border-mist shadow-lg bg-white overflow-hidden">
                <CardContent className="p-8 sm:p-10">
                  <h2 className="font-playfair text-3xl text-navy mb-2">
                    Send a Message
                  </h2>
                  <p className="font-lora text-charcoal/50 mb-8">
                    Fill out the form below and our team will get back to you
                    within 24 hours.
                  </p>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-charcoal/40 font-inter">
                          Full Name
                        </label>
                        <Input
                          placeholder="John Doe"
                          className="bg-ivory/30 border-mist"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-charcoal/40 font-inter">
                          Email Address
                        </label>
                        <Input
                          type="email"
                          placeholder="email@example.com"
                          className="bg-ivory/30 border-mist"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-charcoal/40 font-inter">
                        Subject
                      </label>
                      <Input
                        placeholder="How can we help?"
                        className="bg-ivory/30 border-mist"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-charcoal/40 font-inter">
                        Message
                      </label>
                      <Textarea
                        placeholder="Share your thoughts here..."
                        className="bg-ivory/30 border-mist min-h-[150px]"
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-navy hover:bg-navy-light text-ivory py-6 font-semibold"
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                      {!isSubmitting && <Send className="ml-2 w-4 h-4" />}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-12"
            >
              <div>
                <h2 className="font-playfair text-3xl text-navy mb-8">
                  Our Offices
                </h2>
                <div className="grid gap-6">
                  {offices.map((office) => (
                    <div
                      key={office.city}
                      className="premium-card flex gap-4 p-6 group"
                    >
                      <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold transition-colors duration-500">
                        <MapPin className="w-6 h-6 text-gold group-hover:text-navy transition-colors" />
                      </div>
                      <div>
                        <h3 className="font-inter font-bold text-navy mb-1 sm:text-lg">
                          {office.city}
                        </h3>
                        <p className="font-lora text-charcoal/60 text-sm mb-2 leading-relaxed">
                          {office.address}
                        </p>
                        <p className="font-inter text-gold text-sm font-semibold hover:text-gold-dark transition-colors">
                          {office.phone}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 bg-navy rounded-2xl text-ivory">
                  <Mail className="w-8 h-8 text-gold mb-4" />
                  <h3 className="font-inter font-bold mb-1">Email Us</h3>
                  <p className="font-inter text-xs text-ivory/60 mb-2">
                    For general inquiries:
                  </p>
                  <a
                    href={`mailto:${trustDetails.email}`}
                    className="font-inter text-gold font-semibold hover:underline"
                  >
                    {trustDetails.email}
                  </a>
                </div>
                <div className="p-6 bg-gold rounded-2xl text-navy">
                  <MessageSquare className="w-8 h-8 text-navy/40 mb-4" />
                  <h3 className="font-inter font-bold mb-1">WhatsApp</h3>
                  <p className="font-inter text-xs text-navy/60 mb-2">
                    WhatsApp for quick support:
                  </p>
                  <a
                    href="https://wa.me/919199911135"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-inter text-navy font-bold hover:underline"
                  >
                    +91 91999 11135
                  </a>
                </div>
              </div>

              <div>
                <h3 className="font-inter text-xs uppercase tracking-widest text-charcoal/40 mb-4">
                  Follow Our Journey
                </h3>
                <div className="flex gap-4">
                  {[
                    {
                      icon: Instagram,
                      color: "hover:bg-pink-100 hover:text-pink-600",
                    },
                    {
                      icon: Facebook,
                      color: "hover:bg-blue-100 hover:text-blue-600",
                    },
                    {
                      icon: Youtube,
                      color: "hover:bg-red-100 hover:text-red-600",
                    },
                  ].map((Soc, i) => (
                    <button
                      key={i}
                      className={`w-12 h-12 rounded-full border border-mist flex items-center justify-center text-charcoal/40 transition-all ${Soc.color}`}
                    >
                      <Soc.icon className="w-5 h-5" />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Strip */}
      <section className="h-[400px] w-full bg-mist/20 relative overflow-hidden grayscale opacity-50">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-gold mx-auto mb-4" />
            <p className="font-inter text-sm text-charcoal/60">
              Interactive Map View
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
