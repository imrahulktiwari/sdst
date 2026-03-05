import type { Metadata } from "next";
import {
  Playfair_Display,
  Cormorant_Garamond,
  Lora,
  Inter,
  Noto_Serif_Devanagari,
} from "next/font/google";
import "./globals.css";
import { SplashScreen } from "@/components/layout/SplashScreen";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { StickyDonate } from "@/components/layout/StickyDonate";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Toaster } from "@/components/ui/sonner";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-display",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-noto-serif-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sanatan Dharma Seva Trust | Serving Humanity With Eternal Values",
    template: "%s | Sanatan Dharma Seva Trust",
  },
  description:
    "Sanatan Dharma Seva Trust (SDST) is a registered Indian NGO working in Vedic education, healthcare, food distribution, and cultural preservation. Rooted in Dharma. Driven by Seva.",
  keywords: [
    "Sanatan Dharma",
    "Vedic Education",
    "NGO India",
    "Seva Trust",
    "Hindu Charity",
    "Vedic Gyan Kendra",
    "Dharma Seva",
    "Indian Heritage",
  ],
  openGraph: {
    title: "Sanatan Dharma Seva Trust",
    description:
      "Serving Humanity With Eternal Values — Vedic Education, Healthcare, Food Distribution & Cultural Preservation",
    url: "https://sanatanadharmaseva.org",
    siteName: "Sanatan Dharma Seva Trust",
    images: [
      {
        url: "https://sanatanadharmaseva.org/images/logo.png",
        width: 1200,
        height: 630,
        alt: "Sanatan Dharma Seva Trust Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanatan Dharma Seva Trust",
    description: "Serving Humanity With Eternal Values",
    images: ["https://sanatanadharmaseva.org/images/logo.png"],
  },
  metadataBase: new URL("https://sanatanadharmaseva.org"),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Sanatan Dharma Seva Trust",
  url: "https://sanatanadharmaseva.org",
  description:
    "A registered Indian NGO working in Vedic education, healthcare, food distribution, and cultural preservation.",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-91999-11135",
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["English", "Hindi"],
  },
  address: [
    {
      "@type": "PostalAddress",
      addressLocality: "Delhi",
      addressCountry: "IN",
    },
    {
      "@type": "PostalAddress",
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      addressCountry: "IN",
    },
    {
      "@type": "PostalAddress",
      addressLocality: "Pushkar",
      addressRegion: "Rajasthan",
      addressCountry: "IN",
    },
  ],
  sameAs: [
    "https://facebook.com/sanatanadharmaseva",
    "https://twitter.com/sdstrust",
    "https://youtube.com/@sanatanadharmaseva",
    "https://instagram.com/sanatanadharmaseva",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${lora.variable} ${inter.variable} ${devanagari.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${playfair.variable} ${cormorant.variable} ${lora.variable} ${inter.variable} ${devanagari.variable} font-inter overflow-x-hidden`}
      >
        <SplashScreen />
        <ScrollProgress />
        <CustomCursor />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <StickyDonate />
        <WhatsAppButton />
        <Toaster richColors position="bottom-right" />
      </body>
    </html>
  );
}
