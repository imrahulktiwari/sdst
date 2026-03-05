"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  User,
  Heart,
  Send,
  Check,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const skillsList = [
  "Vedic Teaching",
  "Healthcare",
  "Food Distribution",
  "Cultural Events",
  "Digital/Social Media",
  "Content Writing",
  "Legal/Admin",
  "Other",
];

const formSchema = z.object({
  // Step 1
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Invalid Indian phone number"),
  city: z.string().min(2, "City is required"),
  // Step 2
  skills: z.array(z.string()).min(1, "Select at least one skill"),
  availability: z.string().min(1, "Please select availability"),
  // Step 3
  reason: z
    .string()
    .min(10, "Please tell us why you want to join (min 10 characters)"),
});

export function VolunteerPageClient() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      city: "",
      skills: [],
      availability: "",
      reason: "",
    },
  });

  const nextStep = async () => {
    let fields: any[] = [];
    if (step === 1) fields = ["name", "email", "phone", "city"];
    if (step === 2) fields = ["skills", "availability"];

    const isValid = await form.trigger(fields as any);
    if (isValid) setStep((s) => s + 1);
  };

  const prevStep = () => setStep((s) => s - 1);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 2000));
    console.log(values);
    toast.success("Welcome to the Seva family!", {
      description:
        "We have received your application and will contact you within 48 hours.",
    });
    setStep(4); // Success state
    setIsSubmitting(false);
  };

  const progress = (step / 3) * 100;

  return (
    <>
      <section className="pt-32 pb-24 bg-navy">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-playfair text-4xl sm:text-5xl text-ivory mb-4"
          >
            Become a Seva Volunteer
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="w-16 h-1 bg-gold rounded mx-auto mb-6"
          />
          <p className="font-lora italic text-gold/80 text-lg">
            Join a family dedicated to Dharma and selfless service.
          </p>
        </div>
      </section>

      <section className="py-20 bg-ivory">
        <div className="max-w-2xl mx-auto px-4">
          {step < 4 && (
            <div className="mb-10">
              <div className="flex justify-between items-center mb-2">
                <span className="font-inter text-xs uppercase tracking-widest text-charcoal/40">
                  Step {step} of 3
                </span>
                <span className="font-inter text-xs font-semibold text-gold">
                  {Math.round(progress)}% Complete
                </span>
              </div>
              <Progress value={progress} className="h-1.5 bg-mist" />
            </div>
          )}

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="relative min-h-[400px]"
            >
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -20, opacity: 0 }}
                    className="space-y-6"
                  >
                    <div className="bg-white p-8 rounded-2xl border border-mist shadow-xl">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                          <User className="w-5 h-5 text-gold" />
                        </div>
                        <h2 className="font-playfair text-2xl text-navy">
                          Personal Details
                        </h2>
                      </div>

                      <div className="space-y-4">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs uppercase tracking-wider text-charcoal/40">
                                Full Name
                              </FormLabel>
                              <FormControl>
                                <Input placeholder="John Doe" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-xs uppercase tracking-wider text-charcoal/40">
                                  Email
                                </FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="email@example.com"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-xs uppercase tracking-wider text-charcoal/40">
                                  Phone
                                </FormLabel>
                                <FormControl>
                                  <Input
                                    placeholder="10-digit mobile"
                                    {...field}
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                        <FormField
                          control={form.control}
                          name="city"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-xs uppercase tracking-wider text-charcoal/40">
                                City
                              </FormLabel>
                              <FormControl>
                                <Input placeholder="Your City" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <Button
                        type="button"
                        onClick={nextStep}
                        className="w-full mt-8 bg-navy py-6"
                      >
                        Next Step <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -20, opacity: 0 }}
                    className="space-y-6"
                  >
                    <div className="bg-white p-8 rounded-2xl border border-mist shadow-xl">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                          <Heart className="w-5 h-5 text-gold" />
                        </div>
                        <h2 className="font-playfair text-2xl text-navy">
                          Skills & Availability
                        </h2>
                      </div>

                      <FormField
                        control={form.control}
                        name="skills"
                        render={({ field }) => (
                          <FormItem className="space-y-4">
                            <FormLabel className="text-xs uppercase tracking-wider text-charcoal/40">
                              Areas of Interest
                            </FormLabel>
                            <div className="grid grid-cols-2 gap-3">
                              {skillsList.map((skill) => (
                                <div
                                  key={skill}
                                  onClick={() => {
                                    const current = field.value || [];
                                    const next = current.includes(skill)
                                      ? current.filter((v) => v !== skill)
                                      : [...current, skill];
                                    field.onChange(next);
                                  }}
                                  className={`p-3 border rounded-xl cursor-pointer transition-all flex items-center gap-3 ${
                                    field.value?.includes(skill)
                                      ? "bg-gold/10 border-gold text-navy"
                                      : "bg-ivory/20 border-mist text-charcoal/50 hover:border-gold/30"
                                  }`}
                                >
                                  <div
                                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                      field.value?.includes(skill)
                                        ? "bg-gold border-gold"
                                        : "border-mist"
                                    }`}
                                  >
                                    {field.value?.includes(skill) && (
                                      <Check className="w-2.5 h-2.5 text-navy" />
                                    )}
                                  </div>
                                  <span className="font-inter text-xs font-medium">
                                    {skill}
                                  </span>
                                </div>
                              ))}
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="availability"
                        render={({ field }) => (
                          <FormItem className="mt-6">
                            <FormLabel className="text-xs uppercase tracking-wider text-charcoal/40">
                              Availability
                            </FormLabel>
                            <Select
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                            >
                              <FormControl>
                                <SelectTrigger className="bg-ivory/50 border-mist">
                                  <SelectValue placeholder="Select frequency" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="weekends">
                                  Weekends Only
                                </SelectItem>
                                <SelectItem value="weekday_evening">
                                  Weekday Evenings
                                </SelectItem>
                                <SelectItem value="full_time">
                                  Full Time (Residential)
                                </SelectItem>
                                <SelectItem value="remote">
                                  Remote / Digital Seva
                                </SelectItem>
                                <SelectItem value="occasional">
                                  Occasional (Events/Camps)
                                </SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="flex gap-4 mt-8">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={prevStep}
                          className="flex-1 border-mist py-6"
                        >
                          <ArrowLeft className="mr-2 w-4 h-4" /> Back
                        </Button>
                        <Button
                          type="button"
                          onClick={nextStep}
                          className="flex-[2] bg-navy py-6"
                        >
                          Final Step <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -20, opacity: 0 }}
                    className="space-y-6"
                  >
                    <div className="bg-white p-8 rounded-2xl border border-mist shadow-xl">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                          <Send className="w-5 h-5 text-gold" />
                        </div>
                        <h2 className="font-playfair text-2xl text-navy">
                          Final Review
                        </h2>
                      </div>

                      <FormField
                        control={form.control}
                        name="reason"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-xs uppercase tracking-wider text-charcoal/40">
                              Why do you want to join SDST?
                            </FormLabel>
                            <FormControl>
                              <textarea
                                className="w-full min-h-[150px] p-4 bg-ivory/50 border border-mist rounded-xl focus:outline-none focus:border-gold font-lora text-sm"
                                placeholder="Tell us about your motivation..."
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Card className="bg-gold/5 border-gold/20 mt-6">
                        <CardContent className="p-4">
                          <h4 className="font-inter text-[10px] uppercase tracking-widest text-gold font-bold mb-2">
                            Summary
                          </h4>
                          <div className="space-y-1">
                            <p className="font-inter text-xs text-navy">
                              <strong>Name:</strong> {form.getValues().name}
                            </p>
                            <p className="font-inter text-xs text-navy">
                              <strong>Email:</strong> {form.getValues().email}
                            </p>
                            <p className="font-inter text-xs text-navy">
                              <strong>Skills:</strong>{" "}
                              {form.getValues().skills?.join(", ")}
                            </p>
                          </div>
                        </CardContent>
                      </Card>

                      <div className="flex gap-4 mt-8">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={prevStep}
                          className="flex-1 border-mist py-6"
                          disabled={isSubmitting}
                        >
                          Back
                        </Button>
                        <Button
                          type="submit"
                          className="flex-[2] bg-navy py-6"
                          disabled={isSubmitting}
                        >
                          {isSubmitting
                            ? "Submitting..."
                            : "Apply as Volunteer"}
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div
                    key="success"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center bg-white p-12 rounded-2xl border border-mist shadow-xl"
                  >
                    <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                    </div>
                    <h2 className="font-playfair text-3xl text-navy mb-4">
                      Application Submitted!
                    </h2>
                    <p className="font-lora text-charcoal/60 text-lg mb-8 leading-relaxed">
                      Thank you for your interest in serving with Sanatan Dharma
                      Seva Trust. Our team will review your application and get
                      in touch with you within 48 hours for a brief introductory
                      call.
                    </p>
                    <Button
                      onClick={() => (window.location.href = "/")}
                      className="bg-gold text-navy hover:bg-gold-dark font-semibold px-8 py-6"
                    >
                      Back to Home
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Form>
        </div>
      </section>
    </>
  );
}
