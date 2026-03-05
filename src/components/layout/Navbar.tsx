"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  Search,
  Globe,
  Heart,
  Book,
  Shield,
  Utensils,
  GraduationCap,
  Facebook,
  Twitter,
  Youtube,
  Instagram,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/founder", label: "Founder" },
  {
    label: "Our Wings",
    children: [
      { href: "/wings/vedic-gyan", label: "Vedic Gyan Kendra" },
      { href: "/wings/shiksha-seva", label: "Shiksha Seva Nidhi" },
      { href: "/wings/arogya-seva", label: "Arogya Seva Kendra" },
      { href: "/wings/anna-seva", label: "Anna Seva Trust" },
      { href: "/wings/sanskriti-suraksha", label: "Sanskriti Suraksha" },
    ],
  },
  {
    label: "News & Events",
    children: [
      { href: "/news", label: "Latest News" },
      { href: "/events", label: "Upcoming Events" },
    ],
  },
  { href: "/impact", label: "Impact" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  return (
    <>
      <motion.header
        className={`fixed z-50 transition-all duration-700 ease-in-out group/nav ${
          scrolled
            ? "top-4 left-4 right-4 max-w-6xl mx-auto rounded-full bg-ivory/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(212,160,23,0.15)] border border-gold/20 h-16 overflow-hidden hover:bg-ivory/90 hover:shadow-[0_8px_40px_rgba(212,160,23,0.25)]"
            : "top-0 left-0 right-0 bg-transparent h-24 pt-4"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
      >
        {/* Unique Scroll Progress Bar */}
        {scrolled && (
          <motion.div
            className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-gold via-gold-light to-gold origin-left z-20"
            style={{
              width: "100%",
              scaleX:
                typeof window !== "undefined"
                  ? window.scrollY /
                    (document.documentElement.scrollHeight - window.innerHeight)
                  : 0,
            }}
          />
        )}

        <div
          className={`max-w-7xl mx-auto px-6 h-full transition-all duration-500`}
        >
          <div className="flex items-center justify-between h-full">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <motion.div
                animate={{ scale: scrolled ? 0.9 : 1 }}
                className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-gold group-hover:border-gold-light transition-all duration-500 bg-white shadow-sm group-hover:shadow-gold/20"
              >
                <img
                  src="/images/logo.png"
                  alt="SDST Logo"
                  className="object-contain w-full h-full p-1.5"
                />
              </motion.div>
              <div
                className={`transition-all duration-500 ${scrolled ? "opacity-0 invisible w-0 -ml-3" : "opacity-100 group-hover:text-glow"}`}
              >
                <span
                  className={`font-cormorant font-bold text-lg leading-tight block ${scrolled ? "text-navy" : "text-white"}`}
                >
                  Sanatan Dharma
                </span>
                <span className="font-inter text-[10px] tracking-widest uppercase text-gold">
                  Seva Trust
                </span>
              </div>
              {scrolled && (
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="font-playfair font-bold text-navy text-sm tracking-wide"
                >
                  SDST
                </motion.span>
              )}
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive =
                  link.href === pathname ||
                  link.children?.some((c) => c.href === pathname);
                const isHovered = hoveredLink === link.label;

                return link.children ? (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => {
                      setOpenDropdown(link.label);
                      setHoveredLink(link.label);
                    }}
                    onMouseLeave={() => {
                      setOpenDropdown(null);
                      setHoveredLink(null);
                    }}
                  >
                    <button
                      className={`px-4 py-2 font-inter text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5 ${
                        scrolled
                          ? "text-navy hover:text-gold"
                          : "text-white/90 hover:text-white"
                      }`}
                    >
                      {link.label}
                      <ChevronDown
                        className={`w-3 h-3 transition-transform duration-300 ${openDropdown === link.label ? "rotate-180" : ""}`}
                      />
                    </button>

                    {(isActive || isHovered) && (
                      <motion.span
                        layoutId="navUnderline"
                        className="absolute -bottom-1 left-4 right-4 h-0.5 bg-gold rounded-full shadow-[0_0_12px_rgba(212,160,23,0.8)]"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}

                    <AnimatePresence>
                      {openDropdown === link.label && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95, y: 10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95, y: 10 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-64 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-gold/10 overflow-hidden"
                        >
                          <div className="absolute inset-0 opacity-[0.02] pointer-events-none p-4">
                            <svg
                              viewBox="0 0 100 100"
                              className="w-full h-full text-gold"
                            >
                              <circle
                                cx="50"
                                cy="50"
                                r="45"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="0.5"
                              />
                              <circle
                                cx="50"
                                cy="50"
                                r="35"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="0.5"
                              />
                            </svg>
                          </div>
                          <div className="relative py-3">
                            <div className="px-5 pb-2 mb-2 border-b border-mist/50">
                              <span className="font-playfair text-[10px] uppercase tracking-widest text-gold font-bold">
                                Explore Our Mission
                              </span>
                            </div>
                            {link.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className={`flex items-center gap-3 px-5 py-3 font-inter text-[11px] font-semibold transition-all hover:bg-gold/5 hover:text-gold border-l-2 ${
                                  pathname === child.href
                                    ? "border-gold text-gold bg-gold/5"
                                    : "border-transparent text-charcoal/70"
                                }`}
                              >
                                {child.label.includes("Vedic") && (
                                  <Book className="w-3.5 h-3.5" />
                                )}
                                {child.label.includes("Shiksha") && (
                                  <GraduationCap className="w-3.5 h-3.5" />
                                )}
                                {child.label.includes("Arogya") && (
                                  <Heart className="w-3.5 h-3.5" />
                                )}
                                {child.label.includes("Anna") && (
                                  <Utensils className="w-3.5 h-3.5" />
                                )}
                                {child.label.includes("Sanskriti") && (
                                  <Shield className="w-3.5 h-3.5" />
                                )}
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href!}
                    onMouseEnter={() => setHoveredLink(link.label)}
                    onMouseLeave={() => setHoveredLink(null)}
                    className={`relative px-4 py-2 font-inter text-xs font-semibold uppercase tracking-wider transition-colors group/item ${
                      pathname === link.href
                        ? "text-gold"
                        : scrolled
                          ? "text-navy hover:text-gold"
                          : "text-white/90 hover:text-white"
                    }`}
                  >
                    {link.label}
                    {(isActive || isHovered) && (
                      <motion.span
                        layoutId="navUnderline"
                        className="absolute -bottom-1 left-4 right-4 h-0.5 bg-gold rounded-full shadow-[0_0_12px_rgba(212,160,23,0.8)]"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Tools & CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={() => setSearchOpen(true)}
                className={`p-2 transition-transform hover:scale-110 ${scrolled ? "text-navy" : "text-white"}`}
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>

              <div
                className={`h-4 w-px bg-current opacity-20 mx-1 ${scrolled ? "text-navy" : "text-white"}`}
              />

              <Link href="/donate">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    className={`font-inter text-[10px] font-bold uppercase tracking-[0.15em] px-6 h-10 transition-all duration-500 shadow-lg group relative overflow-hidden ${
                      scrolled
                        ? "bg-navy text-ivory rounded-full"
                        : "bg-gold text-navy rounded-lg"
                    }`}
                  >
                    <span className="relative z-10">Donate Now</span>
                    <motion.div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 z-0" />
                  </Button>
                </motion.div>
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 transition-colors ${scrolled ? "text-navy" : "text-white"}`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-y-0 right-0 w-full md:w-80 bg-navy/95 backdrop-blur-2xl z-[60] overflow-y-auto"
          >
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
              <svg viewBox="0 0 100 100" className="w-full h-full text-gold">
                <circle
                  cx="50"
                  cy="100"
                  r="80"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                />
                <circle
                  cx="50"
                  cy="100"
                  r="60"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                />
                <circle
                  cx="50"
                  cy="100"
                  r="40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                />
              </svg>
            </div>

            <div className="pt-24 px-8 pb-8 relative z-10">
              <div className="flex justify-end mb-8">
                <button
                  onClick={() => setMobileOpen(false)}
                  className="text-white p-2"
                >
                  <X className="w-8 h-8" />
                </button>
              </div>

              {navLinks.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="mb-2"
                >
                  {link.children ? (
                    <div className="mb-4">
                      <button
                        onClick={() =>
                          setOpenDropdown(
                            openDropdown === link.label ? null : link.label,
                          )
                        }
                        className="w-full flex items-center justify-between py-3 text-ivory/90 font-inter text-xl font-bold border-b border-ivory/10"
                      >
                        {link.label}
                        <ChevronDown
                          className={`w-5 h-5 transition-transform duration-300 ${
                            openDropdown === link.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {openDropdown === link.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pl-4 mt-2"
                          >
                            {link.children.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                className="block py-3 text-ivory/60 font-inter text-base hover:text-gold transition-colors"
                              >
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      href={link.href!}
                      className={`block py-3 font-inter text-xl font-bold border-b border-ivory/10 transition-colors ${
                        pathname === link.href
                          ? "text-gold"
                          : "text-ivory/90 hover:text-gold"
                      }`}
                    >
                      {link.label}
                    </Link>
                  )}
                </motion.div>
              ))}

              <div className="mt-12 space-y-4">
                <Link href="/volunteer" className="block">
                  <Button
                    variant="outline"
                    className="w-full border-gold/30 text-gold hover:bg-gold hover:text-navy h-14 font-bold uppercase tracking-widest transition-all"
                  >
                    Volunteer Now
                  </Button>
                </Link>
                <Link href="/donate" className="block">
                  <Button className="w-full bg-gold text-navy hover:bg-white h-14 font-bold uppercase tracking-widest shadow-xl shadow-gold/20 transition-all">
                    Donate Now
                  </Button>
                </Link>
              </div>

              {/* Social Links in Mobile Menu */}
              <div className="mt-12 pt-8 border-t border-ivory/10">
                <p className="text-ivory/40 font-inter text-[10px] uppercase tracking-widest mb-6">
                  Connect With Us
                </p>
                <div className="flex gap-6">
                  {[Facebook, Twitter, Youtube, Instagram].map((Icon, idx) => (
                    <a
                      key={idx}
                      href="#"
                      className="text-ivory/60 hover:text-gold transition-colors"
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy/98 z-[100] flex items-center justify-center p-6 backdrop-blur-3xl"
          >
            <button
              onClick={() => setSearchOpen(false)}
              className="absolute top-10 right-10 text-ivory/40 hover:text-white transition-colors p-2"
            >
              <X className="w-8 h-8" />
            </button>
            <div className="w-full max-w-2xl">
              <div className="relative">
                <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 text-gold" />
                <input
                  autoFocus
                  type="text"
                  placeholder="How can we help you today?"
                  className="w-full bg-transparent border-b-2 border-gold/30 py-6 pl-12 text-3xl font-playfair text-ivory placeholder:text-ivory/20 focus:outline-none focus:border-gold transition-colors"
                />
              </div>
              <div className="mt-10 flex flex-wrap gap-3">
                <span className="text-ivory/40 text-xs font-inter uppercase tracking-widest mr-4">
                  Quick Searches:
                </span>
                {[
                  "Gurukul",
                  "Hospital",
                  "Donation",
                  "Volunteer",
                  "Trustees",
                ].map((tag) => (
                  <button
                    key={tag}
                    className="px-4 py-1 rounded-full border border-ivory/10 text-ivory/60 text-xs hover:border-gold hover:text-gold transition-all"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-[55]"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
