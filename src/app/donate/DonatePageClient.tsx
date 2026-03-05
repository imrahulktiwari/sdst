"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, ArrowRight, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  donationEquivalencies,
  donationAmounts,
  wingDonationOptions,
} from "@/data/stats";
import { trustDetails } from "@/data/team";

export function DonatePageClient() {
  const [currentEquivalency, setCurrentEquivalency] = useState(0);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentEquivalency(
        (prev) => (prev + 1) % donationEquivalencies.length,
      );
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText("sanatanadharmaseva@upi");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-12 bg-navy">
        <div className="max-w-xl mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-playfair text-4xl sm:text-5xl text-ivory mb-4"
          >
            Your Generosity Changes Lives
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="w-16 h-1 bg-gold rounded mx-auto"
          />
        </div>
      </section>

      {/* Donation Section */}
      <section className="py-16 bg-ivory">
        <div className="max-w-xl mx-auto px-4">
          {/* Rotating impact */}
          <div className="h-10 mb-8 relative text-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentEquivalency}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="font-lora italic text-gold-dark text-base absolute inset-x-0"
              >
                {donationEquivalencies[currentEquivalency]}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Wing Selector */}
          <div className="mb-6">
            <label className="font-inter text-xs text-charcoal/50 mb-2 block uppercase tracking-wider">
              Donate to
            </label>
            <Select defaultValue="general">
              <SelectTrigger className="bg-white border-mist font-inter">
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

          {/* Amount Chips */}
          <div className="mb-6">
            <label className="font-inter text-xs text-charcoal/50 mb-3 block uppercase tracking-wider">
              Select Amount
            </label>
            <div className="flex flex-wrap gap-3 mb-3">
              {donationAmounts.map((amt) => (
                <motion.div key={amt.value} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant={
                      selectedAmount === amt.value ? "default" : "outline"
                    }
                    onClick={() => {
                      setSelectedAmount(amt.value);
                      setCustomAmount("");
                    }}
                    className={`font-inter text-base px-6 transition-all ${
                      selectedAmount === amt.value
                        ? "bg-gold text-navy hover:bg-gold-dark shadow-md"
                        : "border-mist text-charcoal hover:border-gold hover:text-gold"
                    }`}
                  >
                    {amt.label}
                  </Button>
                </motion.div>
              ))}
            </div>
            <Input
              type="number"
              placeholder="Or enter custom amount (₹)"
              value={customAmount}
              onChange={(e) => {
                setCustomAmount(e.target.value);
                setSelectedAmount(null);
              }}
              className="bg-white border-mist font-inter"
            />
          </div>

          {/* QR Code */}
          <div className="text-center my-10">
            <div className="w-[280px] h-[280px] mx-auto mb-6 border-2 border-gold rounded-2xl overflow-hidden bg-white shadow-xl animate-[qr-pulse_2.5s_ease-in-out_infinite]">
              <img
                src="/images/qr-payment.jpg"
                alt="SDST QR Code for Payment"
                className="w-full h-full object-contain p-2"
              />
            </div>

            {/* UPI ID */}
            <div className="flex items-center justify-center gap-3 mb-6">
              <code className="font-inter text-sm text-charcoal bg-white px-5 py-2.5 rounded-lg border border-mist">
                sanatanadharmaseva@upi
              </code>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopy}
                className="text-charcoal/50 hover:text-gold"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            </div>

            {/* App icons */}
            <div className="flex items-center justify-center gap-6 mb-8">
              {["GPay", "PhonePe", "Paytm", "BHIM"].map((app) => (
                <div key={app} className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-white border border-mist flex items-center justify-center mb-1">
                    <Smartphone className="w-5 h-5 text-charcoal/40" />
                  </div>
                  <span className="font-inter text-[10px] text-charcoal/50">
                    {app}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Steps */}
          <div className="grid grid-cols-4 gap-4 mb-10">
            {[
              { step: 1, label: "Select Amount" },
              { step: 2, label: "Scan QR Code" },
              { step: 3, label: "Complete Payment" },
              { step: 4, label: "Send Screenshot" },
            ].map(({ step, label }) => (
              <div key={step} className="text-center">
                <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-gold flex items-center justify-center font-inter text-sm text-navy font-bold">
                  {step}
                </div>
                <p className="font-inter text-xs text-charcoal/60">{label}</p>
              </div>
            ))}
          </div>

          {/* 80G Note */}
          <div className="bg-gold/5 border border-gold/20 rounded-xl p-5 mb-6">
            <p className="font-inter text-sm text-charcoal/70 leading-relaxed">
              📜 <strong>80G Tax Deduction:</strong> All donations to SDST are
              eligible for tax deduction under Section 80G of the Income Tax
              Act.
            </p>
          </div>

          {/* Receipt instructions */}
          <div className="bg-navy/5 rounded-xl p-5 mb-6">
            <p className="font-inter text-sm text-charcoal/70 leading-relaxed">
              💬 <strong>Donation Receipt:</strong> WhatsApp your payment
              screenshot to{" "}
              <a
                href="https://wa.me/919199911135"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold font-semibold hover:underline"
              >
                +91 91999 11135
              </a>{" "}
              to receive your official donation receipt.
            </p>
          </div>

          {/* Trust signals */}
          <div className="text-center space-y-1">
            <p className="font-inter text-xs text-charcoal/40">
              Reg. No.: {trustDetails.registrationNo}
            </p>
            <p className="font-inter text-xs text-charcoal/40">
              PAN: {trustDetails.pan}
            </p>
            <p className="font-inter text-xs text-charcoal/40">
              80G Cert.: {trustDetails.certificateNo80G}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
