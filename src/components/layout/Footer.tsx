import Link from "next/link";
import {
  Facebook,
  Twitter,
  Youtube,
  Instagram,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import { newsArticles } from "@/data/news";
import { events } from "@/data/events";

const quickLinks = [
  { href: "/about", label: "About Us" },
  { href: "/founder", label: "Our Founder" },
  { href: "/donate", label: "Donate" },
  { href: "/volunteer", label: "Volunteer" },
  { href: "/contact", label: "Contact" },
  { href: "/impact", label: "Our Impact" },
];

const wingLinks = [
  { href: "/wings/vedic-gyan", label: "Vedic Gyan Kendra" },
  { href: "/wings/shiksha-seva", label: "Shiksha Seva Nidhi" },
  { href: "/wings/arogya-seva", label: "Arogya Seva Kendra" },
  { href: "/wings/anna-seva", label: "Anna Seva Trust" },
  { href: "/wings/sanskriti-suraksha", label: "Sanskriti Suraksha" },
];

const socialLinks = [
  {
    href: "https://facebook.com/sanatanadharmaseva",
    icon: Facebook,
    label: "Facebook",
  },
  { href: "https://twitter.com/sdstrust", icon: Twitter, label: "Twitter" },
  {
    href: "https://youtube.com/@sanatanadharmaseva",
    icon: Youtube,
    label: "YouTube",
  },
  {
    href: "https://instagram.com/sanatanadharmaseva",
    icon: Instagram,
    label: "Instagram",
  },
];

export function Footer() {
  const latestNews = newsArticles.slice(0, 3);
  const upcomingEvents = events.filter((e) => e.status !== "Past").slice(0, 2);

  return (
    <footer className="relative bg-navy text-ivory/80 overflow-hidden">
      {/* Mandala Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg
          viewBox="0 0 400 400"
          className="w-[600px] h-[600px] opacity-[0.03] animate-[mandala-spin_120s_linear_infinite]"
          fill="none"
          stroke="#D4A017"
          strokeWidth="0.5"
        >
          <circle cx="200" cy="200" r="180" />
          <circle cx="200" cy="200" r="140" />
          <circle cx="200" cy="200" r="100" />
          <circle cx="200" cy="200" r="60" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="200"
              y1="20"
              x2="200"
              y2="380"
              transform={`rotate(${i * 30} 200 200)`}
            />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
            <ellipse
              key={`e${i}`}
              cx="200"
              cy="200"
              rx="80"
              ry="160"
              transform={`rotate(${i * 22.5} 200 200)`}
            />
          ))}
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1: Logo & Mission */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-gold/50 group-hover:border-gold transition-colors bg-white">
                <img
                  src="/images/logo.png"
                  alt="SDST Logo"
                  className="object-contain w-full h-full p-1"
                />
              </div>
              <div>
                <span className="font-cormorant font-bold text-lg leading-tight block text-ivory">
                  Sanatan Dharma
                </span>
                <span className="font-inter text-[10px] tracking-widest uppercase text-gold">
                  Seva Trust
                </span>
              </div>
            </Link>
            <p className="font-lora text-sm text-ivory/60 leading-relaxed mb-5">
              Serving Humanity with Eternal Values. Rooted in Dharma. Driven by
              Seva.
            </p>
            <div className="space-y-2 text-sm">
              <a
                href="tel:+919199911135"
                className="flex items-center gap-2 text-ivory/60 hover:text-gold transition-colors"
              >
                <Phone className="w-4 h-4 text-gold" />
                +91 91999 11135
              </a>
              <a
                href="mailto:info@sanatanadharmaseva.org"
                className="flex items-center gap-2 text-ivory/60 hover:text-gold transition-colors"
              >
                <Mail className="w-4 h-4 text-gold" />
                info@sanatanadharmaseva.org
              </a>
              <div className="flex items-center gap-2 text-ivory/60">
                <MapPin className="w-4 h-4 text-gold" />
                Delhi · Jaipur · Pushkar
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-ivory/5 flex items-center justify-center text-ivory/50 hover:bg-gold hover:text-navy hover:scale-110 hover:shadow-[0_0_15px_rgba(212,160,23,0.4)] transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-cormorant font-semibold text-lg text-ivory mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-inter text-sm text-ivory/60 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Wings */}
          <div>
            <h4 className="font-cormorant font-semibold text-lg text-ivory mb-4">
              Our Wings
            </h4>
            <ul className="space-y-2">
              {wingLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-inter text-sm text-ivory/60 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* News & Events */}
          <div>
            <h4 className="font-cormorant font-semibold text-lg text-ivory mb-4">
              News & Events
            </h4>
            <div className="space-y-3 mb-4">
              {latestNews.map((article) => (
                <Link
                  key={article.slug}
                  href={`/news/${article.slug}`}
                  className="block font-inter text-sm text-ivory/60 hover:text-gold transition-colors leading-snug"
                >
                  {article.title.length > 50
                    ? article.title.substring(0, 50) + "…"
                    : article.title}
                </Link>
              ))}
            </div>
            <Link
              href="/news"
              className="inline-block font-inter text-xs text-gold hover:text-gold-light transition-colors uppercase tracking-wider"
            >
              View All News →
            </Link>
            <div className="mt-4 space-y-2">
              {upcomingEvents.map((event) => (
                <Link
                  key={event.slug}
                  href={`/events/${event.slug}`}
                  className="block text-sm"
                >
                  <span className="font-inter text-gold/70 text-xs">
                    {event.date}
                  </span>
                  <span className="block font-inter text-ivory/60 hover:text-gold transition-colors leading-snug">
                    {event.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-cormorant font-semibold text-lg text-ivory mb-4">
              Legal
            </h4>
            <ul className="space-y-2 text-sm font-inter text-ivory/60">
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-gold transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-gold transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/about#registration"
                  className="hover:text-gold transition-colors"
                >
                  Trust Registration
                </Link>
              </li>
            </ul>
            <div className="mt-4 p-3 bg-ivory/5 rounded-lg border border-ivory/10">
              <p className="font-inter text-xs text-ivory/40 leading-relaxed">
                Registered Trust
                <br />
                80G Certified
                <br />
                PAN Verified
                <br />
                Est. 2024
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-inter text-xs text-ivory/40">
            © 2025 Sanatan Dharma Seva Trust. All rights reserved.
          </p>
          <p className="font-inter text-xs text-ivory/40">
            Built with ❤️ for Seva
          </p>
        </div>
      </div>
    </footer>
  );
}
