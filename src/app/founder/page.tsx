import type { Metadata } from "next";
import { FounderPageClient } from "./FounderPageClient";

export const metadata: Metadata = {
  title: "Vedmurti Brajesh Guruji | Founder, SDST",
  description:
    "Learn about the life, teachings, and vision of Vedmurti Brajesh Guruji, the guiding force behind Sanatan Dharma Seva Trust and its mission to preserve Vedic values.",
};

export default function FounderPage() {
  return <FounderPageClient />;
}
