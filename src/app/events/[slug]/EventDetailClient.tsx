"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import {
  MapPin,
  Calendar,
  Clock,
  Share2,
  Copy,
  Check,
  Info,
  Users,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { SDSTEvent } from "@/data/events";
import Link from "next/link";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Invalid Indian phone number"),
  city: z.string().min(2, "City is required"),
  attendees: z.number().min(1, "At least 1 attendee required"),
  message: z.string().optional(),
});

interface Props {
  event: SDSTEvent;
  relatedEvents: SDSTEvent[];
}

export function EventDetailClient({ event, relatedEvents }: Props) {
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      city: "",
      attendees: 1,
      message: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    console.log("Form values:", values);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast.success("Registration received!", {
      description: "A confirmation will be sent to your email shortly.",
    });
    form.reset();
    setIsSubmitting(false);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* Hero Header */}
      <section className="pt-20">
        <div className="h-[40vh] bg-gradient-to-br from-navy to-navy-light flex flex-col items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-16 h-16 rounded-full bg-gold/10 border-2 border-gold flex items-center justify-center mb-6"
          >
            <Calendar className="w-8 h-8 text-gold" />
          </motion.div>
          <Badge className="mb-4 bg-gold/20 text-gold border-gold/30 hover:bg-gold/30">
            {event.category}
          </Badge>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-playfair text-3xl sm:text-5xl text-ivory max-w-3xl leading-tight"
          >
            {event.title}
          </motion.h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-ivory">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Left Column: Details */}
            <div className="lg:col-span-7 space-y-10">
              {/* Event Info Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-6 rounded-2xl border border-mist shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="font-inter text-[10px] text-charcoal/40 uppercase tracking-widest">
                      Date
                    </p>
                    <p className="font-inter text-sm font-semibold text-navy">
                      {event.date}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="font-inter text-[10px] text-charcoal/40 uppercase tracking-widest">
                      Time
                    </p>
                    <p className="font-inter text-sm font-semibold text-navy">
                      {event.time}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="font-inter text-[10px] text-charcoal/40 uppercase tracking-widest">
                      Venue
                    </p>
                    <p className="font-inter text-sm font-semibold text-navy">
                      {event.location}
                    </p>
                    <p className="font-inter text-xs text-charcoal/50">
                      {event.city}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                    <Info className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="font-inter text-[10px] text-charcoal/40 uppercase tracking-widest">
                      Status
                    </p>
                    <p
                      className={`font-inter text-sm font-semibold ${event.status === "Past" ? "text-charcoal/40" : "text-emerald-600"}`}
                    >
                      {event.status}
                    </p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-6">
                <h2 className="font-playfair text-2xl text-navy">
                  About the Event
                </h2>
                <div className="prose-sdst">
                  {event.fullDescription.split("\n\n").map((para, i) => (
                    <p key={i} className="mb-4">
                      {para}
                    </p>
                  ))}
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="space-y-4">
                <h2 className="font-playfair text-2xl text-navy">Location</h2>
                <div className="aspect-video w-full bg-mist/30 rounded-2xl border-2 border-dashed border-mist flex flex-col items-center justify-center text-center p-8">
                  <MapPin className="w-10 h-10 text-gold mb-3" />
                  <p className="font-inter text-sm text-charcoal/60 max-w-sm">
                    Interactive map integration requires a Google Maps API Key.
                  </p>
                  <p className="font-inter text-xs text-charcoal/40 mt-2">
                    {event.location}, {event.city}
                  </p>
                </div>
              </div>

              {/* Share */}
              <div className="flex items-center gap-4 pt-6 border-t border-mist">
                <span className="font-inter text-sm text-charcoal/50">
                  Share Event:
                </span>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`${event.title} - Join me at ${event.date} in ${event.city}! info: ${typeof window !== "undefined" ? window.location.href : ""}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center text-white hover:shadow-lg transition-all"
                >
                  <Share2 className="w-5 h-5" />
                </a>
                <Button
                  variant="ghost"
                  onClick={handleCopyLink}
                  className="flex items-center gap-2 text-charcoal/50 hover:text-gold"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  {copied ? "Link Copied" : "Copy Link"}
                </Button>
              </div>
            </div>

            {/* Right Column: Registration Form */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 space-y-8">
                {event.status !== "Past" ? (
                  <Card className="border-gold shadow-xl">
                    <CardContent className="p-8">
                      <h3 className="font-playfair text-2xl text-navy mb-2">
                        Register Now
                      </h3>
                      <p className="font-lora text-sm text-charcoal/60 mb-8">
                        Join us for this sacred programme. Please fill in your
                        details below.
                      </p>

                      <Form {...form}>
                        <form
                          onSubmit={form.handleSubmit(onSubmit)}
                          className="space-y-4"
                        >
                          <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="font-inter text-xs uppercase tracking-wider text-charcoal/40">
                                  Full Name
                                </FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="Enter your name"
                                    {...field}
                                    className="bg-ivory/50 border-mist"
                                  />
                                </FormControl>
                                <FormMessage className="text-xs" />
                              </FormItem>
                            )}
                          />
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <FormField
                              control={form.control}
                              name="email"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="font-inter text-xs uppercase tracking-wider text-charcoal/40">
                                    Email
                                  </FormLabel>
                                  <FormControl>
                                    <Input
                                      placeholder="email@example.com"
                                      {...field}
                                      className="bg-ivory/50 border-mist"
                                    />
                                  </FormControl>
                                  <FormMessage className="text-xs" />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={form.control}
                              name="phone"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="font-inter text-xs uppercase tracking-wider text-charcoal/40">
                                    Phone
                                  </FormLabel>
                                  <FormControl>
                                    <Input
                                      placeholder="10-digit mobile"
                                      {...field}
                                      className="bg-ivory/50 border-mist"
                                    />
                                  </FormControl>
                                  <FormMessage className="text-xs" />
                                </FormItem>
                              )}
                            />
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <FormField
                              control={form.control}
                              name="city"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="font-inter text-xs uppercase tracking-wider text-charcoal/40">
                                    City
                                  </FormLabel>
                                  <FormControl>
                                    <Input
                                      placeholder="Your city"
                                      {...field}
                                      className="bg-ivory/50 border-mist"
                                    />
                                  </FormControl>
                                  <FormMessage className="text-xs" />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={form.control}
                              name="attendees"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="font-inter text-xs uppercase tracking-wider text-charcoal/40">
                                    Attendees
                                  </FormLabel>
                                  <FormControl>
                                    <Input
                                      type="number"
                                      {...field}
                                      className="bg-ivory/50 border-mist"
                                    />
                                  </FormControl>
                                  <FormMessage className="text-xs" />
                                </FormItem>
                              )}
                            />
                          </div>
                          <FormField
                            control={form.control}
                            name="message"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="font-inter text-xs uppercase tracking-wider text-charcoal/40">
                                  Message (Optional)
                                </FormLabel>
                                <FormControl>
                                  <Textarea
                                    placeholder="Any specific instructions or questions?"
                                    className="bg-ivory/50 border-mist min-h-[100px]"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage className="text-xs" />
                              </FormItem>
                            )}
                          />
                          <Button
                            type="submit"
                            className="w-full bg-navy hover:bg-navy-light text-ivory font-inter font-semibold py-6 mt-4"
                            disabled={isSubmitting}
                          >
                            {isSubmitting
                              ? "Processing..."
                              : "Submit Registration"}
                            {!isSubmitting && (
                              <ArrowRight className="ml-2 w-4 h-4" />
                            )}
                          </Button>
                        </form>
                      </Form>

                      <div className="mt-6 pt-6 border-t border-mist flex items-start gap-3">
                        <Users className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                        <p className="font-inter text-xs text-charcoal/50 leading-relaxed">
                          By registering, you agree to follow the code of
                          conduct of Sanatan Dharma Seva Trust. A confirmation
                          email and venue details will be sent shortly.
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <Card className="bg-mist/10 border-mist">
                    <CardContent className="p-8 text-center">
                      <div className="w-16 h-16 rounded-full bg-mist/20 flex items-center justify-center mx-auto mb-4">
                        <Calendar className="w-8 h-8 text-charcoal/30" />
                      </div>
                      <h3 className="font-playfair text-xl text-navy mb-2">
                        Registration Closed
                      </h3>
                      <p className="font-lora text-sm text-charcoal/50 mb-6">
                        This event took place on {event.date}. Stay tuned for
                        future programmes!
                      </p>
                      <Button
                        variant="outline"
                        className="w-full border-mist text-charcoal/50"
                        disabled
                      >
                        View Photos (Coming Soon)
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {/* Related Events */}
                {relatedEvents.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="font-cormorant font-semibold text-lg text-navy">
                      Related Programmes
                    </h3>
                    <div className="space-y-4">
                      {relatedEvents.map((re) => (
                        <Link key={re.slug} href={`/events/${re.slug}`}>
                          <Card className="border-mist hover:border-gold/30 hover:shadow-md transition-all group">
                            <CardContent className="p-4 flex items-center gap-4">
                              <div className="w-12 h-12 rounded bg-gold/5 flex flex-col items-center justify-center flex-shrink-0 group-hover:bg-gold/10 transition-colors">
                                <span className="font-playfair text-sm font-bold text-gold">
                                  {re.date.split(" ")[0]}
                                </span>
                                <span className="font-inter text-[8px] uppercase tracking-tighter text-charcoal/40">
                                  {re.date.split(" ")[1]}
                                </span>
                              </div>
                              <div className="flex-1">
                                <h4 className="font-inter text-sm font-semibold text-navy group-hover:text-gold transition-colors line-clamp-1">
                                  {re.title}
                                </h4>
                                <div className="flex items-center gap-1.5 mt-1">
                                  <MapPin className="w-3 h-3 text-gold" />
                                  <span className="font-inter text-[10px] text-charcoal/50">
                                    {re.city}
                                  </span>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
