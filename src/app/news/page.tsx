import type { Metadata } from "next";
import { NewsPageClient } from "./NewsPageClient";

export const metadata: Metadata = {
  title: "News & Updates",
  description:
    "Stay updated with the latest news, announcements, and stories from Sanatan Dharma Seva Trust's work across India in Vedic education, healthcare, and seva.",
};

export default function NewsPage() {
  return <NewsPageClient />;
}
